from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.category import Category
from pydantic import BaseModel
import uuid


class CategoryOut(BaseModel):
    id: uuid.UUID
    name: str
    slug: str
    description: str | None = None

    class Config:
        from_attributes = True


router = APIRouter(prefix="/api/categories", tags=["categories"])


@router.get("", response_model=List[CategoryOut])
def list_categories(db: Session = Depends(get_db)):
    return db.query(Category).all()
