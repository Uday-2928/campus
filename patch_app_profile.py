import re

path = 'src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# Make sure fetchStudentProfile is imported
if 'fetchStudentProfile' not in code:
    code = code.replace(
        "signOutStudent,\n    getCurrentSession,\n    onAuthStateChange\n} from './services/supabaseService';",
        "signOutStudent,\n    getCurrentSession,\n    onAuthStateChange,\n    fetchStudentProfile\n} from './services/supabaseService';"
    )

old_use_effect_body = r"""      getCurrentSession\(\)\.then\(\(\{ session, error \}\) => \{
        if \(session && session\.user\) \{
          // If a session exists, automatically log them in!
          setUserRole\('student'\);
          setPortalMode\('portal_student'\);
          // Optionally, populate currentStudent with session\.user\.email
          setCurrentStudent\(prev => \(\{
            \.\.\.prev,
            email: session\.user\.email,
            name: session\.user\.user_metadata\?\.fullName \|\| session\.user\.email\.split\('@'\)\[0\]
          \}\)\);
        \}
      \}\);"""

new_use_effect_body = """      getCurrentSession().then(async ({ session, error }) => {
        if (session && session.user) {
          setUserRole('student');
          setPortalMode('portal_student');
          // Fetch real profile from DB
          const { data: profile } = await fetchStudentProfile(session.user.email);
          if (profile) {
            setCurrentStudent(profile);
          } else {
            setCurrentStudent(prev => ({
              ...prev,
              email: session.user.email,
              name: session.user.user_metadata?.fullName || session.user.email.split('@')[0]
            }));
          }
        }
      });"""

code = re.sub(old_use_effect_body, new_use_effect_body, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Updated App.jsx to load the real profile on startup!")
