import uuid
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.product import Product
from app.models.user import User, UserRole
from app.schemas.product import ProductCreate, ProductOut
from app.api.deps import require_role, get_current_user

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("", response_model=List[ProductOut])
def list_products(
    q: Optional[str] = Query(None, description="search text (placeholder for semantic search)"),
    category_id: Optional[uuid.UUID] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Product).filter(Product.is_active.is_(True))
    if category_id:
        query = query.filter(Product.category_id == category_id)
    if q:
        # NOTE: naive text filter for now. Swap for Qdrant semantic search
        # once product embeddings are generated (see services/ai_service.py).
        query = query.filter(Product.title.ilike(f"%{q}%"))
    return query.order_by(Product.created_at.desc()).limit(60).all()


@router.get("/{product_id}", response_model=ProductOut)
def get_product(product_id: uuid.UUID, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.post("", response_model=ProductOut)
def create_product(
    payload: ProductCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_role(UserRole.artisan, UserRole.admin)),
):
    product = Product(artisan_id=user.id, **payload.model_dump())
    db.add(product)
    db.commit()
    db.refresh(product)
    return product


@router.get("/mine/list", response_model=List[ProductOut])
def my_products(
    db: Session = Depends(get_db),
    user: User = Depends(require_role(UserRole.artisan, UserRole.admin)),
):
    return db.query(Product).filter(Product.artisan_id == user.id).all()
