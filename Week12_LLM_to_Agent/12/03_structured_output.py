import json
from core import client, message
if __name__ == "__main__":
    reply = client().chat([message("user",'只輸出 JSON：包含 topic 與 level，介紹 LLM')])
    data = json.loads(reply["content"])
    assert isinstance(data, dict) and all(isinstance(data.get(k), str) for k in ("topic","level"))
    print(data)
