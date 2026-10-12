import re

path = 'src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

old_handler = r"""  const handleStudentAuthSuccess = \(registeredData\) => \{
    if \(registeredData\) \{
      setCurrentStudent\(prev => \(\{
        \.\.\.prev,
        name: registeredData\.fullName \|\| prev\.name,
        email: registeredData\.email \|\| prev\.email,
        mobile: registeredData\.mobile \|\| prev\.mobile,
        college: registeredData\.college \|\| prev\.college,
        branch: registeredData\.branch \|\| prev\.branch,
        degree: registeredData\.degree \|\| prev\.degree,
        cgpa: registeredData\.cgpa \|\| prev\.cgpa,
        careerGoal: registeredData\.careerGoal \|\| prev\.careerGoal,
        targetRole: registeredData\.careerGoal \|\| prev\.targetRole,
        skills: registeredData\.skills && registeredData\.skills\.length > 0
          \? registeredData\.skills\.map\(s => typeof s === 'string' \? \{ name: s, level: 'Intermediate', exp: '1\+ yrs', verified: true \} : s\)
          : prev\.skills,
      \}\)\);
    \}
    setUserRole\('student'\);
    setPortalMode\('portal_student'\);
  \};"""

new_handler = """  const handleStudentAuthSuccess = (registeredData) => {
    if (registeredData) {
      setCurrentStudent(registeredData);
    }
    setUserRole('student');
    setPortalMode('portal_student');
  };"""

code = re.sub(old_handler, new_handler, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Fixed handleStudentAuthSuccess in App.jsx!")
