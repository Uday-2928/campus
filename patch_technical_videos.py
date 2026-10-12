import re

path = 'src/views/student/TrainingHubView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

old_array_regex = r'\[\s*\{\s*topic:\s*"Embedded C & RTOS"[\s\S]*?\]'

new_array = """[
              { topic: "C Language Mastery", desc: "Complete C Language in 30 minutes | A to Z in C", progress: "88%", video: "https://www.youtube.com/embed/DOHD-8smkTs" },
              { topic: "JavaScript for Beginners", desc: "Core JavaScript concepts and web development fundamentals", progress: "45%", video: "https://www.youtube.com/embed/9qEMbbNGAGI" },
              { topic: "Java Programming", desc: "Object-oriented programming, classes, and Java basics (Zero to Hero)", progress: "12%", video: "https://www.youtube.com/embed/SG6VYXLGUBk" },
              { topic: "Python Full Course", desc: "Comprehensive Python 9-hour course from zero to hero", progress: "65%", video: "https://www.youtube.com/embed/fHKPQEVCX-s" },
              { topic: "Data Structures & Algorithms", desc: "Complete DSA series implemented in Python", progress: "30%", video: "https://www.youtube.com/embed/cKeKp17afZw" }
            ]"""

# Substitute the old array with the new one
code = re.sub(old_array_regex, new_array, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Injected user's 5 YouTube videos into Technical tab!")
