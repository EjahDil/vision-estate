from contextlib import asynccontextmanager
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import structlog

from api.router import api_router
from core import config
from middleware.request_id import RequestIDMiddleware
from utils.create_default_admin import create_default_admin
from utils.logging import configure_logging


config.load_env()
configure_logging(log_level="INFO", json_logs=True)
log = structlog.get_logger()


def _cors_origins() -> list[str]:
    raw_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173")
    return [origin.strip() for origin in raw_origins.split(",") if origin.strip()]


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        create_default_admin()
        log.info("default_admin.check.completed")
    except Exception as exc:
        log.error("default_admin.check.failed", error=str(exc))
    yield


app = FastAPI(title="Vision Estate API", lifespan=lifespan)
app.add_middleware(RequestIDMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)
