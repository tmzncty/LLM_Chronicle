"""复算正文例子，运行 python3 count_tokens.py。初次加载编码表可能需联网。"""
import json
from pathlib import Path
import tiktoken

samples = ["词元", "猫", "喵", "葡萄", "中华人民共和国", "，", "   ", "日均词元调用量超过1200万亿"]
rows = []
for name in ["cl100k_base", "o200k_base"]:
    encoding = tiktoken.get_encoding(name)
    for s in samples:
        ids = encoding.encode_ordinary(s)
        parts = [encoding.decode_single_token_bytes(i) for i in ids]
        assert b"".join(parts) == s.encode("utf-8")
        rows.append(dict(encoding=name, text=s, count=len(ids), ids=ids,
                         hex_bytes=[b.hex(" ") for b in parts]))
        print(name, repr(s), len(ids), " | ".join(b.hex(" ") for b in parts))

result = {"tiktoken": tiktoken.__version__, "samples": rows}
Path(__file__).with_name("token-examples.json").write_text(
    json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
)
