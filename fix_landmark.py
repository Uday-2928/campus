import re

path = 'src/views/student/OpportunitiesView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

if 'Landmark' not in content[:content.find('from \'lucide-react\'')]:
    content = re.sub(
        r'import\s+\{([\s\S]*?)\}\s+from\s+\'lucide-react\';',
        r'import {\g<1>, Landmark} from \'lucide-react\';',
        content,
        count=1
    )

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Fixed Landmark import in OpportunitiesView.jsx")
