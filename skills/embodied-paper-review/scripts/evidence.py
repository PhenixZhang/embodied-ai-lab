"""Bounded, read-only text lookup for a local PDF. Requires PyMuPDF."""
from pathlib import Path
import argparse
import re
import sys

def pages(spec, total):
    result = []
    for val in spec.split(','):
        m = re.fullmatch(r'(\d+)(?:-(\d+))?', val.strip())
        if not m:
            raise ValueError("页码示例 1,3-5")
        a, b = int(m[1]), int(m[2] or m[1])
        if not (1 <= a <= b <= total) or len(result)+b-a+1 > 6:
            raise ValueError("请指定 1 到 %s 之间的正序页码，每次最多 6 页" % total)
        result.extend(range(a,b+1))
    return result

def inspect(doc, terms, selected):
    if doc.needs_pass:
        raise ValueError("需要密码，未读取正文")
    print("PDF · %d 页，按 PDF 页序编号" % len(doc))
    if selected:
        for i in pages(selected,len(doc)):
            t = doc[i-1].get_text("text",sort=True)
            print("\n--- p.%s ---" % i)
            print(t[:6000].strip() or "无文本层，请看渲染页")
            if len(t)>6000: print("该页截断，请核对原文")
        return
    needles = [w.casefold().strip() for w in terms if w.strip()]
    if not needles:
        raise ValueError("关键词不能为空")
    hits = blank = 0
    for i,p in enumerate(doc,1):
        body = ' '.join(p.get_text('text').split())
        if not body: blank += 1
        lower = body.casefold()
        found = [(lower.find(w),w) for w in needles if w in lower]
        if not found: continue
        hits += 1
        loc = min(found)[0]
        if hits <= 35:
            print("p.%s [%s] %s" % (i,', '.join(w for _,w in found)[:90],body[max(0,loc-38):loc+120]))
    print("命中 %d 页，最多展示 35 页。无文本层 %d 页。关键词未命中不能证明论文没有报告。" % (hits,blank))

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('pdf',type=Path)
    g=ap.add_mutually_exclusive_group(required=True)
    g.add_argument('--find',nargs='+')
    g.add_argument('--pages')
    a=ap.parse_args()
    try:
        import pymupdf as fitz
    except ImportError:
        try: import fitz
        except ImportError: sys.exit('当前解释器没有 PyMuPDF，请换已有该库的解释器或用其他 PDF 阅读工具。')
    try:
        with fitz.open(a.pdf) as d:
            if not d.is_pdf: raise ValueError("输入不是 PDF")
            inspect(d,a.find,a.pages)
    except (OSError,RuntimeError,ValueError) as e:
        sys.exit(str(e))

if __name__=='__main__':
    main()
