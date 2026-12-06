import argparse
import json
import os
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright, expect

WORKSPACE = 'https://beyondmarks.ai/'
ACCOUNT = 'https://dashboard.beyondmarks.ai/account'
DESTINATIONS = {'Home': WORKSPACE + 'dashboard', 'Shop': 'https://dashboard.beyondmarks.ai/dashboard', 'Atlas': '/#/canvas/new', 'Alter': 'https://alter.beyondmarks.ai/'}
PROFILE = {'id': 'qa-account-a', 'name': 'Maya Rao', 'email': 'maya@example.invalid', 'phone': '+919000000001'}
SECOND = {'id': 'qa-account-b', 'name': 'Ananya Das', 'email': '', 'phone': '+919000000002'}
UPDATES = [
    {'id': '11111111-1111-4111-8111-111111111111', 'title': 'Class available', 'message': 'Lesson materials are ready.', 'read': False},
    {'id': '22222222-2222-4222-8222-222222222222', 'title': 'Account verified', 'message': 'Your profile is verified.', 'read': True},
]


class MenuFixture:
    def __init__(self, page, status=200, profile=None, updates=None):
        self.status = status
        self.profile = profile or PROFILE
        self.updates = None if updates is None else [dict(item) for item in updates]
        self.calls = []
        self.write_status = 200
        page.route('**/api/ai-lessons', lambda route: route.fulfill(json=[]))
        page.route('**/api/canvas**', self.canvas)
        page.route('**/api/workspace-menu**', self.menu)

    @staticmethod
    def canvas(route):
        query = urlsplit(route.request.url).query
        if query == 'account':
            return route.fulfill(status=401, json={'error': 'Sign in.'})
        return route.fulfill(json={'items': [], 'subtopics': {}, 'turns': []})

    def menu(self, route):
        method = route.request.method
        self.calls.append(method)
        if self.status != 200:
            return route.fulfill(status=self.status, json={'error': 'Fixture response'})
        if method == 'POST':
            if self.write_status != 200:
                return route.fulfill(status=self.write_status, json={'error': 'Fixture write response'})
            identity = parse_qs(urlsplit(route.request.url).query).get('id', [None])[0]
            for item in self.updates:
                if item['id'] == identity:
                    item['read'] = True
            return route.fulfill(json={'notifications': self.updates})
        return route.fulfill(json={'profile': self.profile, 'notifications': self.updates})


class Results:
    def __init__(self):
        self.items = []

    def check(self, name, condition=None):
        if condition is not None:
            assert condition, name
        self.items.append(name)
        print(f'PASS {name}', flush=True)

    def write(self, destination, base, failed):
        if not destination:
            return
        lines = ['# Atlas menu browser results', '', f'Site exercised: {base}', '', 'Account and notification data were isolated fixtures. Public browser navigation used the built application.', '', '| # | Check | Result |', '|---:|---|---|']
        lines += [f'| {i} | {name} | Pass |' for i, name in enumerate(self.items, 1)]
        if failed:
            lines.append(f'| {len(self.items) + 1} | {failed} | Fail |')
        lines += ['', f'{len(self.items)} passed. {1 if failed else 0} failed.', '']
        Path(destination).write_text('\n'.join(lines), encoding='utf-8')


def sidebar(page):
    return page.get_by_label('Workspace sidebar', exact=True)


def goto(page, base, suffix=''):
    page.goto(base + '/' + suffix, wait_until='domcontentloaded', timeout=35000)


def entry(page, base, suffix, log, width):
    goto(page, base, suffix)
    expect(page.get_by_role('button', name='Enter Atlas')).to_be_visible(timeout=15000)
    expect(sidebar(page)).to_have_count(0)
    log.check(f'{width}: {suffix or "root"} entrance contains no sidebar')
    assert page.locator('.atlas-surface').evaluate('(el) => el.getBoundingClientRect().width === innerWidth && el.getBoundingClientRect().height === innerHeight')
    log.check(f'{width}: entrance uses the full viewport at {suffix or "root"}')


def viewport_checks(browser, base, width, height, log):
    page = browser.new_page(viewport={'width': width, 'height': height}, service_workers='block', reduced_motion='no-preference')
    fixture = MenuFixture(page, status=401)
    for suffix in ('', '#/', '#/canvas'):
        entry(page, base, suffix, log, width)
    log.check(f'{width}: no account request before entering', not fixture.calls)
    page.get_by_role('button', name='Enter Atlas').click()
    if page.locator('.atlas-leaving').count():
        expect(sidebar(page)).to_have_count(0)
        log.check(f'{width}: sidebar stays absent during the entrance animation')
    expect(sidebar(page)).to_be_visible(timeout=12000)
    log.check(f'{width}: sidebar becomes visible after Enter Atlas')
    expect(page.get_by_role('button', name='Enter Atlas')).to_have_count(0)
    log.check(f'{width}: entrance layer clears after the transition')
    menu = sidebar(page)
    links = menu.get_by_role('navigation', name='Workspace navigation')
    assert links.get_by_role('link').count() == len(DESTINATIONS)
    log.check(f'{width}: exactly four product links are present')
    for name, target in DESTINATIONS.items():
        expect(links.get_by_role('link', name=name, exact=True)).to_have_attribute('href', target)
        log.check(f'{width}: {name} links to its expected destination')
    expect(links.locator('[aria-current=page]')).to_have_attribute('aria-label', 'Atlas')
    expect(links.locator('[aria-current=page]')).to_have_count(1)
    log.check(f'{width}: only Atlas is the current product')
    expect(menu.get_by_role('link', name='Beyond Marks home')).to_have_attribute('href', WORKSPACE)
    log.check(f'{width}: brand links to Workspace home')
    expect(menu.get_by_role('link', name='Sign in to Beyond Marks')).to_have_attribute('href', WORKSPACE + '?signin=1&from=atlas#/canvas/new')
    expect(menu.get_by_role('button', name='Notifications')).to_have_count(0)
    expect(menu.get_by_role('link', name='Settings')).to_have_count(0)
    log.check(f'{width}: guest sees sign-in that returns to Atlas and no private tools')
    rail = menu.bounding_box()
    surface = page.locator('.atlas-surface').bounding_box()
    if width <= 700:
        assert rail['x'] >= -0.1 and rail['x'] + rail['width'] <= width + 0.1
        assert surface['y'] + surface['height'] <= rail['y'] + 1
    else:
        assert surface['x'] >= rail['x'] + rail['width'] - 1
    log.check(f'{width}: menu stays in bounds and leaves room for the canvas')
    for target in menu.get_by_role('link').all():
        box = target.bounding_box()
        assert box and box['width'] >= 43 and box['height'] >= 43
    log.check(f'{width}: all links have usable touch targets')
    with page.expect_request('**/api/workspace-menu'):
        links.get_by_role('link', name='Atlas', exact=True).click()
    expect(page).to_have_url(base + '/#/canvas/new')
    expect(sidebar(page)).to_be_visible()
    expect(page.get_by_role('button', name='Enter Atlas')).to_have_count(0)
    log.check(f'{width}: clicking the active Atlas link stays inside the app')
    page.go_back(wait_until='domcontentloaded')
    expect(page.get_by_role('button', name='Enter Atlas')).to_be_visible(timeout=10000)
    expect(sidebar(page)).to_have_count(0)
    log.check(f'{width}: browser Back restores the entrance without the rail')
    page.close()


def account_checks(browser, base, log, destination):
    page = browser.new_page(viewport={'width': 390, 'height': 850}, service_workers='block', reduced_motion='reduce')
    fixture = MenuFixture(page, updates=UPDATES)
    goto(page, base)
    expect(page.get_by_role('button', name='Enter Atlas')).to_be_focused(timeout=15000)
    page.keyboard.press('Enter')
    menu = sidebar(page)
    profile = menu.get_by_role('button', name='Profile & security for Maya Rao')
    expect(profile).to_be_visible(timeout=12000)
    log.check('Keyboard Enter supports reduced motion and opens the authenticated sidebar')
    expect(profile).to_have_text('MR')
    log.check('Signed-in avatar has initials from the shared account')
    expect(menu.get_by_role('link', name='Settings')).to_have_attribute('href', ACCOUNT)
    log.check('Settings points to the shared account page')
    profile.click()
    dialog = page.get_by_role('dialog', name='Profile & security')
    expect(dialog).to_be_visible()
    expect(dialog.get_by_text(PROFILE['name'], exact=True)).to_be_visible()
    log.check('Profile dialog displays the signed-in name')
    expect(dialog.get_by_text(PROFILE['email'], exact=True)).to_be_visible()
    log.check('Profile dialog displays the signed-in email')
    expect(dialog.get_by_text(PROFILE['phone'], exact=True)).to_be_visible()
    log.check('Profile dialog displays the verified phone')
    expect(dialog.get_by_role('link', name='Manage account')).to_have_attribute('href', ACCOUNT)
    log.check('Manage account points to security settings')
    if destination:
        page.screenshot(path=str(Path(destination) / 'atlas-profile-mobile.png'))
    page.keyboard.press('Escape')
    expect(dialog).to_have_count(0)
    expect(profile).to_be_focused()
    log.check('Escape closes the profile dialog and restores focus')
    bell = menu.get_by_role('button', name='Notifications, 1 unread')
    expect(bell.locator('.rail-notification-dot')).to_have_count(1)
    log.check('Unread badge reflects the signed-in notification list')
    bell.click()
    dialog = page.get_by_role('dialog', name='Notifications')
    expect(dialog.get_by_text('Class available', exact=True)).to_be_visible()
    expect(dialog.get_by_text('Lesson materials are ready.', exact=True)).to_be_visible()
    expect(dialog.get_by_text('AI Agent', exact=False)).to_have_count(0)
    log.check('Notification panel shows actual account messages without legacy teasers')
    expect(dialog.get_by_role('button', name='Mark Account verified as read')).to_have_count(0)
    log.check('Read notifications have no redundant mark-as-read action')
    fixture.write_status = 503
    dialog.get_by_role('button', name='Mark Class available as read').click()
    expect(dialog.get_by_role('alert')).to_contain_text('Could not mark')
    expect(bell.locator('.rail-notification-dot')).to_have_count(1)
    log.check('A failed update displays an error and retains the unread badge')
    fixture.write_status = 200
    dialog.get_by_role('button', name='Mark Class available as read').click()
    expect(dialog.get_by_role('button', name='Mark Class available as read')).to_have_count(0)
    expect(menu.locator('.rail-notification-dot')).to_have_count(0)
    log.check('Successful mark-as-read clears only the updated badge through the server response')
    dialog.get_by_role('button', name='Close sidebar panel').click()
    expect(dialog).to_have_count(0)
    expect(menu.get_by_role('button', name='Notifications', exact=True)).to_be_focused()
    log.check('The notification close button returns focus to the bell')
    fixture.updates = []
    menu.get_by_role('button', name='Notifications', exact=True).click()
    expect(dialog.get_by_text('No notifications yet.')).to_be_visible()
    log.check('Empty accounts get an honest empty notifications state')
    dialog.get_by_role('button', name='Close sidebar panel').click()
    fixture.updates = None
    menu.get_by_role('button', name='Notifications', exact=True).click()
    expect(dialog.get_by_text('Notifications are currently unavailable.')).to_be_visible()
    log.check('Notification service failures display an availability status')
    dialog.get_by_role('button', name='Close sidebar panel').click()
    profile.click()
    fixture.profile = SECOND
    page.evaluate("window.dispatchEvent(new Event('focus'))")
    switched = menu.get_by_role('button', name='Profile & security for Ananya Das')
    expect(switched).to_have_text('AD')
    expect(page.get_by_role('dialog')).to_have_count(0)
    expect(page.get_by_text(PROFILE['email'], exact=True)).to_have_count(0)
    log.check('Changing accounts closes the old dialog and removes the previous student details')
    switched.click()
    dialog = page.get_by_role('dialog', name='Profile & security')
    expect(dialog.get_by_text(SECOND['phone'], exact=True)).to_be_visible()
    expect(dialog.locator('.rail-account-detail')).to_have_count(1)
    log.check('Phone-only profiles show their verified phone without a placeholder email')
    fixture.status = 401
    page.evaluate("window.dispatchEvent(new Event('focus'))")
    expect(menu.get_by_role('link', name='Sign in to Beyond Marks')).to_be_visible()
    expect(page.get_by_role('dialog')).to_have_count(0)
    log.check('An expired session closes private panels and returns to sign-in')
    fixture.status = 503
    page.evaluate("window.dispatchEvent(new Event('focus'))")
    retry = menu.get_by_role('button', name='Retry loading account')
    expect(retry).to_be_visible()
    log.check('An account outage exposes Retry and leaves product navigation available', menu.get_by_role('link', name='Atlas').is_visible())
    fixture.status = 200
    retry.click()
    expect(switched).to_be_visible()
    log.check('Retry recovers the correct account details')
    page.close()


def route_checks(browser, base, log):
    page = browser.new_page(viewport={'width': 1440, 'height': 850}, service_workers='block', reduced_motion='reduce')
    MenuFixture(page, status=401)
    for route in ('#/canvas/new', '#/canvas/example', '#/canvas/atlas/agent-loop', '#/playground', '#/practice/dsa', '#/image-generation/1'):
        goto(page, base, route)
        expect(sidebar(page)).to_be_visible(timeout=15000)
        expect(page.get_by_role('button', name='Enter Atlas')).to_have_count(0)
        log.check(f'Direct route {route} keeps the correct sidebar state')
    goto(page, base, '#/canvas/atlas/agent-loop?chapter=2')
    expect(sidebar(page).get_by_role('link', name='Sign in to Beyond Marks')).to_have_attribute('href', WORKSPACE + '?signin=1&from=atlas#/canvas/atlas/agent-loop?chapter=2')
    log.check('Deep-link sign-in retains the class and chapter in the return URL')
    page.goto(base + '/review/llm-basics', wait_until='domcontentloaded')
    expect(sidebar(page)).to_be_visible(timeout=15000)
    log.check('The standalone reviewed lesson retains navigation')
    page.close()


def navigation_checks(browser, base, log):
    page = browser.new_page(viewport={'width': 1440, 'height': 850}, service_workers='block', reduced_motion='reduce')
    fixture = MenuFixture(page, updates=[])
    targets = [('Home', DESTINATIONS['Home']), ('Shop', DESTINATIONS['Shop']), ('Alter', DESTINATIONS['Alter']),
               ('Beyond Marks home', WORKSPACE), ('Settings', ACCOUNT)]
    for name, target in targets:
        page.route(target, lambda route: route.fulfill(content_type='text/html', body='<title>Fixture destination</title>'))
        goto(page, base, '#/canvas/new')
        sidebar(page).get_by_role('link', name=name, exact=True).click()
        expect(page).to_have_url(target)
        log.check(f'Clicking {name} opens its intended page')
    goto(page, base, '#/canvas/new')
    sidebar(page).get_by_role('button', name='Profile & security for Maya Rao').click()
    page.get_by_role('dialog', name='Profile & security').get_by_role('link', name='Manage account').click()
    expect(page).to_have_url(ACCOUNT)
    log.check('Clicking Manage account opens Account settings')
    fixture.status = 401
    sign_in = WORKSPACE + '?signin=1&from=atlas'
    page.route(sign_in, lambda route: route.fulfill(content_type='text/html', body='<title>Fixture sign-in</title>'))
    goto(page, base, '#/canvas/new')
    sidebar(page).get_by_role('link', name='Sign in to Beyond Marks').click()
    expect(page).to_have_url(sign_in + '#/canvas/new')
    log.check('Clicking Sign in opens Workspace with the in-app return hash')
    page.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('base')
    parser.add_argument('--chromium', default=os.environ.get('ATLAS_CHROMIUM'))
    parser.add_argument('--results')
    parser.add_argument('--screenshots')
    args = parser.parse_args()
    base = args.base.rstrip('/')
    log = Results()
    failed = None
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=args.chromium)
            for width, height in ((320, 700), (390, 850), (1440, 900)):
                viewport_checks(browser, base, width, height, log)
            account_checks(browser, base, log, args.screenshots)
            route_checks(browser, base, log)
            navigation_checks(browser, base, log)
    except Exception as exc:
        failed = str(exc).splitlines()[0]
        raise
    finally:
        log.write(args.results, base, failed)
    print(f'{len(log.items)} Atlas menu browser checks passed')


if __name__ == '__main__':
    main()
