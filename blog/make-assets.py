"""Regenerate the original launch artwork and reader downloads with Pillow."""
import json
from html import escape
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
POSTS = json.loads((ROOT / "posts.json").read_text(encoding="utf-8"))
MEDIA = ROOT.parent / "public/blog/media"
FONT_ROOT = Path("C:/Windows/Fonts")
EXTRAS = {
    "ast-example.py": '''import ast

NESTED = """def eligible(active, verified):
    if active:
        if verified:
            return True
    return False
"""
GUARDS = """def eligible(active, verified):
    if not active:
        return False
    if not verified:
        return False
    return True
"""


def depth(node):
    children = max((depth(child) for child in ast.iter_child_nodes(node)), default=0)
    return children + int(isinstance(node, ast.If))


for label, source in (("nested", NESTED), ("guards", GUARDS)):
    tree = ast.parse(source)
    branches = sum(isinstance(node, ast.If) for node in ast.walk(tree))
    print(label, "branches:", branches, "depth:", depth(tree))
''',
    "threshold-worksheet.csv": """threshold,false_positives,false_negatives,false_positive_cost,false_negative_cost,total_cost
0.50,20,10,5,1,110
0.75,5,25,5,1,50
""",
    "synthetic-invoice.txt": """SYNTHETIC REVIEW FIXTURE
Invoice INV-1048  |  Revision 3
From Example Office Supply
4 notebooks at 60.00 INR each
Total due 240.00 INR

Candidate OCR: INV-1O48; total 240.00 INR
Exercise: compare against the source line, correct the ID, record the revision
and decision, then simulate a new revision arriving before approval.
""",
    "mae-worksheet.csv": """example_id,sale_price_usd,prediction_usd,absolute_error_usd
illustrative-01,155000,150000,5000
illustrative-02,210000,200000,10000
illustrative-03,275000,290000,15000
""",
}


def font(size, bold=False):
    if FONT_ROOT.exists():
        return ImageFont.truetype(str(FONT_ROOT / ("segoeuib.ttf" if bold else "segoeui.ttf")), size)
    return ImageFont.truetype("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf", size)


def artwork(post, index, height):
    image = Image.new("RGB", (1200, height), "#151827")
    draw = ImageDraw.Draw(image)
    accent = post["color"]
    draw.rounded_rectangle((24, 24, 1176, height - 24), 26, outline="#414660", width=2)
    draw.line((70, 105, 740, 105), fill=accent, width=2)
    draw.text((70, 64), "LAB NOTES  /  " + post["project"].upper(), fill=accent, font=font(23, True))
    words = post["short"].split()
    line = ""
    y = int(height * .34)
    for word in words:
        proposal = (line + " " + word).strip()
        if draw.textlength(proposal, font=font(61, True)) > 650:
            draw.text((70, y), line, fill="#f5f3ff", font=font(61, True))
            line, y = word, y + 72
        else:
            line = proposal
    draw.text((70, y), line, fill="#f5f3ff", font=font(61, True))
    draw.text((70, height - 75), "AI & SOFTWARE ENGINEERING LAB", fill="#c2c6db", font=font(20))
    cy = height // 2
    draw.rounded_rectangle((800, cy - 120, 1110, cy + 120), 24, fill="#20243a", outline=accent, width=3)
    if post.get("figure"):
        for row, value in enumerate(post["figure"]):
            y = cy - 78 + row * 46
            draw.ellipse((822, y + 8, 834, y + 20), fill=accent)
            draw.text((849, y), value, fill="#f5f3ff", font=font(20, row == 0))
    elif index == 0:
        draw.line([(955, cy - 60), (955, cy), (875, cy), (875, cy + 60)], fill=accent, width=4)
        draw.line([(955, cy), (1035, cy), (1035, cy + 60)], fill=accent, width=4)
        for x, y in ((955, cy - 60), (875, cy + 60), (1035, cy + 60)):
            draw.ellipse((x - 16, y - 16, x + 16, y + 16), fill=accent)
    elif index == 1:
        for column, bar in enumerate((40, 75, 95, 135, 155)):
            x = 844 + column * 47
            draw.rounded_rectangle((x, cy + 81 - bar, x + 25, cy + 81), 5, fill=accent)
        draw.line((970, cy - 90, 970, cy + 93), fill="#f5f3ff", width=3)
    elif index == 2:
        draw.rounded_rectangle((885, cy - 80, 1020, cy + 80), 10, outline=accent, width=4)
        for offset in (-42, -7, 28):
            draw.line((905, cy + offset, 998, cy + offset), fill=accent, width=4)
        draw.line([(1005, cy + 58), (1025, cy + 77), (1060, cy + 34)], fill="#f5f3ff", width=7)
    else:
        draw.line([(844, cy + 65), (885, cy + 15), (935, cy + 34), (983, cy - 26), (1064, cy - 64)], fill=accent, width=6)
        for x, y in ((865, cy + 10), (910, cy + 55), (967, cy - 61), (1020, cy - 9)):
            draw.ellipse((x - 7, y - 7, x + 7, y + 7), fill="#f5f3ff")
    return image


def diagram(post):
    accent = post["color"]
    items = []
    for index, step in enumerate(post["steps"]):
        x = 37 + index * 196
        items.append(f'<rect x="{x}" y="85" width="178" height="92" rx="14" fill="#24293e" stroke="{accent}"/>')
        items.append(f'<text x="{x + 89}" y="122" fill="{accent}">{index + 1}</text>')
        items.append(f'<text x="{x + 89}" y="151" fill="#f4f3ff">{escape(step)}</text>')
        if index < 3:
            items.append(f'<path d="M{x + 181} 133h12m-4 -4 4 4-4 4" fill="none" stroke="{accent}"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="840" height="250" viewBox="0 0 840 250">'
            '<rect width="840" height="250" rx="18" fill="#191d2d"/>'
            '<g text-anchor="middle" font-family="system-ui,sans-serif" font-size="16">'
            + "".join(items) + "</g></svg>\n")



def worked_figure(post, index):
    """Draw article-specific worked examples, with a text equivalent in the page."""
    accent = post["color"]
    content = []

    def label(x, y, value, size=22):
        content.append(f'<text x="{x}" y="{y}" fill="#f4f3ff" font-size="{size}">{escape(value)}</text>')

    def rect(x, y, width, height, fill="#24293e"):
        content.append(f'<rect x="{x}" y="{y}" width="{width}" height="{height}" fill="{fill}" rx="9"/>')

    def line(x1, y1, x2, y2):
        content.append(f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{accent}" stroke-width="3"/>')

    if index == 0:
        label(44, 84, "Cold request")
        rect(44, 102, 694, 30)
        rect(44, 102, 645, 30, accent)
        label(44, 175, "Warm request")
        rect(44, 195, 42, 30, accent)
        label(44, 271, "Illustrative · runtime initialization versus worker reuse")
    elif index == 1:
        for n, (name, family, messages) in enumerate([
            ("Training examples", "Group A", ("Offer ends Friday", "offer   ends friday")),
            ("Validation examples", "Group B", ("Call at noon", "call   at noon"))
        ]):
            x = 28 + n * 400
            rect(x, 35, 383, 250)
            label(x + 21, 80, name)
            label(x + 21, 127, family, 18)
            for j, message in enumerate(messages):
                rect(x + 20, 148 + j * 54, 341, 39, "#303751")
                label(x + 32, 174 + j * 54, message, 18)
    elif index == 2:
        for x, title, value in [(36, "Request", "Expected revision 7"), (310, "Database", "Pending revision 8"), (581, "Decision", "Stale revision")]:
            rect(x, 90, 222, 126)
            label(x + 21, 131, title, 18)
            label(x + 21, 179, value, 19)
        line(260, 153, 304, 153)
        line(534, 153, 575, 153)
        label(36, 265, "A matching revision can proceed to the authorization and state checks.", 19)
    elif index == 3:
        for y, name, value in [(51, "False matches", "2 / 500 = 0.4%"), (174, "False nonmatches", "12 / 200 = 6.0%")]:
            rect(40, y, 760, 97)
            label(66, y + 57, name)
            label(560, y + 57, value)
    elif index == 4:
        line(45, 231, 791, 231)
        for i, (stars, height) in enumerate([(0, 1), (7, 4), (63, 7)]):
            x = 96 + i * 244
            rect(x, 231 - height * 23, 154, height * 23, accent)
            label(x, 269, f"{stars} stars · height {height}", 18)
    elif index == 5:
        for y, title, note in [(42, "Who may authorize journeys?", "Return p1 · travel request approval"), (168, "What is the meal allowance?", "Abstain · passage gives no allowance")]:
            rect(38, y, 766, 111)
            label(61, y + 43, title)
            label(61, y + 79, note, 18)
    elif index == 6:
        rect(47, 34, 746, 260)
        for row, (key, value) in enumerate([("Task", "SMS spam classification"), ("Holdout", "1,032 historical messages"), ("Accuracy", "97.67%"), ("Scope", "One documented historical split")]):
            label(77, 83 + row * 55, key, 19)
            label(292, 83 + row * 55, value)
    else:
        label(39, 75, "Matched mobile runs")
        for n, value in enumerate(("Same route, viewport and throttle", "Baseline banner", "Candidate banner", "Compare LCP, bytes and keyboard access")):
            y = 99 + n * 47
            rect(39, y, 761, 39)
            label(58, y + 26, value, 18)

    return ('<svg xmlns="http://www.w3.org/2000/svg" width="840" height="325" viewBox="0 0 840 325">'
            '<rect width="840" height="325" rx="18" fill="#191d2d"/>'
            '<g font-family="system-ui,sans-serif">' + "".join(content) + "</g></svg>\n")


for index, post in enumerate(POSTS):
    directory = MEDIA / post["slug"]
    directory.mkdir(parents=True, exist_ok=True)
    artwork(post, index, 420).save(directory / "banner.webp", quality=86)
    artwork(post, index, 630).save(directory / "poster.png", optimize=True)
    (directory / "workflow.svg").write_text(diagram(post), encoding="utf-8")
    exercise = post["exercise"] if "exercise" in post else EXTRAS[post["extra"]]
    (directory / post["extra"]).write_text(exercise, encoding="utf-8")
    if post.get("figure"):
        figure_index = sum("figure" in previous for previous in POSTS[:index])
        (directory / "example.svg").write_text(worked_figure(post, figure_index), encoding="utf-8")
    steps = "\n".join(f"{number}. {step}" for number, step in enumerate(post["steps"], 1))
    reading = "\n".join(f"- [{name}]({url}) — {summary}" for name, url, summary in post["sources"])
    guide = f"""# {post['title']}

Lab Notes · {post['project']}

## Workflow

{steps}

## Exercise

{post['note']}

```text
{post['example']}
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

{reading}

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
"""
    (directory / "field-guide.md").write_text(guide, encoding="utf-8")
