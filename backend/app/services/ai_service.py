"""
AI engine for Viraasat.

Handles:
  - AI-generated product titles, descriptions & cultural stories (Gemini)
  - The "Rufus"-style shopping assistant (see chat() below)
  - (Future) image quality/authenticity scoring via Computer Vision
  - (Future) embedding generation for semantic search via Qdrant

This is a working stub: it calls Gemini if GEMINI_API_KEY is set, and
otherwise returns clearly-labeled placeholder content so the rest of the
app is runnable without an API key during early development.
"""
import json
import google.generativeai as genai

from app.core.config import settings
from app.schemas.product import AIGenerateRequest, AIGenerateResponse

if settings.GEMINI_API_KEY:
    genai.configure(api_key=settings.GEMINI_API_KEY)

MODEL_NAME = "gemini-2.0-flash"


def _has_key() -> bool:
    return bool(settings.GEMINI_API_KEY)


def generate_product_content(payload: AIGenerateRequest) -> AIGenerateResponse:
    if not _has_key():
        # Placeholder so the frontend/backend flow works before a key is added.
        return AIGenerateResponse(
            title=f"Handcrafted {payload.craft_type or 'Artisan'} Piece",
            description=f"AI description placeholder based on notes: {payload.raw_notes[:120]}",
            cultural_story="Add GEMINI_API_KEY in backend/.env to generate a real cultural story.",
            suggested_tags=[t for t in [payload.craft_type, payload.region, "handmade"] if t],
            suggested_price_range="₹500 - ₹1500",
        )

    prompt = f"""You are the product-listing assistant for Viraasat, an Indian handicraft
marketplace. An artisan gave these rough notes about their product:

Notes: {payload.raw_notes}
Materials: {payload.materials or "not specified"}
Craft type: {payload.craft_type or "not specified"}
Region: {payload.region or "not specified"}

Return ONLY valid JSON with these exact keys, no markdown fences:
{{
  "title": "a compelling 5-10 word product title",
  "description": "a 60-100 word product description for buyers",
  "cultural_story": "a 40-80 word story about the craft's heritage/technique",
  "suggested_tags": ["4-6 short lowercase tags"],
  "suggested_price_range": "an INR price range like '₹800 - ₹1500'"
}}"""

    model = genai.GenerativeModel(MODEL_NAME)
    response = model.generate_content(prompt)
    data = json.loads(response.text)
    return AIGenerateResponse(**data)


def chat(message: str, history: list[dict] | None = None) -> str:
    """The 'Rufus'-style shopping assistant. Answers questions about products,
    handicraft traditions, order status, etc. `history` is a list of
    {"role": "user"|"assistant", "content": str} dicts."""
    if not _has_key():
        return (
            "The AI assistant needs a GEMINI_API_KEY set in backend/.env to respond. "
            "Once added, I'll be able to help you find handcrafted products, explain "
            "their heritage, and answer order questions."
        )

    system = (
        "You are the Viraasat AI shopping assistant, similar in spirit to Amazon's "
        "Rufus. You help buyers discover authentic Indian handicrafts, explain the "
        "cultural/regional heritage behind crafts, and answer questions about orders "
        "and shipping. Be concise, warm, and knowledgeable about Indian crafts."
    )
    model = genai.GenerativeModel(MODEL_NAME, system_instruction=system)
    convo = model.start_chat(history=[
        {"role": "user" if h["role"] == "user" else "model", "parts": [h["content"]]}
        for h in (history or [])
    ])
    result = convo.send_message(message)
    return result.text
