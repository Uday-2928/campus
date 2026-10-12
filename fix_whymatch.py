import re

path = 'src/data/mockData.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

content = re.sub(
    r'whyMatch:\s*"Your ECE background strongly aligns with ISRO\'s requirement\. Your CGPA \(8\.84\) easily clears the 6\.84 cutoff, and your electronics knowledge makes you a highly viable candidate\."',
    'whyMatch: { score: 94, aiSummary: "Your ECE background strongly aligns with ISRO\'s requirement. Your CGPA (8.84) easily clears the 6.84 cutoff, and your electronics knowledge makes you a highly viable candidate.", points: ["High CGPA", "ECE major match"] }',
    content
)

content = re.sub(
    r'whyMatch:\s*"UPSC ESE is the premier exam for engineers\. With your ECE major and strong academic record, you have a solid foundation for the E&T paper\. A disciplined 6-month prep can secure a top rank\."',
    'whyMatch: { score: 88, aiSummary: "UPSC ESE is the premier exam for engineers. With your ECE major and strong academic record, you have a solid foundation for the E&T paper. A disciplined 6-month prep can secure a top rank.", points: ["Strong foundation", "High potential"] }',
    content
)

content = re.sub(
    r'whyMatch:\s*"DRDO requires a strong GATE score\. Since you are in your pre-final/final year, focusing on GATE ECE will directly open this prestigious defense R&D career path\."',
    'whyMatch: { score: 91, aiSummary: "DRDO requires a strong GATE score. Since you are in your pre-final/final year, focusing on GATE ECE will directly open this prestigious defense R&D career path.", points: ["GATE Prep aligns", "Defense focus"] }',
    content
)

content = re.sub(
    r'whyMatch:\s*"As a local student in an NIT, state government engineering roles offer stability and high impact in your home state\. The syllabus overlaps heavily with GATE and standard aptitude tests\."',
    'whyMatch: { score: 85, aiSummary: "As a local student in an NIT, state government engineering roles offer stability and high impact in your home state. The syllabus overlaps heavily with GATE and standard aptitude tests.", points: ["Local status", "Syllabus overlap"] }',
    content
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated whyMatch structures")
