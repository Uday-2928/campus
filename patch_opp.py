import re

path = 'src/views/student/OpportunitiesView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace("Check, RefreshCw } from 'lucide-react';", "Check, RefreshCw, Landmark } from 'lucide-react';")

cat_target = "{ id: 'Research', label: 'Research Fellowships', icon: BookOpen },"
new_cat = "{ id: 'Govt. Jobs', label: 'Govt. & Public Sector', icon: Landmark },"

content = content.replace(cat_target, cat_target + '\n    ' + new_cat)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated OpportunitiesView.jsx")
