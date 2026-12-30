"""Compare lexical retrieval with a small evidence-gated policy lookup."""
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

# New questions on the same corpus. The alias map and evidence gate were
# frozen before evaluating these labels. They are not used at prediction time.
HOLDOUT = (
    ("Who approves a travel request?", "p1"),
    ("Who gives permission for business trips?", "p1"),
    ("How long should we archive a signed invoice?", "p2"),
    ("What is the retention period for signed invoices?", "p2"),
    ("How long does a replacement badge take?", "p3"),
    ("Who besides the manager approves travel?", None),
    ("How long do we archive unsigned invoices?", None),
    ("When are travel meals reimbursed?", None),
    ("Who approves invoice deletion?", None),
    ("What is the badge replacement fee?", None),
)

# These deliberately small vocabularies model the policy domain of the fixture.
ALIASES = {
    "authorize": "approve",
    "approval": "approve",
    "approves": "approve",
    "journey": "travel",
    "journeys": "travel",
    "invoices": "invoice",
    "requests": "request",
}
STOP_WORDS = {"a", "an", "the", "for", "in", "of", "to", "is", "do", "must", "may"}
SUBJECTS = {"travel", "invoice", "badge"}
QUESTION_FIELDS = (
    ("approver", {"who"}, {"approve"}),
    ("duration", {"long"}, {"archive", "replacement"}),
    ("meal_allowance", {"meal"}, {"allowance"}),
)
# In a larger system these would be validated evidence annotations, scoped to
# each source revision. This fixture only annotates facts explicitly stated.
EVIDENCE_FIELDS = {
    "p1": {"approver"},
    "p2": {"duration"},
    "p3": {"duration"},
}


def tokens(text):
    return set(re.findall(r"[a-z]+", text.lower()))


def concepts(text):
    return {ALIASES.get(word, word) for word in tokens(text) - STOP_WORDS}


def rank(question, tokenize):
    query = tokenize(question)
    return sorted(PASSAGES, key=lambda key: (-len(query & tokenize(PASSAGES[key])), key))


def supported_passage(question, ranked):
    query = concepts(question)
    subjects = query & SUBJECTS
    fields = {field for field, required, alternatives in QUESTION_FIELDS
              if required <= query and query & alternatives}
    if len(subjects) != 1 or len(fields) != 1:
        return None
    for key in ranked:
        if subjects <= concepts(PASSAGES[key]) and fields <= EVIDENCE_FIELDS[key]:
            return key
    return None


def report(name, improved, questions=QUESTIONS):
    hits = supported_answers = answerable = abstentions = unanswerable = 0
    results = []
    print(f"\n{name}")
    for question, expected in questions:
        ranked = rank(question, concepts if improved else tokens)
        selected = supported_passage(question, ranked) if improved else ranked[0]
        results.append((ranked[0], selected))
        evidence = PASSAGES[selected] if selected else "No supporting passage"
        print(f"{question}\n  expected={expected or 'ABSTAIN'}  rank1={ranked[0]}"
              f"  decision={selected or 'ABSTAIN'}\n  {evidence}")
        if expected is None:
            unanswerable += 1
            abstentions += selected is None
        else:
            answerable += 1
            hits += ranked[0] == expected
            supported_answers += selected == expected
    print(f"Hit@1: {hits}/{answerable} ({hits / answerable:.1%})")
    print(f"Correct evidence returned: {supported_answers}/{answerable}")
    print(f"Correct abstentions: {abstentions}/{unanswerable}")
    return results


if __name__ == "__main__":
    before = report("Before: token overlap, always return rank 1", improved=False)
    after = report("After: normalized retrieval and evidence gate", improved=True)
    assert before == [("p1", "p1"), ("p2", "p2"), ("p2", "p2"), ("p1", "p1")]
    assert after == [("p1", "p1"), ("p2", "p2"), ("p1", "p1"), ("p1", None)]
    for question, expected in [
        ("Who approves travel?", "p1"),
        ("Who must approve invoices?", None),  # wrong evidence field for this subject
        ("How long does badge replacement take?", "p3"),
        ("Who must approve travel and invoices?", None),  # multiple subjects
    ]:
        assert supported_passage(question, rank(question, concepts)) == expected

    report("New questions: token-overlap baseline", improved=False, questions=HOLDOUT)
    report("New questions: frozen evidence gate", improved=True, questions=HOLDOUT)
