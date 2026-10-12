import re

path = 'src/views/student/TrainingHubView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

new_aptitude = """  const sampleAptitudeQuestions = [
    {
      topic: "Introduction to Aptitude & Reasoning",
      question: "If the sum of two numbers is 36 and their difference is 12, what is the product of the two numbers?",
      options: ["324", "288", "256", "300"],
      correct: 1,
      explanation: "Let the numbers be x and y. x + y = 36, x - y = 12. Adding gives 2x = 48 => x = 24. Therefore, y = 12. Product = 24 * 12 = 288.",
      videoUrl: "https://www.youtube.com/embed/AFh1-fqdaf4"
    },
    {
      topic: "Time & Work",
      question: "A can do a piece of work in 10 days and B can do it in 15 days. How long will they take if both work together?",
      options: ["6 days", "5 days", "8 days", "12 days"],
      correct: 0,
      explanation: "Work done by A in 1 day = 1/10. Work done by B in 1 day = 1/15. Together in 1 day = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6. So they take 6 days.",
      videoUrl: "https://www.youtube.com/embed/o7pY9hCqDZk"
    },
    {
      topic: "Averages",
      question: "The average of 5 consecutive odd numbers is 27. What is the highest number among them?",
      options: ["31", "29", "33", "27"],
      correct: 0,
      explanation: "Let the middle number be x. The numbers are x-4, x-2, x, x+2, x+4. Their average is x = 27. The highest number is x+4 = 31.",
      videoUrl: "https://www.youtube.com/embed/Qx73gH1kdfw"
    }
  ];"""

# Find the old array and replace
regex = r'  const sampleAptitudeQuestions = \[\s*\{[\s\S]*?\}\s*\];'
code = re.sub(regex, new_aptitude, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Injected user's 3 Aptitude videos and mapped them to relevant questions!")
