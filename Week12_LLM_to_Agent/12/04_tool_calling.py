from core import client, message, TOOLS, execute
if __name__ == "__main__":
    reply = client().chat([message("user","計算 8 * 7")], TOOLS)
    for call in reply.get("tool_calls", []):
        print(call, execute(call))
