import re

path = 'src/components/common/OpportunityDetailsModal.jsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Add BookOpen to imports if not present
if 'BookOpen' not in content:
    content = content.replace("Award, FileText, Compass", "Award, FileText, Compass, BookOpen")

# Add resources to destructuring
if 'resources,' not in content:
    content = content.replace("benefits,\n    whyMatch", "benefits,\n    whyMatch,\n    resources")

# The block to add
resources_block = """
          {resources && resources.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-600" /> Recommended Study Resources
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {resources.map((res, i) => (
                  <a 
                    key={i} 
                    href={res.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-purple-300 hover:bg-purple-50 transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-purple-700" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 group-hover:text-purple-900">{res.title}</div>
                        <div className="text-xs font-medium text-slate-500">{res.type}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}
"""

# Insert it before the benefits block or at the end of the body
# Let's insert it right after the benefits block.
benefits_block_regex = r"(\{benefits && benefits\.length > 0 && \([\s\S]*?\}\)\n\s*\}?\n\s*</div\s*>)"
# Actually, matching closing div of benefits is tricky with regex. 
# Better to find "</div>" before "{/* Footer Actions */}"
footer_idx = content.find("{/* Footer Actions */}")
if footer_idx != -1:
    body_close_idx = content.rfind("</div>", 0, footer_idx)
    if body_close_idx != -1:
        content = content[:body_close_idx] + resources_block + "\n        " + content[body_close_idx:]

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated OpportunityDetailsModal")
