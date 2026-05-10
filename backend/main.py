from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes.api import router
from .routes.auth_routes import router as auth_router
from backend.logger_config import setup_logger

logger = setup_logger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Smart Retail Assistant API",
    description="Backend API for managing retail data, forecasting demand, and detecting anomalies.",
    version="1.0.0"
)

# Configure CORS
# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://white-ground-070f3e600.7.azurestaticapps.net"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the API routers
app.include_router(auth_router)
app.include_router(router)

@app.get("/")
def root():
    """Root endpoint to verify the API is running."""
    return {"message": "Welcome to the Smart Retail Assistant API"}
