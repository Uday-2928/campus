import os

path = 'src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

target_array = "['opportunities', 'campus_drives', 'jobs', 'internships', 'hackathons', 'workshops', 'saved_opportunities']"
new_array = "['opportunities', 'campus_drives', 'jobs', 'internships', 'hackathons', 'workshops', 'saved_opportunities', 'govt_jobs']"
code = code.replace(target_array, new_array)

target_mapping = "currentStudentScreen === 'saved_opportunities' ? 'Saved' : 'All'"
new_mapping = "currentStudentScreen === 'govt_jobs' ? 'Govt. Jobs' :\n                currentStudentScreen === 'saved_opportunities' ? 'Saved' : 'All'"
code = code.replace(target_mapping, new_mapping)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)
print("Updated App.jsx routing")
