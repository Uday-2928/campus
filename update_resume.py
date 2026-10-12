import os
import re

path = 'src/views/student/ResumeAnalyzerView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace(
  'import { \n  FileText',
  "import { CanvasToolbar } from '../../components/bencho/CanvasToolbar';\nimport { \n  FileText"
)

toolbar = """      {/* Floating Canvas Toolbar for Resume Editing features */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:block drop-shadow-2xl">
        <CanvasToolbar />
      </div>
"""

code = code.replace('<div className="space-y-6">', '<div className="space-y-6">\n' + toolbar)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Updated ResumeAnalyzerView")
