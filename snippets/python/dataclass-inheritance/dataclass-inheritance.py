@dataclass
class BaseModel:
    id: str
    created_at: str


@dataclass
class Product(BaseModel):
    name: str
    price: float
    in_stock: bool = True
