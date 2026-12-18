import json
from core import agent
if __name__ == "__main__":
    result = agent("查詢 Pixhawk 知識")
    print(json.dumps(result,indent=2,ensure_ascii=False))
