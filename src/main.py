from fastapi import FastAPI
from utils.logging import configure_logging
import structlog
from controllers.routes import usersRegis, admin_view, rentprop
from contextlib import asynccontextmanager
from utils.create_default_admin import create_default_admin




configure_logging(log_level="INFO", json_logs=True)
log = structlog.get_logger()



@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        create_default_admin()
        print("Default admin check completed.")
    except Exception as e:
        print("Failed to create default admin:", e)

    yield


app = FastAPI(title="Vision Estate API", lifespan=lifespan)


app.include_router(usersRegis.router)
app.include_router(admin_view.router)
app.include_router(rentprop.router)

