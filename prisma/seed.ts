import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const departments = [
  ["Computer Science", "CSE"],
  ["Artificial Intelligence & Data Science", "AIDS"],
  ["Electronics", "ECE"],
  ["Mechanical", "MECH"],
  ["Information Technology", "IT"],
  ["Business Administration", "BBA"]
];

const skills = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "FastAPI",
  "Machine Learning",
  "UI/UX",
  "Cybersecurity",
  "Blockchain",
  "Data Analysis",
  "Public Speaking",
  "Product Design",
  "Cloud Deployment",
  "SQL",
  "GitHub"
];

const studentNames = [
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

async function main() {
  await prisma.$transaction([
    prisma.aIInsight.deleteMany(),
    prisma.notification.deleteMany(),
    prisma.hackathonSubmission.deleteMany(),
    prisma.hackathonProblemStatement.deleteMany(),
    prisma.teamMember.deleteMany(),
    prisma.team.deleteMany(),
    prisma.hackathon.deleteMany(),
    prisma.mentorRequest.deleteMany(),
    prisma.mentor.deleteMany(),
    prisma.startupIdea.deleteMany(),
    prisma.eventRegistration.deleteMany(),
    prisma.event.deleteMany(),
    prisma.club.deleteMany(),
    prisma.placementDrive.deleteMany(),
    prisma.company.deleteMany(),
    prisma.transportRoute.deleteMany(),
    prisma.hostelRoom.deleteMany(),
    prisma.timetableSlot.deleteMany(),
    prisma.attendanceRecord.deleteMany(),
    prisma.studentSkill.deleteMany(),
    prisma.skill.deleteMany(),
    prisma.subject.deleteMany(),
    prisma.course.deleteMany(),
    prisma.faculty.deleteMany(),
    prisma.student.deleteMany(),
    prisma.user.deleteMany(),
    prisma.department.deleteMany()
  ]);

  const departmentRows = await Promise.all(
    departments.map(([name, code]) => prisma.department.create({ data: { name, code } }))
  );

  const skillRows = await Promise.all(
    skills.map((name, index) =>
      prisma.skill.create({
        data: { name, category: index < 7 ? "Product Engineering" : "Career Readiness" }
      })
    )
  );

  const admin = await prisma.user.create({
    data: {
      name: "Dr. Kavita Raman",
      email: "admin@campusos.ai",
      role: "Admin",
      avatar: "/demo/admin.png",
      departmentId: departmentRows[0].id
    }
  });

  const facultyRows = await Promise.all(
    ["Dr. Raghav Sharma", "Prof. Isha Kulkarni", "Dr. Manav Bose", "Prof. Zoya Ali", "Dr. Tarun Pillai"].map(
      async (name, index) => {
        const user = await prisma.user.create({
          data: {
            name,
            email: `faculty${index + 1}@campusos.ai`,
            role: "Faculty",
            departmentId: departmentRows[index % departmentRows.length].id
          }
        });
        return prisma.faculty.create({
          data: {
            userId: user.id,
            departmentId: departmentRows[index % departmentRows.length].id,
            designation: index % 2 === 0 ? "Associate Professor" : "Assistant Professor",
            subjects: ["Data Structures", "AI Systems", "Cloud Computing"].slice(0, 2 + (index % 2)).join(", ")
          }
        });
      }
    )
  );

  await Promise.all(
    ["Campus Pulse Lab", "Neural Founders Club", "Green Mobility Cell", "Design & Debate Studio"].map((name, index) =>
      prisma.club.create({
        data: {
          name,
          category: ["Technology", "Innovation", "Sustainability", "Communication"][index],
          lead: facultyRows[index % facultyRows.length].id,
          description: "High-engagement student community connected to events and innovation challenges.",
          members: 72 + index * 28
        }
      })
    )
  );

  const students = await Promise.all(
    studentNames.map(async (name, index) => {
      const dept = departmentRows[index % departmentRows.length];
      const user = await prisma.user.create({
        data: {
          name,
          email: `student${index + 1}@campusos.ai`,
          role: "Student",
          departmentId: dept.id
        }
      });
      const student = await prisma.student.create({
        data: {
          userId: user.id,
          rollNumber: `${dept.code}22${String(index + 1).padStart(3, "0")}`,
          year: (index % 4) + 1,
          cgpa: Number((6.8 + (index % 9) * 0.28).toFixed(2)),
          attendancePercentage: 62 + ((index * 7) % 35),
          assignmentScore: 58 + ((index * 9) % 38),
          internalMarks: 54 + ((index * 11) % 42),
          engagementScore: 45 + ((index * 13) % 50),
          resumeCompleteness: 50 + ((index * 10) % 45),
          mockInterviewScore: 48 + ((index * 12) % 47),
          departmentId: dept.id
        }
      });
      const assignedSkills = [skillRows[index % skillRows.length], skillRows[(index + 5) % skillRows.length], skillRows[(index + 9) % skillRows.length]];
      await Promise.all(
        assignedSkills.map((skill, skillIndex) =>
          prisma.studentSkill.create({
            data: { studentId: student.id, skillId: skill.id, level: 3 + ((index + skillIndex) % 3) }
          })
        )
      );
      return student;
    })
  );

  await Promise.all(
    ["Maya Narang", "Vikram Sethi", "Anika Rao", "Omar Siddiqui"].map(async (name, index) => {
      const user = await prisma.user.create({
        data: { name, email: `mentor${index + 1}@campusos.ai`, role: "Mentor" }
      });
      return prisma.mentor.create({
        data: {
          userId: user.id,
          expertise: [
            ["AI", "Product Strategy", "Fundraising"],
            ["FinTech", "Cybersecurity", "Compliance"],
            ["Sustainability", "IoT", "Operations"],
            ["Education", "UX Research", "Go-to-market"]
          ][index].join(", "),
          availability: index % 2 === 0 ? "Tue, Thu evenings" : "Weekend office hours",
          rating: 4.6 + index * 0.08
        }
      });
    })
  );

  await Promise.all(
    ["Nitin Placement", "Shruti Careers"].map((name, index) =>
      prisma.user.create({
        data: {
          name,
          email: `placement${index + 1}@campusos.ai`,
          role: "Placement Officer",
          departmentId: departmentRows[0].id
        }
      })
    )
  );

  const courses = await Promise.all(
    departmentRows.slice(0, 4).map((dept, index) =>
      prisma.course.create({
        data: { name: `${dept.name} Core`, code: `${dept.code}-CORE`, departmentId: dept.id }
      })
    )
  );

  const subjects = await Promise.all(
    ["AI Systems", "Database Engineering", "Embedded Design", "Product Analytics"].map((name, index) =>
      prisma.subject.create({
        data: {
          name,
          code: `SUB${index + 101}`,
          courseId: courses[index % courses.length].id,
          facultyId: facultyRows[index % facultyRows.length].id,
          departmentId: departmentRows[index % departmentRows.length].id
        }
      })
    )
  );

  await Promise.all(
    subjects.map((subject, index) =>
      prisma.timetableSlot.create({
        data: {
          subjectId: subject.id,
          facultyId: facultyRows[index % facultyRows.length].id,
          departmentId: departmentRows[index % departmentRows.length].id,
          room: `B-${201 + index}`,
          day: ["Monday", "Tuesday", "Wednesday", "Thursday"][index],
          startTime: `${9 + index}:00`,
          endTime: `${10 + index}:00`
        }
      })
    )
  );

  await Promise.all(
    students.slice(0, 14).flatMap((student, index) =>
      ["AI Systems", "Database Engineering", "Product Analytics"].map((subject, subIndex) =>
        prisma.attendanceRecord.create({
          data: {
            studentId: student.id,
            subject,
            date: new Date(Date.now() - (index + subIndex) * 86400000),
            status: (index + subIndex) % 5 === 0 ? "Absent" : "Present"
          }
        })
      )
    )
  );

  await Promise.all(
    [
      ["Aryabhatta", "A-204", 4, 4, "Full"],
      ["Aryabhatta", "A-212", 4, 3, "Available"],
      ["Kalpana", "K-118", 3, 2, "Maintenance"],
      ["Raman", "R-305", 2, 2, "Full"]
    ].map(([hostelName, roomNumber, capacity, occupied, status]) =>
      prisma.hostelRoom.create({
        data: { hostelName: String(hostelName), roomNumber: String(roomNumber), capacity: Number(capacity), occupied: Number(occupied), status: String(status) }
      })
    )
  );

  await Promise.all(
    [
      ["Route A - North Gate", "BUS-101", 52, 41, 91],
      ["Route B - Tech Park", "BUS-207", 48, 55, 73],
      ["Route C - Metro Link", "BUS-314", 60, 44, 88]
    ].map(([routeName, vehicleNumber, capacity, occupancy, efficiency]) =>
      prisma.transportRoute.create({
        data: { routeName: String(routeName), vehicleNumber: String(vehicleNumber), capacity: Number(capacity), occupancy: Number(occupancy), efficiency: Number(efficiency) }
      })
    )
  );

  await Promise.all(
    [
      ["Turing Fest", "Campus Pulse Lab", "Technology", 220],
      ["Founder Friday", "Neural Founders Club", "Innovation", 120],
      ["Green Transit Sprint", "Green Mobility Cell", "Sustainability", 160]
    ].map(([title, club, category, capacity], index) =>
      prisma.event.create({
        data: {
          title: String(title),
          club: String(club),
          category: String(category),
          date: new Date(Date.now() + (index + 2) * 86400000),
          location: ["Auditorium A", "Incubation Studio", "Mobility Lab"][index],
          capacity: Number(capacity),
          registeredCount: 60 + index * 38
        }
      })
    )
  );

  await Promise.all(
    [
      "AI attendance fraud detector",
      "Smart hostel complaint resolver",
      "Campus transport optimization system",
      "Student mental wellness companion",
      "Blockchain degree verification system",
      "AI-powered placement preparation coach",
      "Smart classroom engagement tracker"
    ].map((title, index) =>
      prisma.startupIdea.create({
        data: {
          title,
          description: "Synthetic demo idea with a validated campus problem, early prototype scope, and measurable impact.",
          category: ["AI", "Campus Life", "Sustainability", "Healthcare", "Blockchain", "Education", "AI"][index],
          ownerId: students[index].id,
          upvotes: 18 + index * 9,
          prototypeReady: index % 2 === 0,
          mentorSupport: index % 3 !== 0
        }
      })
    )
  );

  const companyRows = await Promise.all(
    ["Tata Digital", "Infosys", "Zoho", "Razorpay"].map((name, index) =>
      prisma.company.create({ data: { name, sector: ["SaaS", "IT Services", "Product", "FinTech"][index] } })
    )
  );

  await Promise.all(
    companyRows.map((company, index) =>
      prisma.placementDrive.create({
        data: {
          company: company.name,
          companyId: company.id,
          role: ["Frontend Engineer", "Data Analyst", "Backend Engineer", "Product Analyst"][index],
          package: [`${8 + index * 2} LPA`, `${9 + index * 2} LPA`][index % 2],
          eligibilityCgpa: 7 + index * 0.2,
          requiredSkills: (index % 2 === 0 ? ["React", "Next.js", "GitHub"] : ["Python", "SQL", "Data Analysis"]).join(", "),
          date: new Date(Date.now() + (index + 5) * 86400000)
        }
      })
    )
  );

  const hackathon = await prisma.hackathon.create({
    data: {
      title: "National Smart Campus Innovation Challenge",
      theme: "AI for connected campuses",
      startDate: new Date(),
      endDate: new Date(Date.now() + 2 * 86400000),
      status: "Live"
    }
  });

  await prisma.hackathonProblemStatement.createMany({
    data: [
      {
        hackathonId: hackathon.id,
        title: "Unified National Smart Campus Operating System",
        description: "Create one AI-first layer for academics, logistics, alerts, analytics, and governance.",
        domain: "Campus Operations"
      },
      {
        hackathonId: hackathon.id,
        title: "AI-Powered Student Collaboration, Startup & Innovation Ecosystem",
        description: "Build intelligent matching for teams, mentors, ideas, hackathons, and startup outcomes.",
        domain: "Innovation"
      }
    ]
  });

  const team = await prisma.team.create({
    data: { name: "Neural Nexus", domain: "AI", hackathonId: hackathon.id, compatibilityScore: 91 }
  });
  await Promise.all(
    students.slice(0, 4).map((student, index) =>
      prisma.teamMember.create({
        data: { teamId: team.id, studentId: student.id, role: ["Lead", "AI Engineer", "Full-stack", "Designer"][index] }
      })
    )
  );

  await prisma.hackathonSubmission.create({
    data: {
      hackathonId: hackathon.id,
      teamId: team.id,
      githubUrl: "https://github.com/demo/campusos-ai",
      demoUrl: "https://campusos-ai.local",
      score: 88
    }
  });

  await prisma.notification.createMany({
    data: [
      {
        title: "CSE Year 2 attendance dropped",
        message: "Attendance dropped by 12% this week. Faculty intervention recommended.",
        category: "Attendance",
        priority: "High"
      },
      {
        title: "Bus Route B over capacity",
        message: "Route B is operating at 115% occupancy. AI recommends adding a short-loop shuttle.",
        category: "Transport",
        priority: "Critical"
      },
      {
        title: "React role readiness detected",
        message: "5 students are placement-ready for React developer roles.",
        category: "Placement",
        priority: "Medium"
      }
    ]
  });

  await prisma.aIInsight.createMany({
    data: [
      {
        title: "Campus Health Score is 84",
        message: "Strong innovation activity and placement readiness offset attendance risk in Year 2 cohorts.",
        category: "Admin",
        impact: "High"
      },
      {
        title: "Mentor shortage in AI/ML",
        message: "Three startup teams need AI/ML mentors before the final prototype round.",
        category: "Innovation",
        impact: "Medium"
      }
    ]
  });

  console.log(`Seeded CampusOS AI with ${students.length} students, ${facultyRows.length} faculty, and admin ${admin.email}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
