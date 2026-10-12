import re

path = 'src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Add getCurrentSession, onAuthStateChange to imports
code = code.replace(
    "signOutStudent \n} from './services/supabaseService';",
    "signOutStudent,\n    getCurrentSession,\n    onAuthStateChange\n} from './services/supabaseService';"
)

# 2. Add useEffect to check session on mount
session_hook = """  // Authenticated Role: null | 'student' | 'admin'
  const [userRole, setUserRole] = useState(null);

  // Check for existing session on startup
  useEffect(() => {
    if (isSupabaseActive()) {
      getCurrentSession().then(({ session, error }) => {
        if (session && session.user) {
          // If a session exists, automatically log them in!
          setUserRole('student');
          setPortalMode('portal_student');
          // Optionally, populate currentStudent with session.user.email
          setCurrentStudent(prev => ({
            ...prev,
            email: session.user.email,
            name: session.user.user_metadata?.fullName || session.user.email.split('@')[0]
          }));
        }
      });
      
      // Also listen for login/logout events across tabs
      const { data: authListener } = onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setUserRole('student');
          setPortalMode('portal_student');
        } else if (event === 'SIGNED_OUT') {
          setUserRole(null);
          setPortalMode('landing');
        }
      });
      return () => {
        if (authListener?.subscription) authListener.subscription.unsubscribe();
      };
    }
  }, []);
"""

code = re.sub(r"  // Authenticated Role: null \| 'student' \| 'admin'\s+const \[userRole, setUserRole\] = useState\(null\);", session_hook.strip('\n'), code)


with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Injected session persistence logic into App.jsx!")
