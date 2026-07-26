from fastapi import APIRouter

from app.api.routes import auth, products, categories, orders, ai

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(products.router)
api_router.include_router(categories.router)
api_router.include_router(orders.router)
api_router.include_router(ai.router)
