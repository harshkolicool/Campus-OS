from __future__ import annotations

import json
from pathlib import Path
from typing import Dict, List, Optional

import numpy as np


STORE_PATH = Path(__file__).with_name("face_descriptors.json")


class FaceStore:
    """Stores only compact demo descriptors, never raw face images."""

    def __init__(self, path: Path = STORE_PATH):
        self.path = path
        self.records: Dict[str, dict] = {}
        self.load()

    def load(self) -> None:
        if not self.path.exists():
            self.records = {}
            return

        try:
            self.records = json.loads(self.path.read_text())
        except json.JSONDecodeError:
            self.records = {}

    def save(self) -> None:
        self.path.write_text(json.dumps(self.records, indent=2))

    def enroll(self, student_id: str, student_name: str, roll_number: str, descriptor: np.ndarray) -> None:
        self.records[student_id] = {
            "studentId": student_id,
            "studentName": student_name,
            "rollNumber": roll_number,
            "descriptor": descriptor.astype(float).tolist(),
        }
        self.save()

    def match(self, descriptor: np.ndarray) -> Optional[dict]:
        best: Optional[dict] = None
        best_score = -1.0

        for record in self.records.values():
            stored = np.array(record.get("descriptor", []), dtype=np.float32)
            if stored.size == 0 or stored.shape != descriptor.shape:
                continue
            score = cosine_similarity(descriptor, stored)
            if score > best_score:
                best_score = score
                best = record

        if not best:
            return None

        confidence = int(max(0, min(100, round(best_score * 100))))
        return {**best, "confidence": confidence}


def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    denom = float(np.linalg.norm(a) * np.linalg.norm(b))
    if denom == 0:
        return 0.0
    return float(np.dot(a, b) / denom)


face_store = FaceStore()
