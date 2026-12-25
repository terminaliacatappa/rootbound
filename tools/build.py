#!/usr/bin/env python3
"""Build index.html from src/.   python3 tools/build.py [output.html]

index.html = html/head.html + <style> css/game.css </style></head> + html/body.html
             + <script> { js/*.js in file-name order } </script> + html/tail.html
The result is one self-contained file (images, workers and music are separate files next to it).
"""
import sys, os, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rbtool import *

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = os.path.join(ROOT, 'src')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'index.html')
js = ''.join(read(p) for p in sorted(glob.glob(os.path.join(S, 'js', '*.js'))))
html = (read(os.path.join(S, 'html/head.html')) + HEAD_END + read(os.path.join(S, 'css/game.css')) + CSS_END
        + read(os.path.join(S, 'html/body.html')) + JS_OPEN + js + JS_CLOSE + read(os.path.join(S, 'html/tail.html')))
write(out, html)
print('built %s (%d bytes)' % (out, len(html.encode('utf8'))))
