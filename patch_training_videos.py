import re

path = 'src/views/student/TrainingHubView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Add `Video` to lucide-react imports
code = re.sub(
    r'import \{([\s\S]*?)Play,([\s\S]*?)\} from \'lucide-react\';',
    r"import {\1Play, Video,\2} from 'lucide-react';",
    code
)

# 2. Add state for video
state_injection = """  const [showAiExplanation, setShowAiExplanation] = useState(false);
  const [showAptitudeVideo, setShowAptitudeVideo] = useState(false);
  const [activeTechnicalVideo, setActiveTechnicalVideo] = useState(null);
"""
code = code.replace("  const [showAiExplanation, setShowAiExplanation] = useState(false);", state_injection)

# 3. Update sampleAptitudeQuestions
new_aptitude_questions = """  const sampleAptitudeQuestions = [
    {
      topic: "Time & Work",
      question: "Pipe A can fill a tank in 12 hours, while Pipe B can empty it in 18 hours. If both pipes are opened simultaneously when the tank is half full, in how many hours will the tank become completely full?",
      options: ["18 hours", "36 hours", "24 hours", "12 hours"],
      correct: 0,
      explanation: "Net rate = (1/12) - (1/18) = 1/36 per hour. Remaining volume to fill is 1/2 tank. Time = (1/2) / (1/36) = 18 hours.",
      videoUrl: "https://www.youtube.com/embed/P-qK7nEa2yQ"
    },
    {
      topic: "Percentages & Profit",
      question: "A merchant marks his goods 25% above cost price and allows a discount of 10% on the marked price. What is his net gain percentage?",
      options: ["12.5%", "15%", "10%", "17.5%"],
      correct: 0,
      explanation: "Let CP = 100. MP = 125. SP = 125 * 0.90 = 112.5. Gain = 12.5%.",
      videoUrl: "https://www.youtube.com/embed/3OaT-3dM4wI"
    }
  ];"""
code = re.sub(r'  const sampleAptitudeQuestions = \[.*?\];', new_aptitude_questions, code, flags=re.DOTALL)

# 4. Modify Aptitude next/hide logic to also reset video
code = code.replace(
    "setShowAiExplanation(false);",
    "setShowAiExplanation(false);\n                setShowAptitudeVideo(false);"
)

# 5. Inject the Watch Video button in Aptitude tab
aptitude_buttons_old = """          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setShowAiExplanation(!showAiExplanation)}
              className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showAiExplanation ? "Hide Explanation" : "Get AI Step-by-Step Hint"}</span>
            </button>"""

aptitude_buttons_new = """          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowAiExplanation(!showAiExplanation)}
                className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{showAiExplanation ? "Hide Explanation" : "Get AI Hint"}</span>
              </button>
              <button
                onClick={() => setShowAptitudeVideo(!showAptitudeVideo)}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" />
                <span>{showAptitudeVideo ? "Hide Video Lesson" : "Watch Video Lesson"}</span>
              </button>
            </div>"""
code = code.replace(aptitude_buttons_old, aptitude_buttons_new)

# 6. Inject the Aptitude Video Iframe below explanation
explanation_block_old = """          {showAiExplanation && (
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-800 leading-relaxed font-medium">
              <strong className="text-blue-700 font-bold">AI Explanation: </strong>
              {sampleAptitudeQuestions[currentAptitudeQuestionIdx].explanation}
            </div>
          )}"""

explanation_block_new = """          {showAiExplanation && (
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-800 leading-relaxed font-medium">
              <strong className="text-blue-700 font-bold">AI Explanation: </strong>
              {sampleAptitudeQuestions[currentAptitudeQuestionIdx].explanation}
            </div>
          )}
          
          {showAptitudeVideo && sampleAptitudeQuestions[currentAptitudeQuestionIdx].videoUrl && (
            <div className="pt-2">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src={sampleAptitudeQuestions[currentAptitudeQuestionIdx].videoUrl} 
                  title="Topic Video Lesson"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}"""
code = code.replace(explanation_block_old, explanation_block_new)

# 7. Update Technical tab to include videos
technical_old = """          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {[
              { topic: "Embedded C & RTOS", desc: "Interrupt handling, volatile keyword, pointer arithmetic", progress: "88%" },
              { topic: "TinyML & Microcontrollers", desc: "Quantization, sensor signal classification with ARM", progress: "65%" },
              { topic: "Digital Electronics & Verilog", desc: "Finite State Machines, setup/hold times, FPGA logic", progress: "74%" }
            ].map((mod, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-bold text-slate-900 text-xs mb-1">{mod.topic}</div>
                <p className="text-[11px] text-slate-500 mb-3">{mod.desc}</p>
                <div className="flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Completion</span>
                  <span>{mod.progress}</span>
                </div>
              </div>
            ))}
          </div>"""

technical_new = """          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {[
              { topic: "Embedded C & RTOS", desc: "Interrupt handling, volatile keyword, pointer arithmetic", progress: "88%", video: "https://www.youtube.com/embed/z-J-P-j4pA4" },
              { topic: "TinyML & Microcontrollers", desc: "Quantization, sensor signal classification with ARM", progress: "65%", video: "https://www.youtube.com/embed/B9K4s4Y1Nbs" },
              { topic: "Digital Electronics & Verilog", desc: "Finite State Machines, setup/hold times, FPGA logic", progress: "74%", video: "https://www.youtube.com/embed/qjE4u1e4oI4" }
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
                  <button 
                    onClick={() => setActiveTechnicalVideo(activeTechnicalVideo === mod.video ? null : mod.video)}
                    className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>{activeTechnicalVideo === mod.video ? "Hide Lecture" : "Watch Lecture Video"}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {activeTechnicalVideo && (
            <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 animate-fadeIn">
              <h4 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-wider flex items-center gap-2">
                <Play className="w-3.5 h-3.5 text-blue-600" />
                Video Player
              </h4>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-black">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src={activeTechnicalVideo}
                  title="Technical Video Lesson"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}"""
code = code.replace(technical_old, technical_new)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Injected video integration into TrainingHubView.jsx!")
