# CampusOS AI Vision Service

FastAPI microservice for the Smart Classroom Vision hackathon module. It uses OpenCV Haar cascades for face detection, MVP-level face descriptors for demo recognition, and simple head-position heuristics for engagement support alerts.

## Endpoints

- `GET /health`
- `POST /vision/analyze-frame`
- `POST /vision/enroll-face`
- `POST /vision/mark-attendance`
- `GET /vision/demo-classroom`

## Privacy-First MVP Notes

- The service never stores raw webcam video.
- Enrollment stores only compact demo descriptors in `face_descriptors.json`.
- The included classroom dataset is synthetic.
- Real deployment requires consent, institutional approval, retention limits, transparency, and opt-out alternatives.
- Engagement warnings are supportive alerts for teacher awareness, not punitive scoring.

## Run

```bash
cd ai-vision-service
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

The Next.js app proxies requests through `VISION_SERVICE_URL`, defaulting to `http://localhost:8001`.
