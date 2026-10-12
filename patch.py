import re

path = 'src/data/mockData.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

govt_opps = """  {
    id: "opp_32",
    title: "ISRO Scientist/Engineer 'SC' (Electronics)",
    organization: "ISRO (Govt. of India)",
    logoText: "ISRO",
    logoColor: "from-orange-500 to-red-700",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 94,
    deadline: "2026-11-05",
    deadlineLabel: "Central Govt",
    location: "All India",
    mode: "On-Site",
    stipend: "Level 10 ( 56,100 - 1,77,500)",
    eligibility: "B.E/B.Tech in ECE with min 65% or CGPA 6.84/10",
    skills: ["Signals & Systems", "Digital Electronics", "Control Systems", "Communication Systems"],
    tags: ["🛰️ PSU", "🎯 High Match", "📘 Study Resources"],
    description: "The Indian Space Research Organisation is recruiting Scientist/Engineers in Electronics & Communication for various space technology centers across India.",
    responsibilities: [
      "Design, develop and test RF communication modules for satellites.",
      "Work on payload data processing architectures and embedded systems.",
      "Contribute to launch vehicle navigation and control systems."
    ],
    whyMatch: "Your ECE background strongly aligns with ISRO's requirement. Your CGPA (8.84) easily clears the 6.84 cutoff, and your electronics knowledge makes you a highly viable candidate.",
    resources: [
      { title: "ISRO ECE Previous Year Papers (2018-2025)", type: "PDF", url: "#" },
      { title: "Analog & Digital Communication Crash Course", type: "Video Playlist", url: "#" },
      { title: "Control Systems Standard Notes", type: "Study Material", url: "#" }
    ]
  },
  {
    id: "opp_33",
    title: "UPSC Engineering Services Exam (ESE)",
    organization: "UPSC (Govt. of India)",
    logoText: "UPSC",
    logoColor: "from-blue-600 to-indigo-800",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 88,
    deadline: "2026-10-30",
    deadlineLabel: "Central Govt",
    location: "Pan India",
    mode: "On-Site",
    stipend: "Group A Services (Level 10)",
    eligibility: "B.E/B.Tech in Electronics & Telecommunication",
    skills: ["Network Theory", "Microprocessors", "Electronic Devices", "Electromagnetics"],
    tags: ["🏛️ Central Govt", "👑 Group A", "📘 Study Resources"],
    description: "The Union Public Service Commission conducts ESE to recruit engineers to Group A services under the Government of India, including Indian Railway Service of Signal Engineers and Indian Telecommunication Service.",
    responsibilities: [
      "Serve as an executive engineer in central engineering departments.",
      "Lead telecom and signaling projects for public infrastructure.",
      "Manage technical policies and teams."
    ],
    whyMatch: "UPSC ESE is the premier exam for engineers. With your ECE major and strong academic record, you have a solid foundation for the E&T paper. A disciplined 6-month prep can secure a top rank.",
    resources: [
      { title: "UPSC ESE Syllabus & Exam Pattern", type: "Guide", url: "#" },
      { title: "Standard Textbooks for E&T", type: "Booklist", url: "#" },
      { title: "MadeEasy Mock Test Series", type: "Test Prep", url: "#" }
    ]
  },
  {
    id: "opp_34",
    title: "DRDO RAC Scientist B",
    organization: "DRDO",
    logoText: "DRDO",
    logoColor: "from-blue-700 to-cyan-600",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 91,
    deadline: "2026-11-15",
    deadlineLabel: "Defence Govt",
    location: "DRDO Labs (India)",
    mode: "On-Site",
    stipend: "Level 10 ( 56,100 - 1,77,500)",
    eligibility: "Valid GATE Score in ECE + First Class Degree",
    skills: ["Radar Systems", "Microwave Engineering", "VLSI", "GATE ECE"],
    tags: ["🚀 Defence", "📘 Study Resources"],
    description: "Defence Research & Development Organisation (DRDO) Recruitment & Assessment Centre (RAC) is seeking Scientist B officers for indigenous defense R&D projects.",
    responsibilities: [
      "Research and development in strategic defense technologies.",
      "Design of microwave, radar, and electronic warfare systems.",
      "Collaborate with Armed Forces for field trials."
    ],
    whyMatch: "DRDO requires a strong GATE score. Since you are in your pre-final/final year, focusing on GATE ECE will directly open this prestigious defense R&D career path.",
    resources: [
      { title: "GATE ECE 2027 Comprehensive Strategy", type: "Guide", url: "#" },
      { title: "DRDO Interview Guidance Program", type: "Video", url: "#" },
      { title: "Microwave Engineering Notes", type: "PDF", url: "#" }
    ]
  },
  {
    id: "opp_35",
    title: "TSPSC Group-1 / Assistant Executive Engineer",
    organization: "Telangana State Govt",
    logoText: "TSPSC",
    logoColor: "from-teal-600 to-emerald-700",
    type: "Govt. Jobs",
    category: "Govt. Jobs",
    match: 85,
    deadline: "2026-11-20",
    deadlineLabel: "State Govt",
    location: "Telangana",
    mode: "On-Site",
    stipend: "State Pay Scale",
    eligibility: "B.E/B.Tech (ECE/EEE) + Domicile / Local Status",
    skills: ["General Studies", "Telangana History", "Core Engineering", "Aptitude"],
    tags: ["🏢 State Govt", "📘 Study Resources"],
    description: "Telangana State Public Service Commission is recruiting Assistant Executive Engineers across various state departments, including rural water supply and R&B.",
    responsibilities: [
      "Execute state-level engineering projects.",
      "Manage public works and infrastructure.",
      "Ensure quality and regulatory compliance."
    ],
    whyMatch: "As a local student in an NIT, state government engineering roles offer stability and high impact in your home state. The syllabus overlaps heavily with GATE and standard aptitude tests.",
    resources: [
      { title: "TSPSC AEE ECE Syllabus & Pattern", type: "Guide", url: "#" },
      { title: "Telangana History & Movement Notes", type: "PDF", url: "#" },
      { title: "General Studies Test Series", type: "Test Prep", url: "#" }
    ]
  }
"""

match = re.search(r'export const initialApplications', content)
if match:
    idx = match.start()
    # Find the closing bracket of the opportunitiesData array
    arr_end = content.rfind('];', 0, idx)
    if arr_end != -1:
        new_content = content[:arr_end] + ",\n" + govt_opps + content[arr_end:]
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print("Success")
    else:
        print("Could not find array end.")
else:
    print("Could not find initialApplications.")
