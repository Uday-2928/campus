import re

path = 'src/services/supabaseService.js'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# Replace the fallback logic in fetchStudentProfile
old_fetch = r"""    try \{
      const \{ data, error \} = await supabase
        \.from\('students'\)
        \.select\('\*'\)
        \.eq\('email', email\)
        \.maybeSingle\(\);

      if \(error \|\| !data\) \{
        return \{ data: studentProfile, error \};
      \}

      // Map database snake_case columns to camelCase profile model
      return \{
        data: \{
          name: data\.full_name \|\| studentProfile\.name,
          email: data\.email,
          mobile: data\.mobile \|\| studentProfile\.mobile,
          college: data\.college \|\| studentProfile\.college,
          branch: data\.branch \|\| studentProfile\.branch,
          degree: data\.degree \|\| studentProfile\.degree,
          cgpa: data\.cgpa \? String\(data\.cgpa\) : studentProfile\.cgpa,
          careerGoal: data\.career_goal \|\| studentProfile\.careerGoal,
          targetRole: data\.target_role \|\| studentProfile\.targetRole,
          skills: data\.skills \|\| studentProfile\.skills,
          interests: data\.interests \|\| studentProfile\.interests,
          resumes: data\.resumes \|\| studentProfile\.resumes,
          readinessBreakdown: data\.readiness_breakdown \|\| studentProfile\.readinessBreakdown,
          profileCompletion: data\.profile_completion \|\| 40,
          careerReadiness: data\.career_readiness \|\| 0
        \},
        error: null
      \};
    \} catch \(err\) \{
      return \{ data: studentProfile, error: err \};
    \}"""

new_fetch = """    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      if (error || !data) {
        // If they don't exist in the DB yet, create a blank profile for them, don't use Aarav!
        const newProfile = {
          ...studentProfile, // keep structure for arrays/objects
          name: email.split('@')[0],
          email: email,
          mobile: '',
          college: 'Update your college',
          branch: 'Update your branch',
          degree: '',
          cgpa: '0.0',
          careerGoal: 'Update your career goal',
          targetRole: 'Update your target role',
        };
        return { data: newProfile, error };
      }

      // Map database snake_case columns to camelCase profile model
      return {
        data: {
          name: data.full_name || email.split('@')[0],
          email: data.email,
          mobile: data.mobile || '',
          college: data.college || 'Update your college',
          branch: data.branch || 'Update your branch',
          degree: data.degree || '',
          cgpa: data.cgpa ? String(data.cgpa) : '0.0',
          careerGoal: data.career_goal || 'Update your career goal',
          targetRole: data.target_role || 'Update your target role',
          skills: data.skills || [],
          interests: data.interests || [],
          resumes: data.resumes || [],
          readinessBreakdown: data.readiness_breakdown || studentProfile.readinessBreakdown, // keep safe defaults for radar chart
          profileCompletion: data.profile_completion || 40,
          careerReadiness: data.career_readiness || 0
        },
        error: null
      };
    } catch (err) {
      return { data: studentProfile, error: err };
    }"""

code = re.sub(old_fetch, new_fetch, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Patched fetchStudentProfile to use real data instead of Aarav's mock data!")
