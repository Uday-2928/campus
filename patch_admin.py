import re

path = 'src/views/auth/AdminAuth.jsx'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

new_imports = """import React, { useState, useEffect } from 'react';
import { Shield, Lock, User, ArrowRight, ArrowLeft, Key, CheckCircle2, AlertCircle } from 'lucide-react';
import { initAuthDatabase, authenticateUser } from '../../services/authDatabase';

export function AdminAuth({ onLoginSuccess, onSwitchToStudent, onBackToLanding }) {
  const [adminId, setAdminId] = useState('uday');
  const [password, setPassword] = useState('uday');
  const [error, setError] = useState('');

  useEffect(() => {
    initAuthDatabase();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const result = authenticateUser(adminId, password, 'admin');
    if (result.success) {
      onLoginSuccess();
    } else {
      setError('Invalid admin ID or password');
    }
  };"""

# Replace from 'import React' down to 'handleSubmit = (e) => {'
# Wait, it's easier to use a regex or string replacement.
content = re.sub(
    r"import React[\s\S]*?handleSubmit = \(e\) => \{[\s\S]*?onLoginSuccess\(\);\n  \};",
    new_imports,
    content
)

# Replace 'adminEmail' with 'adminId' in the JSX
content = content.replace('adminEmail', 'adminId')
content = content.replace('Official TPO Admin Email', 'Admin ID (Username)')
content = content.replace('type="email"', 'type="text"')
content = content.replace('Mail className=', 'User className=')

# Add error rendering
error_block = """        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <form"""
content = content.replace('<form', error_block)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated AdminAuth")
