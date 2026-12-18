from tempfile import TemporaryDirectory
from pathlib import Path
from core import Memory, client, message
if __name__ == "__main__":
    with TemporaryDirectory() as d:
        path = Path(d)/"memory.json"
        mem = Memory(path)
        mem.add("user","我叫 AgentStudent")
        restored = Memory(path)
        print(client().chat(restored.recent()+[message("user","我叫什麼名字？")]))
