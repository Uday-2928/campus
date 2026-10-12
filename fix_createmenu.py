import os

path = 'src/components/bencho/CreateMenu.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# Fix the broken line
broken_line = "{it.icon && {it.icon ? <it.icon size={15} strokeWidth={2} /> : (it.Icon && <it.Icon size={15} strokeWidth={2} />)}}"
fixed_line = "{(it.icon || it.Icon) && React.createElement(it.icon || it.Icon, { size: 15, strokeWidth: 2 })}"

code = code.replace(broken_line, fixed_line)

# Wait, if it didn't match perfectly, let's just use regex
import re
code = re.sub(r'\{it\.icon && \{it\.icon \?.*?\}\}', fixed_line, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)
