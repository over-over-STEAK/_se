import json, unittest, tempfile
from pathlib import Path
from core import MockLLM, agent, execute, tool_call, safe_calc, Memory, retrieve, message, multi_agent
from app import respond

class RepeatLLM:
    def chat(self, messages, tools=None):
        return message("assistant",None,tool_calls=[tool_call("calculator",{"expression":"2+3"})])

class AgentTests(unittest.TestCase):
    def test_calculation(self): self.assertEqual(safe_calc("(8+2)*7"),70)
    def test_divide_zero(self): self.assertFalse(execute(tool_call("calculator",{"expression":"1/0"}))["ok"])
    def test_block_code(self):
        with self.assertRaises(ValueError): safe_calc("__import__('os')")
    def test_unknown_tool(self): self.assertFalse(execute(tool_call("unknown",{}))["ok"])
    def test_bad_arguments(self): self.assertFalse(execute(tool_call("calculator",{"wrong":"1+1"}))["ok"])
    def test_malformed_json(self):
        c=tool_call("calculator",{}); c["function"]["arguments"]="{"
        self.assertFalse(execute(c)["ok"])
    def test_direct_response(self):
        r=agent("什麼是 LLM？",MockLLM()); self.assertEqual(r["status"],"completed"); self.assertFalse(r["trace"])
    def test_tool_loop(self):
        r=agent("計算 8*7",MockLLM()); self.assertEqual(r["status"],"completed"); self.assertEqual(r["trace"][0]["result"]["result"],56)
    def test_max_steps(self): self.assertEqual(agent("計算 2+3",MockLLM(),1)["status"],"max_steps")
    def test_repeat_guard(self): self.assertEqual(agent("計算",RepeatLLM())["status"],"repeated_action")
    def test_memory(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"memory.json"; Memory(p).add("user","我叫 Amy")
            r=MockLLM().chat(Memory(p).recent()+[message("user","名字？")])
            self.assertIn("Amy",r["content"])
    def test_retrieval(self): self.assertEqual(retrieve("GPS 光流")[0]["source"],"gps.md")
    def test_rag_tool(self):
        r=agent("查詢 GPS 光流",MockLLM()); self.assertIn("gps.md",r["answer"])
    def test_multi_agent(self):
        r=multi_agent("查詢 GPS 知識",MockLLM()); self.assertEqual(r["worker"]["status"],"completed"); self.assertTrue(r["reviewer"])
    def test_app_callback(self):
        a,t=respond("計算 3+4",5); self.assertIn("7",a); self.assertEqual(json.loads(t)["status"],"completed")
    def test_empty_input(self): self.assertEqual(respond("",5)[0],"請輸入任務")
    def test_invalid_steps(self):
        with self.assertRaises(ValueError): agent("test",MockLLM(),0)

if __name__ == "__main__": unittest.main(verbosity=2)
