import os

path = 'src/components/student/StudentSidebar.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

code = code.replace('Flame, Mic', 'Flame, Mic, Landmark')

insert_target = '{ id: "hackathons", label: "Hackathons", icon: Trophy, badge: "Hot" },'
new_entry = '{ id: "govt_jobs", label: "Government Jobs", icon: Landmark },\n        '
code = code.replace(insert_target, new_entry + insert_target)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)
print("Updated StudentSidebar.jsx")
