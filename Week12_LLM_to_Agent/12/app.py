"""Run: pip install -r requirements.txt; python app.py"""
import json
from core import agent

def respond(goal, steps):
    if not goal.strip():
        return "請輸入任務", ""
    try:
        result = agent(goal, max_steps=int(steps))
        return result["answer"], json.dumps(result, ensure_ascii=False, indent=2)
    except Exception as exc:
        return "執行失敗："+str(exc), ""

def build():
    import gradio as gr
    with gr.Blocks(title="UAV Engineering Agent") as demo:
        gr.Markdown("# UAV Engineering Agent\n從 LLM API 到 Agent：離線教學與工具軌跡展示")
        goal = gr.Textbox(label="任務", value="請查詢 Pixhawk GPS 與光流知識")
        steps = gr.Slider(1,10,value=5,step=1,label="最大步數")
        run = gr.Button("執行 Agent",variant="primary")
        answer = gr.Textbox(label="答案",lines=5)
        trace = gr.Code(label="執行軌跡",language="json")
        run.click(respond,[goal,steps],[answer,trace])
    return demo

if __name__ == "__main__":
    build().launch()
