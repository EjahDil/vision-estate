from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent.parent


def load_env() -> None:
    load_dotenv(dotenv_path=ROOT_DIR / ".env")


load_env()
