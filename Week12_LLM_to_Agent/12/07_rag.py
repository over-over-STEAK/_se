import json
from core import retrieve, agent
if __name__ == "__main__":
    print(json.dumps(retrieve("GPS 光流"),ensure_ascii=False,indent=2))
    print(agent("查詢 GPS 光流知識"))
