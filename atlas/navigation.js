export function workspaceSignInUrl(hash = '') {
  const route = hash.replace(/^#\/?/, '');
  const [page, id] = route.split('?')[0].split('/');
  const destination = !page || (page === 'canvas' && !id) ? 'canvas/new' : route;
  return `https://beyondmarks.ai/?signin=1&from=atlas#/${destination}`;
}
