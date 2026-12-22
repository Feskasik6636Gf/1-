"""Reads render.json, checks it, prints job outputs. A video is cut into parts of whole 8 s pieces."""
import json, math, os, re, sys
r = json.load(open("render.json"))
p = r["project"]; mode = r["mode"]; size = r.get("size", "1920x1080")
if not re.fullmatch(r"projects/[a-z0-9_-]+", p) or not os.path.isdir(p): sys.exit(f"no such project: {p}")
if mode not in ("sheet", "stills", "strip", "video"): sys.exit(f"unknown mode: {mode}")
if not re.fullmatch(r"\d{3,4}x\d{3,4}", size): sys.exit(f"bad size: {size}")
times = " ".join(str(float(t)) for t in r.get("times", []))
if mode == "stills" and not times: sys.exit("stills need times")
if mode == "strip" and len(times.split()) != 2: sys.exit("strip needs two times")
shards = [{"n": "000", "a": 0, "b": 0}]
if mode == "video":
    dur = float(r.get("dur") or json.load(open(f"{p}/vo.json"))["dur"])
    pieces = math.ceil(dur / 8); n = min(16, max(1, pieces)); per = math.ceil(pieces / n)
    shards = [{"n": f"{i:03d}", "a": i * per * 8, "b": round(min(dur, (i + 1) * per * 8), 3)} for i in range(n) if i * per * 8 < dur]
for k, v in dict(mode=mode, project=p, size=size, times=times, name=os.path.basename(p), per=int(r.get('per', 1)), shards=json.dumps(shards)).items(): print(f"{k}={v}")
