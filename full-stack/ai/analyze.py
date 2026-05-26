import sys, json, os
import cv2
import numpy as np

# ─────────────────────────────────────────────
# PRODUCT DATABASE
# ─────────────────────────────────────────────
SKINCARE_PRODUCTS = [
    {"name":"CeraVe Foaming Cleanser","brand":"CeraVe","category":"cleanser","price":520,"rating":4.5,"skinType":["oily","combination","acne"],"description":"Removes excess oil without stripping skin's natural barrier.","image":""},
    {"name":"La Roche-Posay Toleriane Cleanser","brand":"La Roche-Posay","category":"cleanser","price":1200,"rating":4.7,"skinType":["dry","normal","sensitive"],"description":"Ultra-gentle cream cleanser for dry, sensitive skin.","image":""},
    {"name":"Minimalist 10% Niacinamide Serum","brand":"Minimalist","category":"serum","price":349,"rating":4.6,"skinType":["oily","combination","acne"],"description":"Controls sebum, minimises pores and fades blemishes.","image":""},
    {"name":"The Ordinary Hyaluronic Acid 2%","brand":"The Ordinary","category":"serum","price":590,"rating":4.4,"skinType":["dry","normal","combination"],"description":"Multi-molecular HA for intense, long-lasting hydration.","image":""},
    {"name":"Neutrogena Oil-Free Moisturiser","brand":"Neutrogena","category":"moisturizer","price":480,"rating":4.3,"skinType":["oily","combination","acne"],"description":"Lightweight, non-comedogenic 24 h hydration.","image":""},
    {"name":"CeraVe Moisturising Cream","brand":"CeraVe","category":"moisturizer","price":1050,"rating":4.8,"skinType":["dry","normal"],"description":"Ceramides + HA repair and maintain the skin barrier.","image":""},
    {"name":"Minimalist Sunscreen SPF 50","brand":"Minimalist","category":"sunscreen","price":399,"rating":4.5,"skinType":["oily","combination","acne","normal"],"description":"Lightweight, non-greasy broad-spectrum SPF 50.","image":""},
    {"name":"Bioderma Photoderm SPF 50+","brand":"Bioderma","category":"sunscreen","price":1400,"rating":4.7,"skinType":["dry","sensitive","normal"],"description":"Moisturising, reef-safe sun protection for sensitive skin.","image":""},
    {"name":"COSRX AHA/BHA Clarifying Toner","brand":"COSRX","category":"toner","price":1299,"rating":4.5,"skinType":["oily","acne","combination"],"description":"Gentle exfoliating toner that refines texture and pores.","image":""},
    {"name":"Pyunkang Yul Moisture Toner","brand":"Pyunkang Yul","category":"toner","price":950,"rating":4.6,"skinType":["dry","normal","sensitive"],"description":"Hydrating, milky toner that preps skin for next steps.","image":""},
    {"name":"Paula's Choice BHA 2% Liquid","brand":"Paula's Choice","category":"serum","price":2800,"rating":4.8,"skinType":["oily","acne","combination"],"description":"Exfoliates inside pores to remove blackheads and blemishes.","image":""},
    {"name":"Kiehl's Ultra Facial Cream","brand":"Kiehl's","category":"moisturizer","price":2200,"rating":4.7,"skinType":["dry","normal","combination"],"description":"24 h intense moisture for all skin types in dry climates.","image":""},
    {"name":"La Roche-Posay Effaclar Duo+","brand":"La Roche-Posay","category":"serum","price":1800,"rating":4.8,"skinType":["acne","oily"],"description":"Dual-action: unclogs pores and fades post-acne marks.","image":""},
    {"name":"Innisfree Green Tea Seed Serum","brand":"Innisfree","category":"serum","price":1900,"rating":4.6,"skinType":["combination","normal","dry"],"description":"Jeju green tea antioxidants for balanced, hydrated skin.","image":""},
    {"name":"SK-II Facial Treatment Essence","brand":"SK-II","category":"toner","price":14500,"rating":4.9,"skinType":["all"],"description":"Pitera™-rich essence for crystal-clear, radiant skin.","image":""},
]

BEAUTY_PRODUCTS = [
    {"name":"Maybelline Fit Me Matte Foundation","brand":"Maybelline","category":"foundation","price":599,"rating":4.4,"skinType":["oily","combination","acne"],"description":"Pore-minimising, oil-controlling matte finish foundation.","image":""},
    {"name":"Fenty Beauty Pro Filt'r Hydrating","brand":"Fenty Beauty","category":"foundation","price":3200,"rating":4.7,"skinType":["dry","normal"],"description":"Dewy, buildable coverage foundation for dry skin.","image":""},
    {"name":"Maybelline Fit Me Concealer","brand":"Maybelline","category":"concealer","price":449,"rating":4.3,"skinType":["oily","combination","acne"],"description":"Covers blemishes and dark circles without irritating acne.","image":""},
    {"name":"NARS Radiant Creamy Concealer","brand":"NARS","category":"concealer","price":3500,"rating":4.8,"skinType":["dry","normal","combination"],"description":"Brightening, hydrating concealer for a luminous finish.","image":""},
    {"name":"Rare Beauty Soft Pinch Liquid Blush","brand":"Rare Beauty","category":"blush","price":2500,"rating":4.9,"skinType":["all"],"description":"Weightless liquid blush that blends like a natural flush.","image":""},
    {"name":"SUGAR Cosmetics Cheek Cult Blush","brand":"SUGAR Cosmetics","category":"blush","price":599,"rating":4.3,"skinType":["all"],"description":"Buildable, long-lasting powder blush with vibrant pigment.","image":""},
    {"name":"MAC Satin Lipstick","brand":"MAC","category":"lipstick","price":1950,"rating":4.6,"skinType":["all"],"description":"Comfortable satin finish with rich, even colour payoff.","image":""},
    {"name":"Maybelline Super Stay Matte Ink","brand":"Maybelline","category":"lipstick","price":699,"rating":4.5,"skinType":["all"],"description":"16 h wear, transfer-proof matte liquid lipstick.","image":""},
    {"name":"L'Oréal Matte Signature Eyeliner","brand":"L'Oréal","category":"eyeliner","price":699,"rating":4.4,"skinType":["all"],"description":"Smudge-proof felt-tip liquid eyeliner for precise lines.","image":""},
    {"name":"SUGAR Cosmetics Smudge Me Not Liner","brand":"SUGAR Cosmetics","category":"eyeliner","price":499,"rating":4.3,"skinType":["all"],"description":"Waterproof, budge-proof kajal for intense definition.","image":""},
    {"name":"Giorgio Armani Luminous Silk Foundation","brand":"Armani Beauty","category":"foundation","price":6800,"rating":4.9,"skinType":["combination","normal","dry"],"description":"Legendary satin-matte foundation that blurs every pore.","image":""},
    {"name":"bareMinerals Original Loose Powder","brand":"bareMinerals","category":"foundation","price":3500,"rating":4.5,"skinType":["acne","sensitive","oily"],"description":"Mineral powder foundation safe for acne-prone skin.","image":""},
    {"name":"Charlotte Tilbury Pillow Talk Lipstick","brand":"Charlotte Tilbury","category":"lipstick","price":3800,"rating":4.8,"skinType":["all"],"description":"The iconic universally-flattering nude-pink matte lipstick.","image":""},
    {"name":"NYX Matte Setting Spray","brand":"NYX","category":"setting_spray","price":699,"rating":4.5,"skinType":["oily","combination"],"description":"Locks makeup and controls oil for 16 h wear.","image":""},
    {"name":"Urban Decay All Nighter Spray","brand":"Urban Decay","category":"setting_spray","price":2800,"rating":4.7,"skinType":["all"],"description":"16 h makeup-lock setting spray for any skin type.","image":""},
]

# ─────────────────────────────────────────────
# ROUTINES BY SKIN TYPE
# ─────────────────────────────────────────────
ROUTINES = {
    "oily": {
        "morning": ["Foaming cleanser","Niacinamide serum","Oil-free moisturiser","SPF 50 sunscreen"],
        "night":   ["Foaming cleanser","BHA exfoliant (2-3x/week)","Niacinamide serum","Gel moisturiser"],
    },
    "dry": {
        "morning": ["Cream cleanser","Hyaluronic acid serum","Rich moisturiser","Moisturising SPF"],
        "night":   ["Cleansing balm","HA serum","Ceramide moisturiser","Facial oil (optional)"],
    },
    "combination": {
        "morning": ["Gentle cleanser","Hydrating toner","Lightweight serum","SPF moisturiser"],
        "night":   ["Gentle cleanser","AHA toner (2x/week)","Niacinamide","Light-to-medium moisturiser"],
    },
    "acne": {
        "morning": ["Salicylic acid cleanser","Niacinamide serum","Oil-free moisturiser","SPF 50"],
        "night":   ["BHA cleanser","Benzoyl peroxide spot treatment","Lightweight moisturiser","Retinol (2x/week)"],
    },
    "normal": {
        "morning": ["Gentle cleanser","Antioxidant serum","Moisturiser","SPF"],
        "night":   ["Gentle cleanser","Retinol serum (2-3x/week)","Moisturiser"],
    },
}

BEAUTY_TIPS = {
    "oily":       ["Use oil-control primer before foundation","Set with translucent powder to prevent shine","Choose matte-finish products"],
    "dry":        ["Use a hydrating primer for smooth application","Prefer cream blush over powder","Choose dewy-finish or satin foundation"],
    "combination":["Prime the T-zone with pore-minimising primer","Blend foundation from dry to oily zones","Use setting powder only on T-zone"],
    "acne":       ["Choose non-comedogenic formulas only","Avoid heavy coverage that clogs pores","Use mineral foundation for breathable coverage"],
    "normal":     ["Experiment with any formula — your skin can handle it!","A tinted moisturiser works perfectly on normal skin","Try a bold lip colour with minimal base"],
}

# ─────────────────────────────────────────────
# SKIN-TONE DETECTION
# ─────────────────────────────────────────────
def detect_tone(mean_b, mean_g, mean_r):
    if mean_r > 160 and mean_g > 130:
        return "fair"
    elif mean_r > 130 and mean_g > 100:
        return "medium"
    elif mean_r > 100:
        return "olive/tan"
    else:
        return "deep"

# ─────────────────────────────────────────────
# SKIN TYPE CLASSIFIER
# ─────────────────────────────────────────────
def classify_skin(img_bgr, face_roi):
    x, y, w, h = face_roi
    face = img_bgr[y:y+h, x:x+w]

    # Convert to HSV for saturation/brightness
    hsv  = cv2.cvtColor(face, cv2.COLOR_BGR2HSV)
    h_ch, s_ch, v_ch = cv2.split(hsv)

    mean_sat  = float(np.mean(s_ch))
    mean_val  = float(np.mean(v_ch))

    # Texture via Laplacian variance
    gray    = cv2.cvtColor(face, cv2.COLOR_BGR2GRAY)
    lap_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())

    # Mean BGR for tone
    mean_b = float(np.mean(face[:,:,0]))
    mean_g = float(np.mean(face[:,:,1]))
    mean_r = float(np.mean(face[:,:,2]))

    # ── Decision logic ──────────────────────────
    # High saturation + low brightness → oily (shiny)
    # Low saturation + low brightness → dry (dull)
    # High texture variance → acne
    # Mid saturation, mid brightness → combination/normal

    if lap_var > 120:
        skin_type = "acne"
        confidence = min(95, 70 + int((lap_var - 120) / 10))
    elif mean_sat > 55 and mean_val > 140:
        skin_type = "oily"
        confidence = min(95, 65 + int((mean_sat - 55) / 2))
    elif mean_sat < 35 and mean_val < 130:
        skin_type = "dry"
        confidence = min(95, 65 + int((35 - mean_sat) * 1.5))
    elif 35 <= mean_sat <= 55 and mean_val > 120:
        skin_type = "combination"
        confidence = 78
    else:
        skin_type = "normal"
        confidence = 80

    tone = detect_tone(mean_b, mean_g, mean_r)
    return skin_type, confidence, tone, round(mean_sat, 1), round(mean_val, 1), round(lap_var, 1)

# ─────────────────────────────────────────────
# PRODUCT FILTER
# ─────────────────────────────────────────────
def get_products(skin_type, db):
    out = []
    for p in db:
        compat = p["skinType"]
        if "all" in compat or skin_type in compat:
            out.append(p)
    return out

# ─────────────────────────────────────────────
# MAIN
# ─────────────────────────────────────────────
def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No image path provided"}))
        sys.exit(1)

    img_path = sys.argv[1]
    if not os.path.exists(img_path):
        print(json.dumps({"error": f"File not found: {img_path}"}))
        sys.exit(1)

    img = cv2.imread(img_path)
    if img is None:
        print(json.dumps({"error": "Could not read image"}))
        sys.exit(1)

    # ── Face detection ──
    cascade_path = cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
    face_cascade = cv2.CascadeClassifier(cascade_path)

    gray  = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(60, 60))

    if len(faces) == 0:
        # Fall back to full image analysis
        h, w = img.shape[:2]
        face_roi = (0, 0, w, h)
        face_detected = False
    else:
        face_roi = tuple(int(v) for v in faces[0])
        face_detected = True

    # ── Skin analysis ──
    skin_type, confidence, tone, saturation, brightness, texture = classify_skin(img, face_roi)

    # ── Build response ──
    skincare_recs = get_products(skin_type, SKINCARE_PRODUCTS)
    beauty_recs   = get_products(skin_type, BEAUTY_PRODUCTS)
    routine       = ROUTINES.get(skin_type, ROUTINES["normal"])
    beauty_tips   = BEAUTY_TIPS.get(skin_type, [])

    result = {
        "faceDetected": face_detected,
        "skinType": skin_type,
        "confidence": f"{confidence}%",
        "tone": tone,
        "metrics": {
            "saturation": saturation,
            "brightness": brightness,
            "texture": texture,
        },
        "recommendations": {
            "routine": routine,
            "beautyTips": beauty_tips,
            "skincare": skincare_recs,
            "beauty": beauty_recs,
        },
    }
    print(json.dumps(result))

if __name__ == "__main__":
    main()