from core import client, message
if __name__ == "__main__":
    llm = client()
    history = [message("user","我叫 AgentStudent")]
    history.append(llm.chat(history))
    history.append(message("user","我叫什麼名字？"))
    print(llm.chat(history))
