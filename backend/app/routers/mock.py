from fastapi import APIRouter

router = APIRouter(tags=["mock"])


@router.get("/dashboard")
async def dashboard() -> dict:
    return {
        "country": {
            "name": "中国",
            "region": "东亚科技核心区",
            "score": 82,
            "trend": "+2.8",
        },
        "metrics": [
            {"label": "AI", "value": 86},
            {"label": "芯片", "value": 71},
            {"label": "军工", "value": 79},
            {"label": "航天", "value": 83},
            {"label": "通信", "value": 91},
            {"label": "能源", "value": 74},
        ],
        "indices": [
            {"label": "中美 AI 竞争", "value": 78},
            {"label": "芯片封锁压力", "value": 64},
            {"label": "供应链脱钩", "value": 52},
        ],
    }
