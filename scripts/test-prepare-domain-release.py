"""Regression tests for isolated release and legacy compatibility artifacts."""
import importlib.util
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location('release', Path(__file__).with_name('prepare-domain-release.py'))
release = importlib.util.module_from_spec(spec)
spec.loader.exec_module(release)

class ReleaseTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.source = self.root / 'dist'
        self.preview = self.root / 'preview'
        for root, prefix in ((self.source, 'kz/'), (self.preview, '')):
            for filename in (['index.html', '404.html', 'admin/index.html', 'downloads/a.pdf'] +
                             [prefix + lang + '/index.html' for lang in ('ru', 'kk', 'en')]):
                file = root / filename
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_bytes(b'original')
        (self.preview / '_headers').write_text('/*\n  X-Robots-Tag: noindex, nofollow\n')
        (self.preview / '_redirects').write_text('/kz/ru/ /ru/ 301\n')
        (self.preview / 'robots.txt').write_text('User-agent: *\nDisallow: /\n')

    def test_production_noindex_default_and_explicit_indexing(self):
        blocked, indexed = self.root / 'blocked', self.root / 'indexed'
        release.production(self.preview, blocked)
        self.assertEqual((blocked / '_headers').read_bytes(), (self.preview / '_headers').read_bytes())
        release.production(self.preview, indexed, True)
        self.assertIn('Allow: /', (indexed / 'robots.txt').read_text())
        self.assertNotIn('Disallow: /', (indexed / 'robots.txt').read_text())
        headers = (indexed / '_headers').read_text()
        self.assertNotIn('X-Robots-Tag', headers.split('/admin')[0])
        self.assertIn('/admin/*\n  X-Robots-Tag: noindex, nofollow', headers)
        self.assertEqual((indexed / 'ru/index.html').read_bytes(), b'original')

    def test_legacy_redirects_and_preserves_original_files(self):
        output = self.root / 'legacy'
        self.assertEqual(release.legacy(self.source, self.preview, output)['redirect_pages'], 4)
        page = (output / 'kz/kk/index.html').read_text()
        self.assertIn('href="https://autismkz.com/kk/"', page)
        self.assertIn('content="0;url=https://autismkz.com/kk/"', page)
        self.assertIn('location.search+location.hash', page)
        self.assertIn('lang="kk"', page)
        for relative in ('404.html', 'admin/index.html', 'downloads/a.pdf'):
            self.assertEqual((output / relative).read_bytes(), b'original')
        self.assertEqual((self.source / 'kz/kk/index.html').read_bytes(), b'original')

    def test_missing_target_fails_before_output(self):
        (self.source / 'kz/ru/unknown.html').write_text('unmapped')
        output = self.root / 'legacy'
        with self.assertRaises(ValueError):
            release.legacy(self.source, self.preview, output)
        self.assertFalse(output.exists())

if __name__ == '__main__':
    unittest.main()
