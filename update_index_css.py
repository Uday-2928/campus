import os

path = 'src/index.css'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

if 'bencho.css' not in content:
    content = content.replace('@import "tailwindcss";', '@import "tailwindcss";\n@import "./components/bencho/bencho.css";')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
print("Updated index.css")
