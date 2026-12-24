"""Shared helpers for split.py and build.py (no behaviour of the game lives here)."""
import re, os

SENT_BLOCK = re.compile(r'/\*§§.*?§§\*/\n', re.S)      # generated section header
SENT_LINE = re.compile(r'^/\*§ .*?\*/\n', re.M)        # generated one-line note

HEAD_END = '<style>\n'
CSS_END = '</style></head>'
JS_OPEN = '<script>\n{\n'
JS_CLOSE = '}\n</script>'


def read(p):
    with open(p, encoding='utf8', newline='') as f:
        return f.read()


def write(p, s):
    os.makedirs(os.path.dirname(os.path.abspath(p)), exist_ok=True)
    with open(p, 'w', encoding='utf8', newline='') as f:
        f.write(s)


def strip_generated(js):
    """Remove comments written by split.py so a tidy file can be split again."""
    js = SENT_BLOCK.sub('', js)
    return SENT_LINE.sub('', js)
