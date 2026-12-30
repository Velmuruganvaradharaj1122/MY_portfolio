import re

PASSAGES = {
    "p1": "A manager must approve travel requests.",
    "p2": "Archive signed invoices for seven years.",
    "p3": "Badge replacement takes two working days.",
}
QUESTIONS = (
    ("Who must approve travel requests?", "p1"),
    ("How long do signed invoices stay in the archive?", "p2"),
    ("Who may authorize journeys for reimbursement?", "p1"),
    ("What is the travel meal allowance?", None),
)


def tokens(text):
    return set(re.findall(r"[a-z]+", text.lower()))


hits = answerable = 0
for question, expected in QUESTIONS:
    ranked = sorted(PASSAGES, key=lambda key: (-len(tokens(question) & tokens(PASSAGES[key])), key))
    print(f"{ranked[0]} expected={expected or 'no supported answer'} {question}")
    if expected is not None:
        answerable += 1
        hits += ranked[0] == expected

print(f"hit@1 = {hits}/{answerable}")
assert (hits, answerable) == (2, 3)
