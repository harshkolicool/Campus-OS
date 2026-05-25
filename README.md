# CampusOS AI

CampusOS AI is a production-style hackathon MVP that combines:

1. Unified National Smart Campus Operating System
2. AI-Powered Student Collaboration, Startup & Innovation Ecosystem

It gives colleges one AI-powered dashboard for academics, attendance, placements, hostels, transport, events, clubs, innovation, student networking, team formation, startup collaboration, mentorship, hackathons, notifications, and analytics.

## Problem Statement

Campus operations are fragmented across disconnected portals. Students struggle to find teammates, mentors, events, startup support, and placement pathways. Administrators lack a real-time, role-aware intelligence layer for proactive decisions.

## Solution

CampusOS AI unifies campus operations and the innovation ecosystem with:

- Role-based dashboards for Student, Faculty, Admin, Mentor, and Placement Officer
- Campus Health Score from attendance, placements, engagement, hostel, transport, and innovation metrics
- Smart alerts for attendance drops, route overloads, placement readiness, and mentor gaps
- Explainable AI recommendations with clear "why this score" reasoning
- Synthetic seed data and Prisma models for a realistic backend structure

## Tech Stack

- Frontend: Next.js 14 App Router, TypeScript, Tailwind CSS, ShadCN-style components
- UX: Framer Motion, Lucide React, responsive sidebar, dark/light mode
- Analytics: Recharts
- State: Zustand
- Backend: Next.js API routes
- Data: Prisma ORM, SQLite locally, PostgreSQL-ready schema direction
- AI: TypeScript rule-based AI services with optional OpenAI-compatible integration
- Vision AI: Python FastAPI microservice, OpenCV, NumPy, browser webcam snapshots, Next.js proxy routes

## Features

- Landing page for judges
- Demo role login
- Role-aware dashboard widgets
- Academic management and AI performance prediction
- Attendance automation, low-attendance warnings, suspicious pattern detection
- Smart Classroom Vision with OpenCV-powered attendance confidence and engagement support alerts
- Hostel occupancy, room allocation, transport route utilization, issue reporting
- Placement portal with skill gap and readiness scoring
- Events and clubs ecosystem with registration and admin creation
- Innovation hub with startup idea board, upvotes, and success prediction
- Team builder with AI teammate recommendations and compatibility explanations
- Mentor matching with goal-based recommendations
- Hackathon portal with problem statements, team registration, submission tracker, progress rounds, and judging score estimator
- Analytics command center with charts and predictive insights
- AI assistant with quick prompts and local fallback
- Notifications center with priority badges and mark-read flow
- Pitch page for a 3-minute presentation

## AI/ML Integration

Implemented in `src/services/ai`:

- Student performance prediction
- Teammate recommendation
- Mentor matching
- Startup success prediction
- Timetable optimization
- Placement readiness scoring
- Assistant engine
- OpenCV classroom attendance and engagement monitoring

Each score includes explainability so judges can see the reasoning.

## Smart Classroom Vision with OpenCV

The `/smart-classroom` route adds a privacy-first AI classroom command center for faculty.

What it does:

- Starts the browser camera only after the user clicks Start camera
- Captures frame snapshots into a canvas every 2-3 seconds only while Vision Monitoring Enabled is on
- Sends snapshots through Next.js API proxy routes to the FastAPI OpenCV service
- Detects faces, estimates recognition confidence, marks attendance candidates, and flags manual review cases
- Estimates engagement from face visibility, simple head-pose approximation, and whether students appear to be watching the board
- Shows supportive engagement alerts such as "student may be distracted for 12 seconds"
- Works without a webcam or Python service using synthetic demo classroom fallback data

How face recognition attendance works:

- OpenCV decodes base64 frame snapshots and converts them to grayscale
- Haar cascade detection finds face regions
- The MVP descriptor system resizes grayscale faces into compact vectors and compares them with cosine similarity
- Confidence above 85% is accepted for attendance, below 80% requires manual review, and borderline cases remain reviewable
- If `opencv-contrib-python` is added later, the descriptor layer can be replaced with LBPH or production-grade embeddings

How engagement detection works:

- The service estimates face center and simple head pose from bounding-box position
- Engagement drops when a face is missing repeatedly, confidence is low, or the face appears away from the board for more than 10 seconds
- Alerts are framed as teacher support signals, not punishment

Privacy-first design:

- This demo uses synthetic classroom data
- Student consent and institutional approval are mandatory for real deployment
- Raw webcam video is not stored
- Raw face images are not stored permanently
- Only synthetic/demo descriptors or mock embeddings are persisted
- Manual attendance override and opt-out alternatives are part of the workflow

## Architecture

Frontend → API Layer → Prisma/SQLite Database → AI Services → Analytics Engine → Notifications

The UI consumes shared synthetic data for fast demo performance, while the Prisma schema and seed script model the production data layer.

## Setup

```bash
cd campusos-ai
npm install
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

Open `http://localhost:3000`.

Vision service:

```bash
cd campusos-ai/ai-vision-service
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

The frontend uses `VISION_SERVICE_URL=http://localhost:8001`. If the service is offline, `/smart-classroom` automatically uses the synthetic demo classroom.

If you are on a very new Node runtime and Prisma's schema engine fails during `db push`, use the included SQLite fallback:

```bash
npm run db:push:fallback
npm run seed
```

## Demo Roles

- Admin: `admin@campusos.ai`
- Faculty: `faculty1@campusos.ai`
- Student: `student1@campusos.ai`
- Mentor: `mentor1@campusos.ai`
- Placement Officer: `placement1@campusos.ai`

The login page lets you select any role without a password.

## Hackathon Judging Highlights

- Looks and behaves like a real SaaS campus command center
- Combines both problem statements into one cohesive platform
- Strong demo story: login → dashboard → Smart Classroom → attendance → analytics → pitch page
- Explainable AI, not black-box labels
- Complete navigation with no empty routes
- API routes and Prisma models included
- Privacy-first synthetic-data demo

## 3-Minute Pitch Script

1. Colleges have disconnected systems for academics, attendance, placements, logistics, clubs, and innovation.
2. CampusOS AI unifies academics, attendance, placements, hostels, transport, clubs, innovation, hackathons, mentors, and analytics.
3. OpenCV-powered Smart Classroom automates attendance confidence and gives supportive engagement insights.
4. AI predicts performance risk, placement readiness, teammate matching, mentor matching, startup success, and campus health.
5. Privacy-first design uses synthetic data, consent, explainability, manual override, and opt-out alternatives.
6. The architecture is Next.js, API routes, Prisma, SQLite, FastAPI, OpenCV, analytics, and notifications.
7. The platform can scale into a multi-campus national smart campus and innovation network.

## 2-Minute Live Demo Flow

1. Login as Faculty.
2. Open Smart Classroom.
3. Start demo classroom.
4. Show face recognition attendance.
5. Show a student not watching board warning.
6. Show engagement score and AI explainability.
7. Open Attendance and show AI Vision Attendance results.
8. Open Analytics and show engagement trend.

## Future Scope

- Real SSO and granular permissions
- PostgreSQL and multi-campus tenancy
- ERP, LMS, GPS, placement CRM, and hostel system integrations
- Mobile app for students and faculty
- Human-in-the-loop AI governance
- Cross-campus national innovation graph

## Ethical AI & Privacy

This MVP uses synthetic data only. It does not perform real student surveillance and does not process personal, medical, or financial data. AI outputs are explainable, role-scoped, and intended to support human decision-making.
