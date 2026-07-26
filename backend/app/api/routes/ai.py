from typing import List, Optional
from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.schemas.product import AIGenerateRequest, AIGenerateResponse
from app.models.user import User, UserRole
from app.api.deps import require_role
from app.services.ai_service import generate_product_content, chat

router = APIRouter(prefix="/api/ai", tags=["ai"])


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = None


class ChatResponse(BaseModel):
    reply: str


@router.post("/chat", response_model=ChatResponse)
def assistant_chat(payload: ChatRequest):
    reply = chat(payload.message, [h.model_dump() for h in payload.history] if payload.history else None)
    return ChatResponse(reply=reply)


@router.post("/generate-listing", response_model=AIGenerateResponse)
def generate_listing(
    payload: AIGenerateRequest,
    user: User = Depends(require_role(UserRole.artisan, UserRole.admin)),
):
    """Turn an artisan's rough notes into a title, description, cultural story,
    tags and a suggested price range using the AI engine (Gemini)."""
    return generate_product_content(payload)
