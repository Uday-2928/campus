import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Calculator, BrainCircuit, Cpu, Code2, 
  CheckCircle2, Clock, Sparkles, Flame, Play, Video, 
  RotateCcw, Award, ArrowRight, Zap, Target 
} from 'lucide-react';
import { trainingStats, codingProblems, studentProfile } from '../../data/mockData';

export function TrainingHubView({ initialTab = 'dashboard', onStartMockInterview }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [selectedCodingProblem, setSelectedCodingProblem] = useState(codingProblems[0]);
  const [codeEditorValue, setCodeEditorValue] = useState(codingProblems[0].starterCode);
  const [codeRunOutput, setCodeRunOutput] = useState(null);
  const [isCodeRunning, setIsCodeRunning] = useState(false);

  const [currentAptitudeQuestionIdx, setCurrentAptitudeQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showAiExplanation, setShowAiExplanation] = useState(false);

  const sampleAptitudeQuestions = [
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
  ];

  const handleSelectProblem = (prob) => {
    setSelectedCodingProblem(prob);
    setCodeEditorValue(prob.starterCode);
    setCodeRunOutput(null);
  };

  const handleRunCode = () => {
    setIsCodeRunning(true);
    setTimeout(() => {
      setIsCodeRunning(false);
      setCodeRunOutput({
        passed: true,
        runtime: "42 ms",
        memory: "16.4 MB",
        testsPassed: "3/3 Test Cases Passed",
        output: "Test Case 1: [0, 1] == [0, 1] ✓\nTest Case 2: [1, 2] == [1, 2] ✓\nTest Case 3: [0, 2] == [0, 2] ✓"
      });
    }, 800);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4 text-emerald-700" />
            <span>Campus Placement Skill Engine</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">Training & Placement Preparation</h1>
          <p className="text-xs text-slate-600 mt-1">
            Build the skills you need to win the opportunities you want.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex p-1 rounded-xl bg-slate-100 border border-slate-200">
          {['dashboard', 'aptitude', 'coding', 'technical'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                activeTab === t
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t === 'dashboard' ? 'Dashboard' : t === 'aptitude' ? 'Aptitude & Quant' : t === 'coding' ? 'Coding Practice' : 'Technical'}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-xs">
              <span className="text-[11px] font-semibold text-slate-500">Training Progress</span>
              <div className="text-2xl font-bold text-emerald-800 mt-1">{trainingStats.overallProgress}%</div>
              <span className="text-[10px] text-slate-400 font-medium">Curriculum Complete</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-xs">
              <span className="text-[11px] font-semibold text-slate-500">Questions Solved</span>
              <div className="text-2xl font-bold text-slate-950 mt-1">{trainingStats.questionsSolved}</div>
              <span className="text-[10px] text-emerald-700 font-semibold">+24 this week</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-xs">
              <span className="text-[11px] font-semibold text-slate-500">Test Accuracy</span>
              <div className="text-2xl font-bold text-emerald-800 mt-1">{trainingStats.accuracy}%</div>
              <span className="text-[10px] text-slate-400 font-medium">Above campus avg</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-xs">
              <span className="text-[11px] font-semibold text-slate-500">Study Streak</span>
              <div className="text-2xl font-bold text-amber-600 mt-1 flex items-center justify-center gap-1">
                <Flame className="w-5 h-5 fill-amber-500" />
                <span>{trainingStats.studyStreak} Days</span>
              </div>
              <span className="text-[10px] text-amber-700 font-semibold">Keep it going!</span>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 text-center col-span-2 md:col-span-1 shadow-xs">
              <span className="text-[11px] font-semibold text-rose-800">Weakest Area</span>
              <div className="text-xs font-bold text-slate-900 mt-1 line-clamp-2">Percentages & Quant</div>
              <span className="text-[10px] text-rose-700 font-semibold">Requires practice</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trainingStats.categories.map((cat) => (
              <div key={cat.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-950 text-sm mb-1">{cat.name}</h4>
                  <p className="text-xs text-slate-500 mb-2">Solved {cat.solved} / {cat.total} questions • Accuracy {cat.accuracy}%</p>
                  <div className="w-48 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-emerald-700 rounded-full" style={{ width: `${(cat.solved / cat.total) * 100}%` }} />
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab(cat.id === 'coding' ? 'coding' : 'aptitude')}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 transition-colors"
                >
                  Practice
                </button>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-950">AI Spoken & Technical Mock Interviews</h3>
              <p className="text-xs text-slate-600 mt-1">
                Simulate full company rounds (Technical + HR) with immediate speech and confidence feedback.
              </p>
            </div>
            <button
              onClick={onStartMockInterview}
              className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs transition-colors shrink-0"
            >
              Start AI Mock Interview
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: APTITUDE */}
      {activeTab === 'aptitude' && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Topic: {sampleAptitudeQuestions[currentAptitudeQuestionIdx].topic}
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              Question {currentAptitudeQuestionIdx + 1} of {sampleAptitudeQuestions.length}
            </span>
          </div>

          <h3 className="text-base font-bold text-slate-900 leading-relaxed">
            {sampleAptitudeQuestions[currentAptitudeQuestionIdx].question}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {sampleAptitudeQuestions[currentAptitudeQuestionIdx].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setSelectedOption(i)}
                className={`p-3.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                  selectedOption === i
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span className="font-extrabold mr-2">{String.fromCharCode(65 + i)}.</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setShowAiExplanation(!showAiExplanation)}
              className="text-xs text-emerald-800 hover:text-emerald-900 font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showAiExplanation ? "Hide Explanation" : "Get AI Step-by-Step Hint"}</span>
            </button>

            <button
              onClick={() => {
                setSelectedOption(null);
                setShowAiExplanation(false);
                setCurrentAptitudeQuestionIdx((currentAptitudeQuestionIdx + 1) % sampleAptitudeQuestions.length);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              Next Question
            </button>
          </div>

          {showAiExplanation && (
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-slate-800 leading-relaxed font-medium">
              <strong className="text-emerald-800 font-bold">AI Explanation: </strong>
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
          </div>
        </div>
      )}

      {/* TAB 3: CODING PRACTICE */}
      {activeTab === 'coding' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-4 space-y-2 shadow-xs">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2 mb-2">
              Curated Placement Problems
            </h3>
            {codingProblems.map((prob) => (
              <div
                key={prob.id}
                onClick={() => handleSelectProblem(prob)}
                className={`p-3 rounded-2xl cursor-pointer border transition-all ${
                  selectedCodingProblem.id === prob.id
                    ? 'bg-blue-50 border-blue-400'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-xs text-slate-900 truncate max-w-[170px]">{prob.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    prob.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700' :
                    prob.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                  }`}>
                    {prob.difficulty}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>{prob.category}</span>
                  <span className="text-blue-600 font-bold">{prob.solved ? "✓ Solved" : "Unsolved"}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-5 flex flex-col space-y-4 shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-base font-black text-slate-900">{selectedCodingProblem.title}</h3>
                <span className="text-xs text-slate-500 font-medium">Acceptance: {selectedCodingProblem.acceptance}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                {selectedCodingProblem.description}
              </p>
            </div>

            <div className="flex-1 font-mono text-xs">
              <div className="flex items-center justify-between bg-slate-900 px-4 py-2 rounded-t-xl text-slate-400">
                <span>Python 3.12 Console</span>
                <button
                  onClick={() => setCodeEditorValue(selectedCodingProblem.starterCode)}
                  className="hover:text-white text-[11px] flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
              <textarea
                rows={9}
                value={codeEditorValue}
                onChange={(e) => setCodeEditorValue(e.target.value)}
                className="w-full p-4 rounded-b-xl bg-[#090d16] border-x border-b border-slate-800 text-cyan-300 font-mono text-xs focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500 font-medium">Standard test suite: 3 test cases</span>
              <button
                onClick={handleRunCode}
                disabled={isCodeRunning}
                className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs flex items-center gap-2 shadow-xs transition-colors"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>{isCodeRunning ? "Executing..." : "Run Test Cases"}</span>
              </button>
            </div>

            {codeRunOutput && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-emerald-300 text-xs font-mono space-y-1">
                <div className="flex items-center justify-between text-emerald-700 font-bold mb-1">
                  <span>{codeRunOutput.testsPassed}</span>
                  <span>Runtime: {codeRunOutput.runtime}</span>
                </div>
                <pre className="text-slate-700 text-[11px] whitespace-pre-wrap">{codeRunOutput.output}</pre>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: TECHNICAL */}
      {activeTab === 'technical' && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Personalized Core Engineering Modules for ECE & AI
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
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
}
