from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.schemas.schemas import (
    ProductCreate, ProductUpdate, ProductOut,
    CategoryCreate, CategoryOut,
    MovementCreate, MovementOut,
    DashboardStats
)
from app.services import stock_service

router = APIRouter()


# ── Dashboard ─────────────────────────────────────────────
@router.get("/dashboard", response_model=DashboardStats, tags=["Dashboard"])
def dashboard(db: Session = Depends(get_db)):
    return stock_service.get_dashboard_stats(db)


# ── Categories ────────────────────────────────────────────
@router.get("/categories", response_model=List[CategoryOut], tags=["Categorias"])
def list_categories(db: Session = Depends(get_db)):
    return stock_service.get_categories(db)

@router.post("/categories", response_model=CategoryOut, status_code=201, tags=["Categorias"])
def create_category(data: CategoryCreate, db: Session = Depends(get_db)):
    return stock_service.create_category(db, data)

@router.delete("/categories/{category_id}", status_code=204, tags=["Categorias"])
def delete_category(category_id: int, db: Session = Depends(get_db)):
    if not stock_service.delete_category(db, category_id):
        raise HTTPException(status_code=404, detail="Categoria não encontrada")


# ── Products ──────────────────────────────────────────────
@router.get("/products", response_model=List[ProductOut], tags=["Produtos"])
def list_products(
    search: Optional[str] = Query(None),
    category_id: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    return stock_service.get_products(db, search, category_id)

@router.get("/products/low-stock", response_model=List[ProductOut], tags=["Produtos"])
def low_stock(db: Session = Depends(get_db)):
    return stock_service.get_low_stock_products(db)

@router.get("/products/{product_id}", response_model=ProductOut, tags=["Produtos"])
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = stock_service.get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    return product

@router.post("/products", response_model=ProductOut, status_code=201, tags=["Produtos"])
def create_product(data: ProductCreate, db: Session = Depends(get_db)):
    return stock_service.create_product(db, data)

@router.patch("/products/{product_id}", response_model=ProductOut, tags=["Produtos"])
def update_product(product_id: int, data: ProductUpdate, db: Session = Depends(get_db)):
    product = stock_service.update_product(db, product_id, data)
    if not product:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    return product

@router.delete("/products/{product_id}", status_code=204, tags=["Produtos"])
def delete_product(product_id: int, db: Session = Depends(get_db)):
    if not stock_service.delete_product(db, product_id):
        raise HTTPException(status_code=404, detail="Produto não encontrado")


# ── Movements ─────────────────────────────────────────────
@router.get("/movements", response_model=List[MovementOut], tags=["Movimentações"])
def list_movements(
    product_id: Optional[int] = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=200),
    db: Session = Depends(get_db)
):
    return stock_service.get_movements(db, product_id, skip, limit)

@router.post("/movements", response_model=MovementOut, status_code=201, tags=["Movimentações"])
def create_movement(data: MovementCreate, db: Session = Depends(get_db)):
    try:
        return stock_service.create_movement(db, data)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
