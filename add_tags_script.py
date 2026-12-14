import os
root = r'C:\Users\Fury\Zotero\storage\blog-live'
changed = []
for dirpath, dirnames, filenames in os.walk(root):
    if '.git' in dirpath.split(os.sep):
        continue
    for fn in filenames:
        if not fn.endswith('.html'):
            continue
        p = os.path.join(dirpath, fn)
        t = open(p, encoding='utf-8', errors='ignore').read()
        if 'fury-projects.js' not in t:
            continue
        if 'fury-tags.js' in t:
            continue
        old = '<script src="/assets/js/fury-projects.js" defer></script>'
        new = old + '\n  <script src="/assets/js/fury-tags.js" defer></script>'
        if old in t:
            t = t.replace(old, new, 1)
            open(p, 'w', encoding='utf-8', newline='').write(t)
            changed.append(os.path.relpath(p, root))
print('changed', len(changed))
print('\n'.join(changed))
