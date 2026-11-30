# Builds index.html from ../app.html (the shared page) by adding the document
# head and the Firebase store. Run: python3 build.py
import pathlib
here = pathlib.Path(__file__).parent
body = (here / "app.html").read_text(encoding="utf-8")
head = """<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#f3eee3">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="החתונה שלנו">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icon.png">
"""
body = body.replace("<!--STORE-->", '<script type="module" src="store-firebase.js"></script>')
(here / "index.html").write_text(head + body.replace("<title>", "<title>", 1) + "\n</html>\n", encoding="utf-8")
print("index.html written")
