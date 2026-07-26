import uuid
from sqlalchemy import Column, String, Text, Numeric, Integer, ForeignKey, DateTime, Boolean, ARRAY
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.db.session import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    artisan_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    category_id = Column(UUID(as_uuid=True), ForeignKey("categories.id"), nullable=True)

    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    ai_generated_description = Column(Text, nullable=True)
    ai_generated_story = Column(Text, nullable=True)  # cultural/heritage story
    price = Column(Numeric(10, 2), nullable=False)
    stock_quantity = Column(Integer, default=1)

    materials = Column(ARRAY(String), nullable=True)
    tags = Column(ARRAY(String), nullable=True)
    images = Column(ARRAY(String), nullable=True)  # Cloudinary URLs

    ai_quality_score = Column(Numeric(4, 2), nullable=True)   # 0-10, from CV analysis
    ai_authenticity_flag = Column(Boolean, default=True)      # False if suspected counterfeit
    embedding_id = Column(String(64), nullable=True)          # pointer to Qdrant vector

    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    artisan = relationship("User")
    category = relationship("Category")
