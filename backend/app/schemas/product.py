import uuid
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel


class ProductCreate(BaseModel):
    title: str
    description: Optional[str] = None
    price: Decimal
    stock_quantity: int = 1
    category_id: Optional[uuid.UUID] = None
    materials: Optional[List[str]] = None
    tags: Optional[List[str]] = None
    images: Optional[List[str]] = None


class ProductOut(BaseModel):
    id: uuid.UUID
    title: str
    description: Optional[str] = None
    ai_generated_description: Optional[str] = None
    ai_generated_story: Optional[str] = None
    price: Decimal
    stock_quantity: int
    materials: Optional[List[str]] = None
    tags: Optional[List[str]] = None
    images: Optional[List[str]] = None
    ai_quality_score: Optional[Decimal] = None
    ai_authenticity_flag: bool

    class Config:
        from_attributes = True


class AIGenerateRequest(BaseModel):
    raw_notes: str          # artisan's rough notes about the product
    materials: Optional[List[str]] = None
    craft_type: Optional[str] = None
    region: Optional[str] = None


class AIGenerateResponse(BaseModel):
    title: str
    description: str
    cultural_story: str
    suggested_tags: List[str]
    suggested_price_range: str
