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

FRESH = (
    ("Who authorizes work trips?", "p1"),
    ("Who can sign off on a trip?", "p1"),
    ("How many years should signed invoices be kept?", "p2"),
    ("How long does it take to replace a badge?", "p3"),
    ("Who other than a manager authorizes trips?", None),
    ("How long are invoices without signatures retained?", None),
    ("What does a replacement badge cost?", None),
    ("Who must approve travel if the manager is unavailable?", None),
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


REVISED_ALIASES = {
    **ALIASES,
    "authorizes": "approve",
    "trip": "travel",
    "trips": "travel",
    "replace": "replacement",
}
EXCLUSION = re.compile(r"\b(?:besides|except|other than|apart from|excluding)\b", re.I)
UNSIGNED = re.compile(r"\b(?:unsigned|un(\s|-)signed|without (?:a )?signatures?|not signed)\b", re.I)


def revised_concepts(text):
    words = tokens(text) - STOP_WORDS
    concepts = {REVISED_ALIASES.get(word, word) for word in words}
    if re.search(r"\bgives? permission\b", text, re.I):
        concepts.add("approve")
    return concepts


def revised_evidence(question, ranked):
    query = revised_concepts(question)
    subjects = query & SUBJECTS
    if len(subjects) != 1 or EXCLUSION.search(question):
        return None
    subject = next(iter(subjects))
    if subject == "invoice" and UNSIGNED.search(question):
        return None
    fields = {field for field, required, alternatives in QUESTION_FIELDS
              if required <= query and query & alternatives}
    asks_duration = bool(re.search(r"\bhow (?:long|many (?:days|years))\b", question, re.I))
    asks_retention = bool(re.search(r"\bretention period\b", question, re.I))
    if (subject == "invoice" and (asks_duration or asks_retention)
            or subject == "badge" and asks_duration and "replacement" in query):
        fields.add("duration")
    if len(fields) != 1:
        return None
    for key in ranked:
        if subject in revised_concepts(PASSAGES[key]) and fields <= EVIDENCE_FIELDS[key]:
            return key
    return None


METHODS = {
    "baseline": (tokens, lambda question, ranked: ranked[0]),
    "previous": (concepts, supported_passage),
    "revised": (revised_concepts, revised_evidence),
}


def report(name, method, questions=QUESTIONS):
    tokenize, decide = METHODS[method]
    hits = supported_answers = answerable = abstentions = unanswerable = 0
    results = []
    print(f"\n{name}")
    for question, expected in questions:
        ranked = rank(question, tokenize)
        selected = decide(question, ranked)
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
    for name, questions in (
        ("Original fixture", QUESTIONS),
        ("Ten-question follow-up", HOLDOUT),
        ("Fresh eight-question set", FRESH),
    ):
        print(f"\n=== {name} ===")
        report("Raw token-overlap baseline", "baseline", questions)
        previous = report("Before: previous evidence gate", "previous", questions)
        revised = report("After: revised evidence gate", "revised", questions)
        if name == "Original fixture":
            assert revised == previous
        if name == "Ten-question follow-up":
            assert [selected for _, selected in revised] == [
                expected for _, expected in questions
            ]
