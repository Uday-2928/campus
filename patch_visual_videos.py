import re

path = 'src/views/student/TrainingHubView.jsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# I will replace the button with a full visually present video thumbnail.
# Find the button section and replace it, and add the video thumbnail below the explanation.

aptitude_buttons_old = r'<button[\s\S]*?onClick=\{\(\) => \{[\s\S]*?const url = sampleAptitudeQuestions\[currentAptitudeQuestionIdx\]\.videoUrl\.replace\(\'embed/\', \'watch\?v=\'\);[\s\S]*?window\.open\(url, \'_blank\'\);[\s\S]*?\}\}[\s\S]*?className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1\.5"[\s\S]*?>[\s\S]*?<Video className="w-3\.5 h-3\.5" />[\s\S]*?<span>Watch Video Lesson</span>[\s\S]*?</button>'

# We remove the small button
code = re.sub(aptitude_buttons_old, '', code)

# Now inject the thumbnail block at the end of the aptitude tab
# Right after:
#          {showAiExplanation && (
#            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-800 leading-relaxed font-medium">
#              <strong className="text-blue-700 font-bold">AI Explanation: </strong>
#              {sampleAptitudeQuestions[currentAptitudeQuestionIdx].explanation}
#            </div>
#          )}

explanation_block_regex = r'\{\s*showAiExplanation && \([\s\S]*?<strong className="text-blue-700 font-bold">AI Explanation: </strong>[\s\S]*?\{sampleAptitudeQuestions\[currentAptitudeQuestionIdx\]\.explanation\}[\s\S]*?</div>\s*\)\s*\}'

video_thumbnail_jsx = """
          {showAiExplanation && (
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
                 const url = sampleAptitudeQuestions[currentAptitudeQuestionIdx].videoUrl.replace('embed/', 'watch?v=');
                 window.open(url, '_blank');
               }}
             >
               <img 
                 src={`https://img.youtube.com/vi/${sampleAptitudeQuestions[currentAptitudeQuestionIdx].videoUrl.split('/').pop()}/hqdefault.jpg`} 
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
"""

code = re.sub(explanation_block_regex, video_thumbnail_jsx.strip(), code)

# Let's also make the Technical tab videos prominent visual thumbnails instead of just buttons
technical_button_regex = r'<button[\s\S]*?onClick=\{\(\) => \{[\s\S]*?const url = mod\.video\.replace\(\'embed/\', \'watch\?v=\'\);[\s\S]*?window\.open\(url, \'_blank\'\);[\s\S]*?\}\}[\s\S]*?className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1\.5 transition-colors"[\s\S]*?>[\s\S]*?<Video className="w-3\.5 h-3\.5" />[\s\S]*?<span>Watch Lecture on YouTube</span>[\s\S]*?</button>'

technical_thumbnail_jsx = """
                  <div 
                    onClick={() => {
                      const url = mod.video.replace('embed/', 'watch?v=');
                      window.open(url, '_blank');
                    }}
                    className="w-full h-24 rounded-xl mt-3 bg-slate-900 relative overflow-hidden cursor-pointer group border border-slate-200"
                  >
                    <img 
                      src={`https://img.youtube.com/vi/${mod.video.split('/').pop()}/hqdefault.jpg`}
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
"""
code = re.sub(technical_button_regex, technical_thumbnail_jsx.strip(), code)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print("Added visual video thumbnails!")
