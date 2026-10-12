import re

path = 'src/views/student/ResumeAnalyzerView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# Remove CanvasToolbar imports and usage
code = re.sub(r"import\s*\{\s*CanvasToolbar\s*\}\s*from\s*'../../components/bencho/CanvasToolbar';\n?", "", code)
code = re.sub(r"\{/\*\s*Floating Canvas Toolbar.*?\*/\}\s*<div[^>]*>\s*<CanvasToolbar\s*/>\s*</div>", "", code, flags=re.DOTALL)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Removed CanvasToolbar from ResumeAnalyzerView.jsx")
