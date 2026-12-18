import json
from core import client, multi_agent
if __name__ == "__main__":
    print(json.dumps(multi_agent("查詢 Pixhawk GPS 知識",client()),indent=2,ensure_ascii=False))
