import os
import re

path = 'src/components/bencho/bencho.css'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

code = re.sub(r'\\n\s*box-shadow:', ' box-shadow:', code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)
