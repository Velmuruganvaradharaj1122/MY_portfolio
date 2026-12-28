const account = "Velmuruganvaradharaj1122";
export const githubProfile = `https://github.com/${account}`;

const entries = [
  {
    name: "FaceAuth", repo: "faceauth_system_mongodb", category: "Computer vision",
    lead: "Sign in with a face match and manage access by user group.",
    stack: ["Python", "Flask", "OpenCV", "MongoDB"],
    steps: ["Camera frame", "YuNet detection", "SFace matching", "User session"],
    problem: "How can a web application connect face recognition to account access?",
    approach: "OpenCV detects a face with YuNet and extracts a representation with SFace. Flask handles the login flow, while MongoDB stores account, group and session records.",
    evidence: "The repository includes the recognition logic, account workflows and MongoDB setup instructions.",
    scope: "An authentication prototype. Recognition accuracy, spoof resistance and deployment security still need independent evaluation."
  },
  {
    name: "DocNexa", repo: "-DocNexa", category: "Automation",
    lead: "Find a document, trace its revisions and move it through approval.",
    stack: ["React", "TypeScript", "Django REST", "MySQL", "OCR"],
    steps: ["Upload", "Extract text", "Search & review", "Approval"],
    problem: "Teams need to find the right version of a file and track who has reviewed it.",
    approach: "A React and TypeScript client uses Django REST APIs for document storage, version history and permissions. OCR makes scanned text searchable. Reviewers can approve or return a document.",
    evidence: "The repository documents a local, integrated prototype with search, versioning and review workflows.",
    scope: "The current implementation focuses on document processing and workflow automation. Generative AI is a future extension."
  },
  {
    name: "SpamShield", repo: "SpamShield", demo: "SpamShield/", category: "NLP", image: "spamshield",
    steps: ["SMS text", "TF-IDF features", "Spam or ham"],
    lead: "Check an incoming SMS for spam using a model trained on public messages.",
    stack: ["Python", "FastAPI", "TF-IDF", "Logistic regression"],
    problem: "How can a small text model flag suspicious SMS messages on a laptop?",
    approach: "The preparation script cleans and deduplicates the UCI SMS Spam Collection. TF-IDF turns words into numeric features, then a class-balanced logistic regression model classifies each message. Unseen vocabulary triggers manual review.",
    evidence: "97.67% accuracy on 1,032 held-out messages after training on 4,128. The local training and FastAPI tests passed.",
    scope: "The result measures a single historical split. New spam patterns can change performance, and overall accuracy can hide missed spam."
  },
  {
    name: "HouseSense", repo: "HouseSense", demo: "HouseSense/", category: "Predictive ML", image: "housesense",
    steps: ["Home features", "Random forest", "Sale price"],
    lead: "Estimate historical home sale prices from four property features.",
    stack: ["Python", "FastAPI", "Random forest", "scikit-learn"],
    problem: "How closely can a model estimate sale prices using a small set of housing characteristics?",
    approach: "A random forest regressor combines living area, overall quality, year built and garage capacity. A FastAPI endpoint validates the inputs and returns the estimated price.",
    evidence: "Mean absolute error of about $21,668 on 292 held-out Ames sales, with 1,168 training records. The local API tests passed.",
    scope: "The dataset represents historical sales in Ames, Iowa. Estimates are specific to that market and time period."
  },
  {
    name: "CodeLens", demo: "CodeLens/", category: "Developer tools", image: "codelens",
    steps: ["Python code", "AST analysis", "Readability feedback"],
    lead: "Review Python readability by parsing source code without executing it.",
    stack: ["Python", "AST", "FastAPI", "Random forest"],
    problem: "Developers need a quick way to spot code that may be difficult to read.",
    approach: "The parser counts branches and function arguments and measures indentation and line length. A random forest estimates readability, while separate rules produce suggestions.",
    evidence: "The local tests covered sample predictions and invalid syntax. Training used 640 synthetic examples with 160 held out.",
    scope: "The model learns synthetic readability thresholds. It cannot determine whether a program is correct."
  },
  {
    name: "Know You", repo: "Know_You", demo: "Know_You/", category: "Product engineering", image: "know-you",
    steps: ["Public data or CSV", "City generation", "3D exploration"],
    lead: "Explore GitHub repositories and LinkedIn connections as a 3D city.",
    stack: ["React", "TypeScript", "Three.js", "IndexedDB"],
    problem: "It can be hard to see patterns in a long list of repositories or professional connections.",
    approach: "The browser turns public GitHub data or a LinkedIn connections CSV into buildings. Repository stars change building height, forks add extensions, and connections form company districts.",
    evidence: "The public demo and repository document both city views and browser-local data storage.",
    scope: "The city is a visual interpretation of available data. A LinkedIn export or a manual connection count supplies the career view."
  },
  {
    name: "SupportSync", category: "NLP", image: "supportsync",
    steps: ["Ticket description", "Text classification", "Suggested queue"],
    lead: "Suggest a queue for a support ticket and let an agent reassign it.",
    stack: ["Python", "TF-IDF", "Logistic regression", "FastAPI"],
    problem: "Repeated ticket triage takes time away from resolving issues.",
    approach: "A text classifier suggests a queue from the ticket description. The browser stores the queue and lets the user change assignments or resolve tickets.",
    evidence: "Training and API tests passed on grouped synthetic ticket examples.",
    scope: "The model uses a limited teaching vocabulary. Queue edits stay in the browser."
  },
  {
    name: "ChurnGuard", category: "Predictive ML", image: "churnguard",
    steps: ["Account history", "Risk classification", "Retention review"],
    lead: "Explore which customer patterns can signal subscription cancellation.",
    stack: ["Python", "Random forest", "FastAPI"],
    problem: "Which accounts might benefit from a retention review?",
    approach: "A random forest classifier combines subscription length, monthly fee, complaint history and inactivity to estimate a risk category.",
    evidence: "86.25% accuracy on 160 synthetic test examples. The application tests passed.",
    scope: "The risk categories come from simulated data and do not represent calibrated probabilities."
  },
  {
    name: "VisionSort", category: "Computer vision", image: "visionsort",
    steps: ["Drawing", "Grayscale pixels", "Shape prediction"],
    lead: "Identify bottles, boxes and cans from simple silhouette drawings.",
    stack: ["Python", "Pillow", "Random forest", "FastAPI"],
    problem: "Can a compact classifier distinguish three container shapes?",
    approach: "Pillow scales a silhouette into a 20 × 20 grayscale image. A random forest classifies its pixels, with related drawing variants kept in the same data split.",
    evidence: "Training and API tests passed using 288 training drawings and 72 held-out examples.",
    scope: "The examples use three synthetic drawing templates. The model expects silhouettes on a white background."
  },
  {
    name: "FlowDesk", category: "Automation", image: "flowdesk",
    steps: ["Task complexity", "Effort model", "Estimated hours"],
    lead: "Estimate task hours while planning work on a project board.",
    stack: ["Python", "FastAPI", "Random forest"],
    problem: "How can a planning board give a consistent starting estimate for a new task?",
    approach: "A regression model uses task complexity, subtasks and dependencies to estimate hours. The user can move the task through a local workflow.",
    evidence: "Mean absolute error of 1.91 hours on the synthetic holdout. The application tests passed.",
    scope: "The model learns a simulated effort formula. Team-specific estimates would require real project history."
  },
  {
    name: "FinTrack", category: "NLP", image: "fintrack",
    steps: ["Expense import", "Category prediction", "Editable ledger"],
    lead: "Import expense descriptions and review suggested spending categories.",
    stack: ["Python", "TF-IDF", "FastAPI", "Logistic regression"],
    problem: "Manually sorting a batch of expenses can be repetitive.",
    approach: "A text classifier suggests categories for expense descriptions. An editable browser ledger lets users correct the labels and review totals.",
    evidence: "The included tests passed for training, importing examples and calculating the sample total.",
    scope: "The model uses synthetic transaction descriptions and relies on user review for unfamiliar entries."
  },
  {
    name: "QuickServe", category: "Predictive ML", image: "quickserve",
    steps: ["Recent sales", "Demand model", "Serving estimate"],
    lead: "Track kitchen orders and forecast the next day’s servings.",
    stack: ["Python", "FastAPI", "Random forest"],
    problem: "How can a kitchen plan ahead while processing today’s orders?",
    approach: "A local order board tracks preparation status. A random forest combines recent sales, the prior week and a weekend flag to estimate demand.",
    evidence: "Mean absolute error of 5.61 servings on the synthetic holdout. Application tests passed.",
    scope: "The forecast uses simulated sales. New orders update the board independently of the forecast."
  },
  {
    name: "HireIQ", category: "NLP", image: "hireiq",
    steps: ["Résumé and job", "Role and skills analysis", "Self-review"],
    lead: "Compare a résumé with a job description for personal skills review.",
    stack: ["Python", "TF-IDF", "FastAPI", "Logistic regression"],
    problem: "Applicants want to identify which skills a résumé mentions and which require further review.",
    approach: "A text classifier estimates a role category. A separate skill dictionary compares résumé and job text to identify overlapping terms.",
    evidence: "Training and API tests passed on synthetic examples, including a missing-skill check.",
    scope: "A self-review tool with a limited skills vocabulary. It cannot assess candidate suitability for hiring."
  },
  {
    name: "Chatbot AI", repo: "Chatbot_ai", demo: "Chatbot_ai/bot.html", image: "chatbot-ai", category: "Product engineering",
    steps: ["Voice or text", "Response rules", "Conversation export"],
    lead: "Use voice or text to interact with a rule-based chat assistant.",
    stack: ["JavaScript", "Web Speech API", "CSS"],
    problem: "Explore how voice input and conversation history can improve a browser chat experience.",
    approach: "The app matches input against response rules, supports theme switching and lets users export a conversation as text.",
    evidence: "The JavaScript response logic is public and the browser demo is available.",
    scope: "Replies use predefined categories. Speech recognition depends on browser support."
  },
  {
    name: "Digital Seller", repo: "Digital-seller", demo: "Digital-seller/", image: "digital-seller", category: "Product engineering",
    steps: ["Catalog filters", "Cart", "Local administration"],
    lead: "Browse a handloom saree collection and manage a local product catalog.",
    stack: ["JavaScript", "HTML", "CSS", "IndexedDB"],
    problem: "Connect the experience of browsing a shop with the day-to-day work of maintaining its catalog.",
    approach: "A responsive storefront combines product filters, a wishlist and cart with a browser-local administration dashboard.",
    evidence: "The public repository includes a working storefront demo and documented desktop and mobile previews.",
    scope: "A storefront prototype that keeps changes in browser storage and has no payment gateway."
  }
];

export const projects = entries.map((project) => ({
  ...project,
  source: project.repo ? "Existing GitHub" : "Local ML",
  github: githubProfile + "/" + (project.repo || project.name),
  preview: project.image && import.meta.env.BASE_URL + "project-previews/" + project.image + ".webp",
  live: project.demo && "https://velmuruganvaradharaj1122.github.io/" + project.demo,
}));

export const categories = [...new Set(projects.map(project => project.category))];
