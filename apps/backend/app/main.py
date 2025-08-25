from fastapi import FastAPI
from .routers import health

app = FastAPI(title="Leadgen API")
app.include_router(health.router)

# root
@app.get("/")
def root():
    return {"ok": True, "service": "backend"}
