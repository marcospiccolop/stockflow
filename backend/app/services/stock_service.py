from sqlalchemy.orm import Session
from sqlalchemy import func, cast, Date
from datetime import date
from typing import List, Optional
from app.models.models import Product, Category, Movement, MovementType
from app.schemas.schemas import (
    ProductCreate, ProductUpdate, CategoryCreate,
    MovementCreate, DashboardStats
)


# ── Categories ────────────────────────────────────────────
def get_categories(db: Session) -> List[Category]:
    return db.query(Category).order_by(Category.name).all()

def create_category(db: Session, data: CategoryCreate) -> Category:
    category = Category(**data.model_dump())
    db.add(category)
    db.commit()
    db.refresh(category)
    return category

def delete_category(db: Session, category_id: int) -> bool:
    category = db.query(Category).filter(Category.id == category_id).first()
    if not category:
        return False
    db.delete(category)
    db.commit()
    return True


# ── Products ──────────────────────────────────────────────
def get_products(db: Session, search: Optional[str] = None, category_id: Optional[int] = None) -> List[Product]:
    query = db.query(Product)
    if search:
        query = query.filter(Product.name.ilike(f"%{search}%") | Product.sku.ilike(f"%{search}%"))
    if category_id:
        query = query.filter(Product.category_id == category_id)
    return query.order_by(Product.name).all()

def get_product(db: Session, product_id: int) -> Optional[Product]:
    return db.query(Product).filter(Product.id == product_id).first()

def create_product(db: Session, data: ProductCreate) -> Product:
    product = Product(**data.model_dump())
    db.add(product)
    db.commit()
    db.refresh(product)
    return product

def update_product(db: Session, product_id: int, data: ProductUpdate) -> Optional[Product]:
    product = get_product(db, product_id)
    if not product:
        return None
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(product, key, value)
    db.commit()
    db.refresh(product)
    return product

def delete_product(db: Session, product_id: int) -> bool:
    product = get_product(db, product_id)
    if not product:
        return False
    db.delete(product)
    db.commit()
    return True

def get_low_stock_products(db: Session) -> List[Product]:
    return db.query(Product).filter(Product.quantity <= Product.min_quantity).all()


# ── Movements ─────────────────────────────────────────────
def get_movements(db: Session, product_id: Optional[int] = None, skip: int = 0, limit: int = 50) -> List[Movement]:
    query = db.query(Movement)
    if product_id:
        query = query.filter(Movement.product_id == product_id)
    return query.order_by(Movement.created_at.desc()).offset(skip).limit(limit).all()

def create_movement(db: Session, data: MovementCreate) -> Movement:
    product = get_product(db, data.product_id)
    if not product:
        raise ValueError("Produto não encontrado")

    if data.type == MovementType.exit and product.quantity < data.quantity:
        raise ValueError(f"Estoque insuficiente. Disponível: {product.quantity} {product.unit}")

    movement = Movement(**data.model_dump())
    db.add(movement)

    if data.type == MovementType.entry:
        product.quantity += data.quantity
    else:
        product.quantity -= data.quantity

    db.commit()
    db.refresh(movement)
    return movement


# ── Dashboard ─────────────────────────────────────────────
def get_dashboard_stats(db: Session) -> DashboardStats:
    total_products = db.query(func.count(Product.id)).scalar()
    total_stock_value = db.query(
        func.sum(Product.quantity * Product.cost_price)
    ).scalar() or 0.0
    low_stock_count = db.query(func.count(Product.id)).filter(
        Product.quantity <= Product.min_quantity
    ).scalar()

    today = date.today()
    movements_today = db.query(func.count(Movement.id)).filter(
        cast(Movement.created_at, Date) == today
    ).scalar()
    entries_today = db.query(func.count(Movement.id)).filter(
        cast(Movement.created_at, Date) == today,
        Movement.type == MovementType.entry
    ).scalar()
    exits_today = db.query(func.count(Movement.id)).filter(
        cast(Movement.created_at, Date) == today,
        Movement.type == MovementType.exit
    ).scalar()

    return DashboardStats(
        total_products=total_products,
        total_stock_value=round(total_stock_value, 2),
        low_stock_count=low_stock_count,
        movements_today=movements_today,
        entries_today=entries_today,
        exits_today=exits_today,
    )
