from __future__ import annotations

from typing import Dict, Tuple


def estimate_head_pose(face_box: Tuple[int, int, int, int], frame_shape: Tuple[int, int, int]) -> Dict[str, int]:
    x, y, w, h = face_box
    height, width = frame_shape[:2]
    center_x = x + w / 2
    center_y = y + h / 2

    horizontal_offset = (center_x - width / 2) / max(width / 2, 1)
    vertical_offset = (center_y - height / 2) / max(height / 2, 1)
    aspect_delta = (w / max(h, 1)) - 0.78

    return {
        "yaw": int(horizontal_offset * 34),
        "pitch": int(vertical_offset * 22),
        "roll": int(aspect_delta * 16),
    }


def estimate_engagement(face_box: Tuple[int, int, int, int], frame_shape: Tuple[int, int, int]) -> Dict[str, object]:
    pose = estimate_head_pose(face_box, frame_shape)
    x, _, w, _ = face_box
    width = frame_shape[1]
    face_center = (x + w / 2) / max(width, 1)

    looking_at_board = 0.18 <= face_center <= 0.82 and abs(pose["yaw"]) < 22
    score = 86 if looking_at_board else 54
    score -= min(18, abs(pose["yaw"]) // 2)
    score = max(20, min(100, score))

    distracted_seconds = 0 if looking_at_board else 12
    warnings = []
    if score < 40:
        warnings.append("Engagement support alert: student may need help refocusing.")
    elif score < 60:
        warnings.append("Engagement support alert: student may be distracted for 12 seconds.")
    if not looking_at_board:
        warnings.append("Student looking away frequently; teacher may check if support is needed.")

    return {
        "engagementScore": score,
        "lookingAtBoard": looking_at_board,
        "headPose": pose,
        "gazeStatus": "focused" if looking_at_board else "distracted",
        "distractedSeconds": distracted_seconds,
        "warnings": warnings,
    }
