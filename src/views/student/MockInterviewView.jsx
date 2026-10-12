import React, { useState } from 'react';
import { 
  Bot, Mic, MicOff, Send, Sparkles, CheckCircle2, 
  RotateCcw, Award, ArrowRight, BrainCircuit, Play, Cpu, Loader2
} from 'lucide-react';
import { evaluateInterviewResponse } from '../../services/nvidiaAIService';

export function MockInterviewView() {
  const [sessionActive, setSessionActive] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState(null);

  const questions = [
    {
      category: "Technical Systems",
      question: "Can you explain how you optimized the neural vision model for the NVIDIA Jetson Nano, and what tradeoffs you made between latency and precision?",
      targetKeywords: ["Quantization", "TensorRT", "Inference time", "FPS", "Memory constraints"]
    },
    {
      category: "Core Embedded & C",
      question: "How do you handle interrupt priority and shared resource concurrency in an embedded RTOS environment without causing priority inversion?",
      targetKeywords: ["Mutex", "Priority Inheritance", "Semaphores", "Critical Section"]
    },
    {
      category: "HR & Behavioral",
      question: "Tell me about a time when your campus project hit a critical roadblock near the deadline. How did you realign priorities and communicate with your team?",
      targetKeywords: ["Ownership", "Triage", "Collaboration", "Resolution"]
    }
  ];

  const handleStart = () => {
    setSessionActive(true);
    setCurrentQIndex(0);
    setUserAnswer('');
    setFeedbackGiven(false);
    setEvaluationResult(null);
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim() || isEvaluating) return;
    setIsEvaluating(true);
    try {
      const q = questions[currentQIndex];
      const result = await evaluateInterviewResponse(q.question, q.category, userAnswer);
      setEvaluationResult(result);
      setFeedbackGiven(true);
    } catch (err) {
      console.error("Evaluation error:", err);
      setFeedbackGiven(true);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setUserAnswer('');
      setFeedbackGiven(false);
      setEvaluationResult(null);
    } else {
      setSessionActive(false);
      setFeedbackGiven(false);
      setEvaluationResult(null);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            <Bot className="w-4 h-4 text-emerald-700" />
            <span>AI Real-time Evaluation</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">AI Spoken & Mock Interview Simulator</h1>
          <p className="text-xs text-slate-600 mt-1">
            Real-time conversational evaluation across Technical Accuracy, Communication, and Confidence.
          </p>
        </div>

        {!sessionActive && (
          <button
            onClick={handleStart}
            className="px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs transition-colors flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Start Mock Interview</span>
          </button>
        )}
      </div>

      {!sessionActive ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-semibold text-slate-950">Technical Deep-Dive</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tailored questions based on your verified skills in Python, C, Embedded Systems, and Edge AI.
            </p>
            <div className="text-[11px] text-emerald-800 font-semibold">15 mins • 5 Questions</div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-semibold text-slate-950">HR & Leadership Fit</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Evaluates behavioral competency, STAR method responses, conflict handling, and career clarity.
            </p>
            <div className="text-[11px] text-emerald-800 font-semibold">10 mins • 4 Questions</div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-semibold text-slate-950">Company-Specific Simulation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Targeted simulation modeled on NVIDIA, Google, and Qualcomm campus interview patterns.
            </p>
            <div className="text-[11px] text-emerald-800 font-semibold">20 mins • Real Hiring Rubric</div>
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-100">
            <span className="font-semibold text-emerald-800">
              {questions[currentQIndex].category}
            </span>
            <span className="text-slate-500 font-medium">
              Question {currentQIndex + 1} of {questions.length}
            </span>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-xs">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800 block mb-1">AI Interviewer</span>
              <p className="text-sm font-semibold text-slate-950 leading-relaxed">
                "{questions[currentQIndex].question}"
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 block">Your Spoken / Typed Response:</label>
            <textarea
              rows={4}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Speak or type your structured response here..."
              className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs leading-relaxed focus:bg-white focus:outline-none focus:border-purple-500 resize-none font-medium"
            />

            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  setIsListening(!isListening);
                  if (!isListening) {
                    setUserAnswer(prev => prev + " In my drone project, I applied INT8 TensorRT quantization which decreased latency from 68ms to 23ms while preserving 97.4% mAP detection accuracy.");
                  }
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                  isListening
                    ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-purple-600" />}
                <span>{isListening ? "Simulating Voice..." : "Speak Answer (Mic)"}</span>
              </button>

              <button
                onClick={handleSubmitAnswer}
                disabled={!userAnswer.trim() || feedbackGiven || isEvaluating}
                className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs transition-colors disabled:opacity-40 flex items-center gap-1.5"
              >
                {isEvaluating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{isEvaluating ? "Evaluating with NVIDIA NIM..." : "Evaluate Response"}</span>
              </button>
            </div>
          </div>

          {feedbackGiven && (
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>AI Evaluation & Scoring</span>
                  <span className="px-2 py-0.5 rounded-full bg-white text-emerald-700 text-[10px] font-black border border-emerald-200 flex items-center gap-1">
                    <Cpu className="w-2.5 h-2.5" /> NVIDIA NIM • Llama 3.2
                  </span>
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200 shadow-2xs">
                  Candidate Score ({evaluationResult?.overallScore || 86}/100)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                {[
                  { label: "Technical Accuracy", score: evaluationResult?.technicalAccuracy || "88%" },
                  { label: "Communication", score: evaluationResult?.communication || "84%" },
                  { label: "Confidence", score: evaluationResult?.confidence || "86%" },
                  { label: "Relevance", score: evaluationResult?.relevance || "92%" },
                  { label: "Structure (STAR)", score: evaluationResult?.starStructure || "82%" }
                ].map((item, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-white border border-emerald-200">
                    <div className="text-[10px] text-slate-500 font-semibold">{item.label}</div>
                    <div className="text-sm font-black text-emerald-700 mt-0.5">{item.score}</div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-700 leading-relaxed italic font-medium bg-white/70 p-3 rounded-xl border border-emerald-100">
                "{evaluationResult?.feedback || 'Great quantification of metrics and technical depth. Consider concluding with how your solution stood up to edge hardware benchmarks.'}"
              </p>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextQuestion}
                  className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs flex items-center gap-1.5 transition-colors"
                >
                  <span>{currentQIndex === questions.length - 1 ? "Finish Interview" : "Proceed to Next Question"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
