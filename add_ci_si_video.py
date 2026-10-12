import re

path = 'src/views/student/TrainingHubView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

new_question = """    {
      topic: "Averages",
      question: "The average of 5 consecutive odd numbers is 27. What is the highest number among them?",
      options: ["31", "29", "33", "27"],
      correct: 0,
      explanation: "Let the middle number be x. The numbers are x-4, x-2, x, x+2, x+4. Their average is x = 27. The highest number is x+4 = 31.",
      videoUrl: "https://www.youtube.com/embed/Qx73gH1kdfw"
    },
    {
      topic: "Simple & Compound Interest",
      question: "The simple interest on a sum of money is Rs. 1200 for 3 years at 5% per annum. What will be the compound interest on that same sum at the same rate and for the same period?",
      options: ["Rs. 1261", "Rs. 1250", "Rs. 1260", "Rs. 1300"],
      correct: 0,
      explanation: "SI for 3 years = 1200, so SI for 1 year = 400. Principal = (400 * 100)/5 = 8000. Amount under CI = 8000(1 + 5/100)^3 = 9261. CI = 9261 - 8000 = Rs. 1261.",
      videoUrl: "https://www.youtube.com/embed/z2HFclpQHWc"
    }
"""

# Replace the last object in the array with the two objects (the 3rd and the new 4th)
code = re.sub(
    r'\{\s*topic:\s*"Averages"[\s\S]*?\}\s*(?=\])', 
    new_question.strip(), 
    code
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Injected 4th Aptitude question (SI & CI) with video!")
