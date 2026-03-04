from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from app.models.models import MovementType


# ── Category ──────────────────────────────────────────────
class CategoryBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None

class CategoryCreate(CategoryBase):
    pass

class CategoryOut(CategoryBase):
    id: int
    created_at: datetime
    model_config = {"from_attributes": True}


# ── Product ───────────────────────────────────────────────
class ProductBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    sku: str = Field(..., min_length=1, max_length=50)
    description: Optional[str] = None
    unit: str = "un"
    cost_price: float = Field(0.0, ge=0)
    sale_price: float = Field(0.0, ge=0)
    min_quantity: float = Field(0.0, ge=0)
    category_id: Optional[int] = None

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    unit: Optional[str] = None
    cost_price: Optional[float] = None
    sale_price: Optional[float] = None
    min_quantity: Optional[float] = None
    category_id: Optional[int] = None

class ProductOut(ProductBase):
    id: int
    quantity: float
    created_at: datetime
    updated_at: Optional[datetime] = None
    category: Optional[CategoryOut] = None
    model_config = {"from_attributes": True}


# ── Movement ──────────────────────────────────────────────
class MovementBase(BaseModel):
    product_id: int
    type: MovementType
    quantity: float = Field(..., gt=0)
    unit_price: float = Field(0.0, ge=0)
    notes: Optional[str] = None

class MovementCreate(MovementBase):
    pass

class MovementOut(MovementBase):
    id: int
    created_at: datetime
    product: Optional[ProductOut] = None
    model_config = {"from_attributes": True}


# ── Dashboard ─────────────────────────────────────────────
class DashboardStats(BaseModel):
    total_products: int
    total_stock_value: float
    low_stock_count: int
    movements_today: int
    entries_today: int
    exits_today: int
