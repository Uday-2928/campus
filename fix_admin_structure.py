import os

path = 'src/views/admin/AdminViews.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

broken_part = """          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveAdminTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeAdminTab === t.id 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* VIEW 1: OPPORTUNITIES MANAGER */}
        {activeAdminTab === 'opportunities' && ("""

fixed_part = """          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveAdminTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeAdminTab === t.id 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onSwitchToStudent}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Student View</span>
          </button>
          <button
            onClick={onLogout}
            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto w-full">
        {/* VIEW 1: OPPORTUNITIES MANAGER */}
        {activeAdminTab === 'opportunities' && ("""

code = code.replace(broken_part, fixed_part)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Fixed AdminViews structure")
