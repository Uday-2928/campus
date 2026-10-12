import re

path = 'src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# Pattern to remove the MagnifyingDock wrapper
pattern = r'<div className="fixed bottom-6 left-1/2.*?<MagnifyingDock.*?</div>\s*</div>'
code = re.sub(pattern, '', code, flags=re.DOTALL)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Removed MagnifyingDock from App.jsx")
