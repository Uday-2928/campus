import os
import re

app_path = 'src/App.jsx'
with open(app_path, 'r', encoding='utf-8') as f:
    app_code = f.read()

# Add imports
app_code = app_code.replace(
    "import { FloatingQuickAction } from './components/common/FloatingQuickAction';",
    "import { RadialMenu } from './components/bencho/RadialMenu';\nimport { MagnifyingDock } from './components/bencho/MagnifyingDock';\nimport { Home, Search, FileText, Bookmark, User, FileSearch, Target, Briefcase, BookOpen, CheckSquare, Sparkles } from 'lucide-react';"
)

dock_items = """const dockItems = [
    { key: 'dashboard', label: 'Home', Icon: Home },
    { key: 'opportunities', label: 'Search', Icon: Search },
    { key: 'my_resumes', label: 'Resumes', Icon: FileText },
    { key: 'application_tracker', label: 'Saved', Icon: Bookmark },
    { key: 'my_profile', label: 'Profile', Icon: User }
  ];

  const handleLoginSuccess = () => {"""
app_code = app_code.replace('const handleLoginSuccess = () => {', dock_items)

radial_block = """<div className="fixed bottom-24 right-10 z-40 hidden md:block scale-90 origin-bottom-right drop-shadow-2xl">
        <RadialMenu
          count={6}
          items={[
            { key: 'ats_analyzer', label: 'ATS', Icon: FileSearch },
            { key: 'resume_job_match', label: 'Match', Icon: Target },
            { key: 'opportunities', label: 'Jobs', Icon: Briefcase },
            { key: 'training_hub', label: 'Practice', Icon: BookOpen },
            { key: 'application_tracker', label: 'Track', Icon: CheckSquare },
            { key: 'ai_assistant', label: 'Ask AI', Icon: Sparkles }
          ]}
          onSelect={(key) => setCurrentStudentScreen(key)}
        />
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 drop-shadow-2xl">
        <div className="rounded-full bg-slate-900/5 backdrop-blur-3xl border border-slate-200/50 p-1">
          <MagnifyingDock 
            items={dockItems} 
            currentActive={currentStudentScreen}
            onSelect={(key) => setCurrentStudentScreen(key)} 
          />
        </div>
      </div>"""

app_code = re.sub(r'<FloatingQuickAction[\s\S]*?/>', radial_block, app_code)

with open(app_path, 'w', encoding='utf-8') as f:
    f.write(app_code)

print("Updated App.jsx with Bencho components")
