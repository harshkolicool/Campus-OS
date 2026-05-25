export type Role = "Student" | "Faculty" | "Admin" | "Mentor" | "Placement Officer";

export type RiskLevel = "Low" | "Medium" | "High";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  department?: string;
};

export type Department = {
  id: string;
  name: string;
  code: string;
  performance: number;
  attendance: number;
  innovation: number;
};

export type Student = {
  id: string;
  userId: string;
  name: string;
  email: string;
  rollNumber: string;
  department: string;
  departmentCode: string;
  year: number;
  cgpa: number;
  attendancePercentage: number;
  assignmentScore: number;
  internalMarks: number;
  engagementScore: number;
  resumeCompleteness: number;
  mockInterviewScore: number;
  skills: string[];
  interests: string[];
  availability: "Low" | "Medium" | "High";
  projects: number;
};

export type FacultyMember = {
  id: string;
  userId: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  subjects: string[];
  classes: string[];
};

export type Mentor = {
  id: string;
  userId: string;
  name: string;
  email: string;
  expertise: string[];
  availability: string;
  rating: number;
  portfolio: string;
};

export type PlacementDrive = {
  id: string;
  company: string;
  role: string;
  package: string;
  eligibilityCgpa: number;
  requiredSkills: string[];
  date: string;
  status: "Upcoming" | "Live" | "Closed";
  applicants: number;
  shortlisted: number;
};

export type AttendanceRecord = {
  id: string;
  studentId: string;
  subject: string;
  date: string;
  status: "Present" | "Absent" | "Late";
};

export type TimetableSlot = {
  id: string;
  day: string;
  time: string;
  subject: string;
  faculty: string;
  room: string;
  department: string;
};

export type HostelRoom = {
  id: string;
  hostelName: string;
  roomNumber: string;
  capacity: number;
  occupied: number;
  status: "Full" | "Available" | "Maintenance";
  issue?: string;
};

export type TransportRoute = {
  id: string;
  routeName: string;
  vehicleNumber: string;
  capacity: number;
  occupancy: number;
  efficiency: number;
  eta: string;
};

export type Club = {
  id: string;
  name: string;
  category: string;
  lead: string;
  description: string;
  members: number;
  engagement: number;
};

export type CampusEvent = {
  id: string;
  title: string;
  club: string;
  category: string;
  date: string;
  location: string;
  capacity: number;
  registeredCount: number;
  joined?: boolean;
};

export type StartupIdea = {
  id: string;
  title: string;
  description: string;
  category: string;
  ownerId: string;
  ownerName: string;
  upvotes: number;
  prototypeReady: boolean;
  mentorSupport: boolean;
  teamSize: number;
  skillDiversity: number;
  createdAt: string;
};

export type Team = {
  id: string;
  name: string;
  domain: string;
  hackathonId?: string;
  compatibilityScore: number;
  members: { studentId: string; role: string }[];
};

export type MentorRequest = {
  id: string;
  studentId: string;
  mentorId: string;
  status: "Pending" | "Accepted" | "Completed";
  goal: string;
};

export type Hackathon = {
  id: string;
  title: string;
  theme: string;
  startDate: string;
  endDate: string;
  status: "Live" | "Upcoming" | "Closed";
};

export type HackathonProblemStatement = {
  id: string;
  hackathonId: string;
  title: string;
  description: string;
  domain: string;
};

export type HackathonSubmission = {
  id: string;
  hackathonId: string;
  teamId: string;
  githubUrl: string;
  demoUrl?: string;
  score: number;
};

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  category: "Attendance" | "Placement" | "Hostel" | "Transport" | "Events" | "Innovation" | "Hackathon";
  priority: "Low" | "Medium" | "High" | "Critical";
  read: boolean;
  createdAt: string;
};

export type AIInsight = {
  id: string;
  title: string;
  message: string;
  category: string;
  impact: "Low" | "Medium" | "High";
};

export type PerformancePrediction = {
  riskLevel: RiskLevel;
  predictedScore: number;
  explanation: string[];
};

export type TeammateRecommendation = {
  student: Student;
  compatibilityScore: number;
  reasoning: string[];
};

export type MentorMatch = {
  mentor: Mentor;
  matchScore: number;
  explanation: string[];
};

export type StartupScore = {
  successProbability: number;
  suggestions: string[];
  explanation: string[];
};

export type PlacementReadiness = {
  score: number;
  recommendedRoles: string[];
  missingSkills: string[];
  explanation: string[];
};
