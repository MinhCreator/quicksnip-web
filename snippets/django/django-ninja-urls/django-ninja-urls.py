# config/urls.py (Django Ninja)
from ninja import NinjaAPI
from api.endpoints import router as api_router

api = NinjaAPI(title="MyApp API", version="1.0.0")
api.add_router("/v1", api_router)

urlpatterns = [
    path("api/", api.urls),
]
