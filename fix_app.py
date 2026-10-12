import os

path = 'src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

dock_items_str = """
  const dockItems = [
    { key: 'dashboard', label: 'Home', Icon: Home },
    { key: 'opportunities', label: 'Search', Icon: Search },
    { key: 'my_resumes', label: 'Resumes', Icon: FileText },
    { key: 'application_tracker', label: 'Saved', Icon: Bookmark },
    { key: 'my_profile', label: 'Profile', Icon: User }
  ];
"""

if "const dockItems = [" not in code:
    code = code.replace('// --- MAIN STUDENT PORTAL ---', dock_items_str + '\n  // --- MAIN STUDENT PORTAL ---')

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)
print("Injected dockItems.")
