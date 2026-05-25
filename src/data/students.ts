import type { Student } from "@/types";

const names = [
  "Aarav Mehta",
  "Diya Shah",
  "Kabir Rao",
  "Ananya Iyer",
  "Vivaan Nair",
  "Meera Kapoor",
  "Ishaan Patel",
  "Riya Sen",
  "Arjun Verma",
  "Sara Khan",
  "Neil Fernandes",
  "Kavya Reddy",
  "Aditya Joshi",
  "Nisha Menon",
  "Yash Gupta",
  "Priya Das",
  "Rohan Bansal",
  "Tara Sinha",
  "Dev Malhotra",
  "Aisha Qureshi"
];

const departmentMap = [
  ["Computer Science", "CSE"],
  ["Artificial Intelligence & Data Science", "AIDS"],
  ["Electronics", "ECE"],
  ["Mechanical", "MECH"],
  ["Information Technology", "IT"],
  ["Business Administration", "BBA"]
] as const;

const skillSets = [
  ["React", "Next.js", "UI/UX", "GitHub"],
  ["Python", "Machine Learning", "Data Analysis", "SQL"],
  ["Node.js", "FastAPI", "Cloud Deployment", "GitHub"],
  ["Cybersecurity", "Blockchain", "SQL", "Public Speaking"],
  ["Product Design", "UI/UX", "Public Speaking", "Data Analysis"],
  ["React", "Node.js", "Python", "Cloud Deployment"],
  ["Machine Learning", "Python", "FastAPI", "SQL"],
  ["Next.js", "Product Design", "UI/UX", "GitHub"],
  ["Blockchain", "Node.js", "Cybersecurity", "Cloud Deployment"],
  ["Data Analysis", "SQL", "Public Speaking", "Product Design"]
];

const interests = [
  ["AI", "Education", "Campus Life"],
  ["FinTech", "Analytics", "SaaS"],
  ["Healthcare", "ML Ops", "Social Impact"],
  ["Cybersecurity", "Blockchain", "Trust"],
  ["Sustainability", "Mobility", "IoT"],
  ["Startup Strategy", "Design", "Pitching"]
];

export const students: Student[] = names.map((name, index) => {
  const [department, departmentCode] = departmentMap[index % departmentMap.length];
  const attendance = 62 + ((index * 7) % 35);
  return {
    id: `student-${index + 1}`,
    userId: `user-student-${index + 1}`,
    name,
    email: `student${index + 1}@campusos.ai`,
    rollNumber: `${departmentCode}22${String(index + 1).padStart(3, "0")}`,
    department,
    departmentCode,
    year: (index % 4) + 1,
    cgpa: Number((6.8 + (index % 9) * 0.28).toFixed(2)),
    attendancePercentage: attendance,
    assignmentScore: 58 + ((index * 9) % 38),
    internalMarks: 54 + ((index * 11) % 42),
    engagementScore: 45 + ((index * 13) % 50),
    resumeCompleteness: 50 + ((index * 10) % 45),
    mockInterviewScore: 48 + ((index * 12) % 47),
    skills: skillSets[index % skillSets.length],
    interests: interests[index % interests.length],
    availability: index % 5 === 0 ? "Low" : index % 3 === 0 ? "Medium" : "High",
    projects: 1 + (index % 5)
  };
});
