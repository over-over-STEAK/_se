from core import agent
if __name__ == "__main__":
    print(agent("計算 (8+2)*7"))
    print(agent("計算 1/0"))
    print(agent("計算 2+3",max_steps=1))
