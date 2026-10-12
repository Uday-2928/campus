import os

path = 'src/views/admin/AdminViews.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# We need to replace the damaged portion back to the correct React structure.
# The damaged portion starts with:
#           ].map(t => (
#                             <div className="relative z-50 mr-12 mt-4 scale-75 origin-top-right">
#                   <CreateMenu

# Let's find exactly where the damage starts.
target = '].map(t => (\n                            <div className="relative z-50 mr-12 mt-4 scale-75 origin-top-right">'
idx = code.find(target)

if idx != -1:
    before = code[:idx]
    # We need to reconstruct the middle part
    middle = """].map(t => (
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
        {activeAdminTab === 'opportunities' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">Active Campus Opportunities</h3>
                <p className="text-xs text-slate-500 mt-1">Manage drives, internships, and tests.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveAdminTab('ai_extract')}
                  className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs flex items-center gap-1.5 transition-colors border border-purple-200"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Extract from JD</span>
                </button>
                <div className="relative z-50 mr-2 mt-2 scale-90 origin-top-right">
                  <CreateMenu 
                    items={[
                      { key: 'create_opp', label: 'New Opportunity' },
                      { key: 'create_drive', label: 'New Drive' },
                      { key: 'create_post', label: 'New Post' }
                    ]}
                    onSelect={(key) => setActiveAdminTab('create_opp')}
                  />
                </div>
              </div>
            </div>"""
            
    # Now find the end of the damaged portion.
    # The damaged portion ends right before:
    #             <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 shadow-xs">
    end_target = '            <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 shadow-xs">'
    end_idx = code.find(end_target)
    
    if end_idx != -1:
        after = code[end_idx:]
        with open(path, 'w', encoding='utf-8') as f:
            f.write(before + middle + '\n\n' + after)
        print("Restored AdminViews successfully.")
    else:
        print("Could not find end target")
else:
    print("Could not find start target")
