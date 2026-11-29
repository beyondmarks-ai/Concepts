from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

from company_logos import cache_logo, image_bytes, image_type, site_mark
from question_canvas import connect, dispatch


class CompanyLogoTests(unittest.TestCase):
    def test_wordmark_is_never_used_as_card_icon(self):
        page={"branding":{"images":{"logo":"/wordmark.svg","favicon":"/mark.svg"}}}
        with patch("company_logos.image_bytes",return_value=b"<svg></svg>") as fetch:
            self.assertEqual(site_mark(page,"https://example.com")[0],"image/svg+xml")
            fetch.assert_called_once_with("/mark.svg","https://example.com")
        del page["branding"]["images"]["favicon"]
        with patch("company_logos.image_bytes",return_value=b"not an icon") as fetch:
            with self.assertRaises(ValueError):site_mark(page,"https://example.com")
            fetch.assert_called_once_with("/favicon.ico","https://example.com")
    def test_scrape_once_and_reuse_after_reopening(self):
        raw=image_bytes("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'/%3E","https://example.com")
        with TemporaryDirectory() as folder, patch("company_logos.scrape",return_value=(image_type(raw),raw)) as scrape:
            path=Path(folder)/"canvas.db"
            with closing(connect(path)) as db:
                cache_logo(db,"www.example.com")
            with closing(connect(path)) as db:
                cache_logo(db,"example.com")
                self.assertEqual(dispatch(db,"logo",{"domain":"example.com"})["mime"],"image/svg+xml")
            scrape.assert_called_once_with("example.com")

    def test_unavailable_logo_does_not_cause_repeated_scrapes(self):
        with TemporaryDirectory() as folder, closing(connect(Path(folder)/"canvas.db")) as db:
            with patch("company_logos.scrape",side_effect=ValueError("missing image")) as scrape:
                cache_logo(db,"example.com")
                cache_logo(db,"example.com")
                cache_logo(db,"localhost")
                scrape.assert_called_once()
                self.assertEqual(dispatch(db,"logo",{"domain":"example.com"}),{"missing":True})
            self.assertIsNone(image_type(b"<html>error</html>"))
