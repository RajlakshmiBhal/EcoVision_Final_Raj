import cv2
import numpy as np

def analyze_water(image_path: str):
    # Step 1: Read the image
    img = cv2.imread(image_path)

    if img is None:
        raise ValueError("Invalid water image")

    # Step 2: Convert to HSV color space
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)

    # Step 3: Split channels
    h, s, v = cv2.split(hsv)

    # Step 4: Compute visual signals
    avg_brightness = np.mean(v)     # How bright the water is
    color_variance = np.std(s)      # How much color variation exists

    # Step 5: Decision rules (simple & explainable)
    if avg_brightness < 120 or color_variance > 50:
        label = "Turbid"
        risk = "Moderate"
    else:
        label = "Clear"
        risk = "Low"

    # Step 6: Return structured result
    return {
        "water_quality": label,
        "pollution_risk": risk,
        "signals": {
            "avg_brightness": round(float(avg_brightness), 2),
            "color_variance": round(float(color_variance), 2)
        }
    }
