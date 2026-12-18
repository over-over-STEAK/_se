from core import client, message
if __name__ == "__main__":
    print(client().chat([message("user", "什麼是 LLM？")]))
