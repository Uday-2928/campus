import re

path = 'src/views/student/TrainingHubView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Fix the Aptitude button
aptitude_btn_old = """              <button
                onClick={() => setShowAptitudeVideo(!showAptitudeVideo)}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" />
                <span>{showAptitudeVideo ? "Hide Video Lesson" : "Watch Video Lesson"}</span>
              </button>"""
aptitude_btn_new = """              <button
                onClick={() => {
                  const url = sampleAptitudeQuestions[currentAptitudeQuestionIdx].videoUrl.replace('embed/', 'watch?v=');
                  window.open(url, '_blank');
                }}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Watch Video Lesson</span>
              </button>"""
code = code.replace(aptitude_btn_old, aptitude_btn_new)

# 2. Remove the Aptitude inline iframe
aptitude_iframe_regex = r'\{\s*showAptitudeVideo && sampleAptitudeQuestions\[currentAptitudeQuestionIdx\]\.videoUrl && \([\s\S]*?</div>\s*</div>\s*\)\s*\}'
code = re.sub(aptitude_iframe_regex, '', code)


# 3. Fix the Technical button
technical_btn_old = """                  <button 
                    onClick={() => setActiveTechnicalVideo(activeTechnicalVideo === mod.video ? null : mod.video)}
                    className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>{activeTechnicalVideo === mod.video ? "Hide Lecture" : "Watch Lecture Video"}</span>
                  </button>"""
technical_btn_new = """                  <button 
                    onClick={() => {
                      const url = mod.video.replace('embed/', 'watch?v=');
                      window.open(url, '_blank');
                    }}
                    className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Watch Lecture on YouTube</span>
                  </button>"""
code = code.replace(technical_btn_old, technical_btn_new)

# 4. Remove the Technical inline iframe
technical_iframe_regex = r'\{\s*activeTechnicalVideo && \([\s\S]*?</div>\s*</div>\s*\)\s*\}'
code = re.sub(technical_iframe_regex, '', code)


with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Updated videos to open in new YouTube tabs instead of inline players!")
