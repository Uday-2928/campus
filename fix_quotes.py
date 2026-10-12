import re

path = 'src/views/student/OpportunitiesView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace(r"\'lucide-react\'", "'lucide-react'")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Fixed quote syntax")
