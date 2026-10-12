import re

path = 'src/views/student/TrainingHubView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Imports
code = code.replace("Flame, Play,", "Flame, Play, Video,")

# 2. State
state_inject = """  const [showAiExplanation, setShowAiExplanation] = useState(false);"""
code = code.replace(state_inject, state_inject)

# 3. Aptitude Questions Array
old_aptitude = r'  const sampleAptitudeQuestions = \[[\s\S]*?\];'
new_aptitude = """  const sampleAptitudeQuestions = [
    {
      topic: "Introduction to Aptitude & Reasoning",
      question: "If the sum of two numbers is 36 and their difference is 12, what is the product of the two numbers?",
      options: ["324", "288", "256", "300"],
      correct: 1,
      explanation: "Let the numbers be x and y. x + y = 36, x - y = 12. Adding gives 2x = 48 => x = 24. Therefore, y = 12. Product = 24 * 12 = 288.",
      videoUrl: "AFh1-fqdaf4"
    },
    {
      topic: "Time & Work",
      question: "A can do a piece of work in 10 days and B can do it in 15 days. How long will they take if both work together?",
      options: ["6 days", "5 days", "8 days", "12 days"],
      correct: 0,
      explanation: "Work done by A in 1 day = 1/10. Work done by B in 1 day = 1/15. Together in 1 day = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6. So they take 6 days.",
      videoUrl: "o7pY9hCqDZk"
    },
    {
      topic: "Averages",
      question: "The average of 5 consecutive odd numbers is 27. What is the highest number among them?",
      options: ["31", "29", "33", "27"],
      correct: 0,
      explanation: "Let the middle number be x. The numbers are x-4, x-2, x, x+2, x+4. Their average is x = 27. The highest number is x+4 = 31.",
      videoUrl: "Qx73gH1kdfw"
    },
    {
      topic: "Simple & Compound Interest",
      question: "The simple interest on a sum of money is Rs. 1200 for 3 years at 5% per annum. What will be the compound interest on that same sum at the same rate and for the same period?",
      options: ["Rs. 1261", "Rs. 1250", "Rs. 1260", "Rs. 1300"],
      correct: 0,
      explanation: "SI for 3 years = 1200, so SI for 1 year = 400. Principal = 8000. Amount under CI = 8000(1.05)^3 = 9261. CI = 9261 - 8000 = Rs. 1261.",
      videoUrl: "z2HFclpQHWc"
    }
  ];"""
code = re.sub(old_aptitude, new_aptitude, code)

# 4. Aptitude Visual UI (after explanation div)
aptitude_explanation_regex = r'\{\s*showAiExplanation && \([\s\S]*?\{sampleAptitudeQuestions\[currentAptitudeQuestionIdx\]\.explanation\}[\s\S]*?</div>\s*\)\s*\}'
visual_thumbnail_aptitude = """          {showAiExplanation && (
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-800 leading-relaxed font-medium">
              <strong className="text-blue-700 font-bold">AI Explanation: </strong>
              {sampleAptitudeQuestions[currentAptitudeQuestionIdx].explanation}
            </div>
          )}

          {/* Visual Video Thumbnail that opens externally */}
          <div className="mt-4 border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
             <div className="px-4 py-3 border-b border-slate-200 flex items-center gap-2 bg-white">
                <Video className="w-4 h-4 text-red-500" />
                <span className="text-xs font-bold text-slate-800">Related Topic Video</span>
             </div>
             <div 
               className="relative w-full aspect-[21/9] sm:aspect-[16/5] bg-slate-900 cursor-pointer group overflow-hidden"
               onClick={() => {
                 const vId = sampleAptitudeQuestions[currentAptitudeQuestionIdx].videoUrl;
                 window.open('https://www.youtube.com/watch?v=' + vId, '_blank');
               }}
             >
               <img 
                 src={`https://img.youtube.com/vi/${sampleAptitudeQuestions[currentAptitudeQuestionIdx].videoUrl}/hqdefault.jpg`} 
                 alt="Topic Video Thumbnail"
                 className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
               />
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                   <Play className="w-5 h-5 text-white fill-white ml-1" />
                 </div>
                 <span className="mt-3 text-white text-xs font-bold drop-shadow-md">Watch on YouTube</span>
               </div>
             </div>
          </div>"""
code = re.sub(aptitude_explanation_regex, visual_thumbnail_aptitude.strip(), code)

# 5. Technical UI replacement
technical_block_regex = r'<div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">[\s\S]*?</div>\s*</div>\s*\)\s*\}\s*</div>\s*\);\s*\}'
technical_visual_jsx = """<div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {[
              { topic: "C Language Mastery", desc: "Complete C Language in 30 minutes | A to Z in C", progress: "88%", video: "DOHD-8smkTs" },
              { topic: "JavaScript for Beginners", desc: "Core JavaScript concepts and web development fundamentals", progress: "45%", video: "9qEMbbNGAGI" },
              { topic: "Java Programming", desc: "Object-oriented programming, classes, and Java basics (Zero to Hero)", progress: "12%", video: "SG6VYXLGUBk" },
              { topic: "Python Full Course", desc: "Comprehensive Python 9-hour course from zero to hero", progress: "65%", video: "fHKPQEVCX-s" },
              { topic: "Data Structures & Algorithms", desc: "Complete DSA series implemented in Python", progress: "30%", video: "cKeKp17afZw" }
            ].map((mod, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-xs mb-1">{mod.topic}</div>
                  <p className="text-[11px] text-slate-500 mb-3">{mod.desc}</p>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-blue-600 mb-3">
                    <span>Completion</span>
                    <span>{mod.progress}</span>
                  </div>
                  
                  <div 
                    onClick={() => {
                      window.open('https://www.youtube.com/watch?v=' + mod.video, '_blank');
                    }}
                    className="w-full h-24 rounded-xl mt-3 bg-slate-900 relative overflow-hidden cursor-pointer group border border-slate-200"
                  >
                    <img 
                      src={`https://img.youtube.com/vi/${mod.video}/hqdefault.jpg`}
                      alt="Thumbnail"
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                        <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                      </div>
                      <span className="mt-1 text-white text-[10px] font-bold drop-shadow-md">Watch on YouTube</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}"""

code = re.sub(technical_block_regex, technical_visual_jsx, code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Restored and injected full functionality!")
