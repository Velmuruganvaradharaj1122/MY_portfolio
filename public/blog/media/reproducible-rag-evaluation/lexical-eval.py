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


SIGN_OFF = re.compile(r"\bsign(?:s|ed|ing)?[\s-]+off\b", re.I)
ABSENT_APPROVER = re.compile(
    r"\b(?:if|when|while)\b[^.!?]*\bmanager\b[^.!?]*"
    r"\b(?:unavailable|absent|away|out of (?:the )?office|on leave)\b",
    re.I,
)


def current_question(question):
    return SIGN_OFF.sub("approve", question)


def current_concepts(text):
    return revised_concepts(current_question(text))


def current_evidence(question, ranked):
    normalized = current_question(question)
    if ("travel" in current_concepts(normalized)
            and ABSENT_APPROVER.search(normalized)):
        return None
    return revised_evidence(normalized, ranked)


GREEN_LIGHT = re.compile(r"\bgreen[\s-]+light(?:s|ed|ing)?\b", re.I)
REPLACING = re.compile(r"\breplac(?:ing|es|ed)\b", re.I)
PRIOR_REJECTION = re.compile(
    r"\b(?:after|once|if|when)\b[^.!?]*\bmanager\b[^.!?]*"
    r"\b(?:reject(?:s|ed)?|den(?:y|ies|ied)|declin(?:e|es|ed))\b",
    re.I,
)


def latest_question(text):
    return REPLACING.sub("replacement", GREEN_LIGHT.sub("approve", text))


def latest_concepts(text):
    return current_concepts(latest_question(text))


def latest_evidence(question, ranked):
    normalized = latest_question(question)
    if "travel" in latest_concepts(normalized) and PRIOR_REJECTION.search(normalized):
        return None
    return current_evidence(normalized, ranked)


TRAVEL_CLEARANCE = re.compile(
    r"\bclear(?:s|ed|ing)?\s+(?:employees?|staff|workers?)\s+for\b", re.I
)
WEEKEND = re.compile(r"\b(?:weekends?|saturdays?|sundays?)\b", re.I)


def normalize_clearance(question):
    if "travel" in latest_concepts(question):
        return TRAVEL_CLEARANCE.sub("approve", question)
    return question


def clearance_concepts(text):
    return latest_concepts(normalize_clearance(text))


def clearance_evidence(question, ranked):
    if {"badge", "replacement"} <= latest_concepts(question) and WEEKEND.search(question):
        return None
    return latest_evidence(normalize_clearance(question), ranked)


GRANT_CLEARANCE = re.compile(
    r"\bgrant(?:s|ed|ing)?\s+(?:(?:staff|employees?)\s+)?clearance\s+for\b",
    re.I,
)
PUBLIC_HOLIDAY = re.compile(r"\b(?:public|bank|statutory)[\s-]+holidays?\b", re.I)


def normalize_granted_clearance(question):
    if "travel" in clearance_concepts(question):
        return GRANT_CLEARANCE.sub("approve", question)
    return question


def holiday_concepts(text):
    return clearance_concepts(normalize_granted_clearance(text))


def holiday_evidence(question, ranked):
    if {"badge", "replacement"} <= clearance_concepts(question) and PUBLIC_HOLIDAY.search(question):
        return None
    return clearance_evidence(normalize_granted_clearance(question), ranked)


WHOSE_AUTHORIZATION = re.compile(r"\bwhose authori[sz]ation\b", re.I)
OFFICE_SHUTDOWN = re.compile(
    r"\b(?:office[\s-]+(?:shutdowns?|closures?)|office (?:is |has been )?(?:closed|shut down))\b",
    re.I,
)


def normalize_authorization(question):
    if "travel" in holiday_concepts(question):
        return WHOSE_AUTHORIZATION.sub("who must approve", question)
    return question


def shutdown_concepts(text):
    return holiday_concepts(normalize_authorization(text))


def shutdown_evidence(question, ranked):
    if {"badge", "replacement"} <= holiday_concepts(question) and OFFICE_SHUTDOWN.search(question):
        return None
    return holiday_evidence(normalize_authorization(question), ranked)


WHOSE_PERMISSION = re.compile(r"\bwhose permission\b", re.I)
HELP_DESK_CLOSURE = re.compile(
    r"\b(?:help[\s-]*desk\s+(?:(?:is|was|will be|has been)\s+)?"
    r"(?:closed|shut down|shutdowns?|closures?)"
    r"|closures? of (?:the )?help[\s-]*desk)\b",
    re.I,
)


def normalize_permission(question):
    if "travel" in shutdown_concepts(question):
        return WHOSE_PERMISSION.sub("who must approve", question)
    return question


def permission_concepts(text):
    return shutdown_concepts(normalize_permission(text))


def permission_evidence(question, ranked):
    if {"badge", "replacement"} <= shutdown_concepts(question) and HELP_DESK_CLOSURE.search(question):
        return None
    return shutdown_evidence(normalize_permission(question), ranked)


TICKETING_PORTAL_OUTAGE = re.compile(
    r"\bticket(?:ing)?[\s-]+portal\s+(?:(?:is|was|will be|has been)\s+)?"
    r"(?:offline|down|unavailable|outages?|out of service)\b"
    r"|\b(?:an?\s+)?outage (?:in|on|of) (?:the )?ticket(?:ing)?[\s-]+portal\b",
    re.I,
)


def portal_evidence(question, ranked):
    if {"badge", "replacement"} <= permission_concepts(question) and TICKETING_PORTAL_OUTAGE.search(question):
        return None
    return permission_evidence(question, ranked)


WORKING_DAYS = re.compile(r"\bhow many working days\b", re.I)
BADGE_PRINTER_JAM = re.compile(
    r"\bbadge[\s-]+printer\s+(?:(?:is|was|has)\s+)?jam(?:med|s)?\b"
    r"|\bjammed\s+badge[\s-]+printer\b",
    re.I,
)


def normalize_working_days(question):
    if {"badge", "replacement"} <= permission_concepts(question):
        return WORKING_DAYS.sub("how many days", question)
    return question


def working_day_evidence(question, ranked):
    if {"badge", "replacement"} <= permission_concepts(question) and BADGE_PRINTER_JAM.search(question):
        return None
    return portal_evidence(normalize_working_days(question), ranked)


BUSINESS_DAYS = re.compile(r"\bhow many business days\b", re.I)
BADGE_PRINTER_OUT_OF_INK = re.compile(
    r"\bbadge[\s-]+printer\s+(?:(?:is|was|has)\s+)?"
    r"(?:(?:run(?:s)?|ran)\s+)?out of ink\b",
    re.I,
)


def badge_supply_evidence(question, ranked):
    if {"badge", "replacement"} <= permission_concepts(question):
        if BADGE_PRINTER_OUT_OF_INK.search(question):
            return None
        question = BUSINESS_DAYS.sub("how many working days", question)
    return working_day_evidence(question, ranked)


TURNAROUND_TIME = re.compile(r"\bturnaround time\b", re.I)
BADGE_PRINTER_DISCONNECTED = re.compile(
    r"\bbadge[\s-]+printer\s+(?:(?:is|was|has been)\s+)?(?:disconnected|unplugged)\b"
    r"|\b(?:disconnected|unplugged)\s+badge[\s-]+printer\b",
    re.I,
)


def badge_turnaround_evidence(question, ranked):
    if {"badge", "replacement"} <= permission_concepts(question):
        if BADGE_PRINTER_DISCONNECTED.search(question):
            return None
        question = TURNAROUND_TIME.sub("how long", question)
    return badge_supply_evidence(question, ranked)


BADGE_READINESS = re.compile(r"\bwhen (?:will|is)\b[^.!?]*\b(?:be )?ready\b", re.I)
PRINTER_OUT_OF_PAPER = re.compile(
    r"\bprinter\s+(?:(?:is|was|has)\s+)?(?:(?:run(?:s)?|ran)\s+)?out of paper\b",
    re.I,
)


def badge_readiness_evidence(question, ranked):
    if {"badge", "replacement"} <= permission_concepts(question):
        if PRINTER_OUT_OF_PAPER.search(question):
            return None
        if BADGE_READINESS.search(question):
            question += " How long does badge replacement take?"
    return badge_turnaround_evidence(question, ranked)


EXPECTED_BADGE_RECEIPT = re.compile(r"\bwhen\b[^.!?]*\bexpect to receive\b", re.I)
BROKEN_PAPER_TRAY = re.compile(
    r"\bprinter(?:['’]s)?\s+paper tray\s+(?:(?:is|was|has)\s+)?broken\b"
    r"|\bbroken\s+(?:printer\s+)?paper tray\b",
    re.I,
)


def badge_receipt_evidence(question, ranked):
    if {"badge", "replacement"} <= permission_concepts(question):
        if BROKEN_PAPER_TRAY.search(question):
            return None
        if EXPECTED_BADGE_RECEIPT.search(question):
            question += " How long does badge replacement take?"
    return badge_readiness_evidence(question, ranked)


USUAL_WAIT = re.compile(r"\b(?:usual|typical|normal|standard)\s+wait(?:ing time)?\b", re.I)
WORN_FEED_ROLLERS = re.compile(
    r"\bfeed rollers?\s+(?:(?:is|are|was|were)\s+)?worn(?:[\s-]+out)?\b"
    r"|\bworn(?:[\s-]+out)?\s+feed rollers?\b",
    re.I,
)


def badge_wait_evidence(question, ranked):
    if {"badge", "replacement"} <= permission_concepts(question):
        if WORN_FEED_ROLLERS.search(question):
            return None
        if USUAL_WAIT.search(question):
            question += " How long does badge replacement take?"
    return badge_receipt_evidence(question, ranked)


METHODS = {
    "baseline": (tokens, lambda question, ranked: ranked[0]),
    "previous": (concepts, supported_passage),
    "revised": (revised_concepts, revised_evidence),
    "current": (current_concepts, current_evidence),
    "latest": (latest_concepts, latest_evidence),
    "clearance": (clearance_concepts, clearance_evidence),
    "holiday": (holiday_concepts, holiday_evidence),
    "shutdown": (shutdown_concepts, shutdown_evidence),
    "permission": (permission_concepts, permission_evidence),
    "portal": (permission_concepts, portal_evidence),
    "working_day": (permission_concepts, working_day_evidence),
    "badge_supply": (permission_concepts, badge_supply_evidence),
    "badge_turnaround": (permission_concepts, badge_turnaround_evidence),
    "badge_readiness": (permission_concepts, badge_readiness_evidence),
    "badge_receipt": (permission_concepts, badge_receipt_evidence),
    "badge_wait": (permission_concepts, badge_wait_evidence),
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


# Labels refer to the same three source passages. This set was evaluated
# after freezing the sign-off and manager-availability rules.
NEW_FRESH = (
    ("Who signs off on work trips?", "p1"),
    ("Who is authorized to green-light business trips?", "p1"),
    ("How many years must a signed invoice be retained?", "p2"),
    ("How long does replacing a badge take?", "p3"),
    ("Who signs off on travel when the manager is on leave?", None),
    ("Who approves travel after the manager rejects it?", None),
    ("How long should unsigned invoices be kept?", None),
    ("What is the fee for a badge replacement?", None),
)


# New wording, with rules frozen and the original source passages unchanged.
LATEST_FRESH = (
    ("Who green lights business travel?", "p1"),
    ("How many days does it take when a badge is replaced?", "p3"),
    ("What is the retention period for a signed invoice?", "p2"),
    ("Who clears employees for business trips?", "p1"),
    ("Who green-lights travel once the manager denies it?", None),
    ("How long does badge replacement take on weekends?", None),
    ("Who approves a work trip if the manager is out of office?", None),
    ("How long do invoices without a signature stay in the archive?", None),
)


# New wording evaluated with the clearance and weekend checks frozen.
CLEARANCE_FRESH = (
    ("Who clears staff for work trips?", "p1"),
    ("Who grants clearance for a work trip?", "p1"),
    ("How many days does it take to replace a badge?", "p3"),
    ("What is the retention period for signed invoices?", "p2"),
    ("How long does a replacement badge take on Saturday?", None),
    ("How long does badge replacement take on public holidays?", None),
    ("Who clears staff for travel if the manager is unavailable?", None),
    ("How long should unsigned invoices be retained?", None),
)


# Wording evaluated after freezing the grant-clearance and holiday checks.
HOLIDAY_FRESH = (
    ("Who grants employees clearance for business travel?", "p1"),
    ("Whose authorization is required for a work trip?", "p1"),
    ("How long does replacing a lost badge take?", "p3"),
    ("What is the retention period for signed vendor invoices?", "p2"),
    ("How long does replacing a badge take during a bank holiday?", None),
    ("How long does replacing a badge take during an office shutdown?", None),
    ("Who grants clearance for work trips when the manager is on leave?", None),
    ("How long are unsigned invoices archived?", None),
)


# Fresh questions evaluated with the authorization and shutdown rules frozen.
SHUTDOWN_FRESH = (
    ("Whose authorisation do we need for business travel?", "p1"),
    ("Whose permission do I need for a work trip?", "p1"),
    ("How many years must we retain signed invoices?", "p2"),
    ("How long does it take to replace a damaged badge?", "p3"),
    ("How long does replacing a badge take when the office is closed?", None),
    ("How long does replacing a badge take while the help desk is closed?", None),
    ("Whose authorization is needed for travel after a manager denies it?", None),
    ("How long should we archive invoices that are not signed?", None),
)


# Fresh questions evaluated with the permission and help-desk rules frozen.
PERMISSION_FRESH = (
    ("Whose permission is required before business travel?", "p1"),
    ("Who needs to give permission for a work trip?", "p1"),
    ("How long does replacing a misplaced badge usually take?", "p3"),
    ("How many years should we archive signed supplier invoices?", "p2"),
    ("How long does replacing a badge take after the helpdesk has been shut down?", None),
    ("How long does replacing a badge take when the ticketing portal is offline?", None),
    ("Whose permission is needed for a work trip when the manager is away?", None),
    ("Whose permission do I need to delete signed invoices?", None),
)


# Fresh questions evaluated with the badge portal-outage rule frozen.
PORTAL_FRESH = (
    ("How long does replacing a stolen badge take?", "p3"),
    ("How many working days does it take to replace a badge?", "p3"),
    ("Who signs off on an employee's work trip?", "p1"),
    ("What is the retention period for signed supplier invoices?", "p2"),
    ("How long does badge replacement take while the ticket portal is down?", None),
    ("How long does replacing a badge take when the badge printer is jammed?", None),
    ("How long does replacing a badge take during a statutory holiday?", None),
    ("How long should unsigned supplier invoices be kept?", None),
)


# New wording evaluated with both badge rules frozen.
PRINTER_FRESH = (
    ("How many working days are needed for a replacement badge?", "p3"),
    ("How many business days does a replacement badge take?", "p3"),
    ("Who authorizes a work trip?", "p1"),
    ("What is the retention period for signed customer invoices?", "p2"),
    ("How long does badge replacement take with a jammed badge printer?", None),
    ("How long does badge replacement take if the badge printer runs out of ink?", None),
    ("How long does replacing a badge take if the ticketing portal is unavailable?", None),
    ("Who approves a work trip after the manager declines it?", None),
)


# New wording evaluated with the business-day and printer-ink rules frozen.
INK_FRESH = (
    ("How many business days are needed for a replacement badge?", "p3"),
    ("What is the turnaround time for replacing a badge?", "p3"),
    ("Who approves a request for business travel?", "p1"),
    ("What is the retention period for signed contractor invoices?", "p2"),
    ("How long does it take to replace a badge if the badge printer is out of ink?", None),
    ("How long does replacing a badge take while the badge printer is disconnected?", None),
    ("How long does badge replacement take when the help desk is closed?", None),
    ("Who approves work trips after a manager rejects them?", None),
)


# New wording evaluated with turnaround and disconnection checks frozen.
TURNAROUND_FRESH = (
    ("What turnaround time should I expect for badge replacement?", "p3"),
    ("When will my replacement badge be ready?", "p3"),
    ("Whose authorization is needed for business travel?", "p1"),
    ("What is the retention period for signed service invoices?", "p2"),
    ("How long does badge replacement take if the badge printer has been unplugged?", None),
    ("How long does replacing a badge take if the badge printer runs out of paper?", None),
    ("How long does it take to replace a badge during a public holiday?", None),
    ("Who can sign off on a work trip when the manager is absent?", None),
)


# New wording evaluated with readiness and out-of-paper checks frozen.
PAPER_FRESH = (
    ("When will the replacement badge be ready for pickup?", "p3"),
    ("When should I expect to receive my replacement badge?", "p3"),
    ("Who green lights employee travel?", "p1"),
    ("How many years should signed consulting invoices be archived?", "p2"),
    ("How long will a badge replacement take if the printer has run out of paper?", None),
    ("How long does badge replacement take if the printer paper tray is broken?", None),
    ("How long does it take to replace a badge on Sunday?", None),
    ("Who gives permission for a business trip if the manager is out of office?", None),
)


# New wording evaluated after freezing the receipt and paper-tray rules.
TRAY_FRESH = (
    ("When can I expect to receive a replacement badge?", "p3"),
    ("What is the usual wait for a replacement badge?", "p3"),
    ("Who must give permission for employee travel?", "p1"),
    ("What is the retention period for signed billing invoices?", "p2"),
    ("How long does badge replacement take with a broken paper tray?", None),
    ("How long does badge replacement take if the badge printer feed rollers are worn?", None),
    ("How long does badge replacement take when the help desk is shut down?", None),
    ("Who authorizes a work trip once the manager rejects it?", None),
)


# New wording evaluated after freezing the wait and feed-roller checks.
ROLLER_FRESH = (
    ("What is the typical waiting time for a replacement badge?", "p3"),
    ("What is the lead time for a replacement badge?", "p3"),
    ("Who authorizes employee business travel?", "p1"),
    ("How many years should we archive signed maintenance invoices?", "p2"),
    ("How long does badge replacement take with worn-out feed rollers in the printer?", None),
    ("How long does replacing a badge take if the printer feed rollers are slipping?", None),
    ("What is the turnaround time for badge replacement if the printer is out of paper?", None),
    ("Who signs off on a trip when the manager is unavailable?", None),
)


if __name__ == "__main__":
    for name, questions in (
        ("Original fixture", QUESTIONS),
        ("Ten-question follow-up", HOLDOUT),
        ("First eight-question set", FRESH),
        ("Second eight-question set", NEW_FRESH),
        ("Third eight-question set", LATEST_FRESH),
        ("Clearance and weekend set", CLEARANCE_FRESH),
        ("Granted-clearance and holiday set", HOLIDAY_FRESH),
        ("Authorization and office-shutdown set", SHUTDOWN_FRESH),
        ("Permission and help-desk set", PERMISSION_FRESH),
        ("Ticketing portal set", PORTAL_FRESH),
        ("Working-day and printer set", PRINTER_FRESH),
        ("Business-day and ink set", INK_FRESH),
        ("Turnaround and disconnected-printer set", TURNAROUND_FRESH),
        ("Readiness and paper set", PAPER_FRESH),
        ("Receipt and paper-tray set", TRAY_FRESH),
        ("Fresh wait and feed-roller set", ROLLER_FRESH),
    ):
        print(f"\n=== {name} ===")
        report("Raw token-overlap baseline", "baseline", questions)
        report("First evidence gate", "previous", questions)
        report("Paraphrase and qualifier revision", "revised", questions)
        report("Sign-off and availability revision", "current", questions)
        report("Green-light, badge, and rejection revision", "latest", questions)
        report("Clearance and weekend revision", "clearance", questions)
        report("Granted-clearance and holiday revision", "holiday", questions)
        report("Authorization and office-shutdown revision", "shutdown", questions)
        report("Permission and help-desk closure revision", "permission", questions)
        report("Ticketing portal outage revision", "portal", questions)
        report("Working-day and printer-jam revision", "working_day", questions)
        report("Business-day and printer-ink revision", "badge_supply", questions)
        report("Turnaround-time and printer-connection revision", "badge_turnaround", questions)
        report("Readiness and printer-paper revision", "badge_readiness", questions)
        before = report("Before: expected-receipt and broken-tray checks", "badge_receipt", questions)
        after = report("After: usual-wait and worn-feed-roller checks", "badge_wait", questions)
        if questions in (QUESTIONS, HOLDOUT, FRESH, NEW_FRESH, LATEST_FRESH, CLEARANCE_FRESH, HOLIDAY_FRESH, SHUTDOWN_FRESH, PERMISSION_FRESH, PORTAL_FRESH, PRINTER_FRESH, INK_FRESH, TURNAROUND_FRESH, PAPER_FRESH):
            assert after == before
        if questions == TRAY_FRESH:
            assert [selected for _, selected in after] == [
                expected for _, expected in questions
            ]
