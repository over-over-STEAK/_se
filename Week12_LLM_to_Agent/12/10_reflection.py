from core import client, reflection, agent, message
if __name__ == "__main__":
    llm = client()
    result = agent("查詢 GPS 知識",llm)
    review = reflection("說明 GPS 並列來源",result["answer"],llm)
    print("原回答：",result["answer"])
    print("評估：",review)
    print("修正版示範：",llm.chat([message("user","依據評估修正回答，保留來源："+result["answer"]+"\n"+review)])["content"])
