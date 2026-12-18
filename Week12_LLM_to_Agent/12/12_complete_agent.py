import argparse,json
from core import agent
if __name__ == "__main__":
    p=argparse.ArgumentParser()
    p.add_argument("goal",nargs="?",default="查詢 Pixhawk GPS 與光流知識")
    p.add_argument("--max-steps",type=int,default=5)
    args=p.parse_args()
    print(json.dumps(agent(args.goal,max_steps=args.max_steps),ensure_ascii=False,indent=2))
