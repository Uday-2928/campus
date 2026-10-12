import os
import re

path = 'src/views/admin/AdminViews.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace(
  'import { \n  Shield',
  "import { CreateMenu } from '../../components/bencho/CreateMenu';\nimport { \n  Shield"
)

# Find the "Add Opportunity" button and replace it with CreateMenu
old_button = """                <button
                  onClick={() => setActiveAdminTab('create_opp')}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Opportunity</span>
                </button>"""

new_menu = """                <div className="relative z-50 mr-12 mt-4 scale-75 origin-top-right">
                  <CreateMenu 
                    items={[
                      { key: 'create_opp', label: 'New Opportunity' },
                      { key: 'create_drive', label: 'New Drive' },
                      { key: 'create_post', label: 'New Post' }
                    ]}
                    onSelect={(key) => setActiveAdminTab('create_opp')}
                  />
                </div>"""

if old_button in code:
    code = code.replace(old_button, new_menu)
else:
    # Use regex if exact match fails due to formatting
    code = re.sub(r'<button[\s\S]*?Add Opportunity[\s\S]*?</button>', new_menu, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Updated AdminViews")
