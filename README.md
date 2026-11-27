# LOGICMIND AI — Intelligent Logical Reasoning & Inference Engine

**Project Title:** AI-Based Logical Reasoning Using Inference Rules  
**Category:** VTU 2022 CSE Mini Project  

LOGICMIND AI is a deterministic, symbolic AI web application that derives conclusions from propositional logic premises using formal inference rules—**Modus Ponens**, **Modus Tollens**, **Conjunction Elimination**, **Goal-Directed Conjunction Introduction**, **Disjunctive Syllogism**, and **Double Negation Elimination**—via multi-step forward chaining.

> **Important Scope Note:** LOGICMIND AI implements a strict, deterministic symbolic rule-based inference engine. It does not generate random or probabilistic guesses; every derived conclusion is provably deduced from the entered premises.

---

## Key Features

- **Premise Input & Syntax Parser:** Supports atomic propositions (`P`, `RAIN`), negation (`NOT P`, `!P`, `~P`), conjunction (`P AND Q`), disjunction (`P OR Q`), implication (`P -> Q`), and parentheses (`(P AND Q) -> R`).
- **Pre-Inference Validation:** Rejects empty inputs, malformed expressions (`P ->`), invalid operators (`<->`), duplicate inputs, and detects direct or derived contradictions (`P` vs `NOT P`).
- **Forward-Chaining Engine:** Newly derived conclusions automatically become premises for subsequent steps with loop-safe iteration limits (`maxIterations = 100`).
- **Step-by-Step Inference Trace:** Displays step number, applied rule, supporting premises, logical operation, derived conclusion, and human-readable explanation.
- **Interactive Derivation Graph (DAG):** Dynamically visualizes the reasoning flow from Original Premises → Rule Matching → Inference Engine → Derived Conclusions → Final Results.
- **Duplicate Prevention:** Uses canonical AST key comparison to ensure identical conclusions (e.g., `Q`) are never added twice.
- **Live Compulsory Test Suite:** Interactive Test Cases dashboard executing all 10 required test cases directly against the live engine, backed by Vitest.
- **Presentation / Smart TV Mode:** High-visibility larger typography toggle for classroom and Smart TV demonstrations.

---

## Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS (Responsive Dark Theme)
- **Icons:** Lucide React
- **Inference Engine:** Pure JavaScript symbolic AST parser & forward-chaining engine (`src/engine/`)
- **Testing:** Vitest

---

## Project Structure

```text
logicmind-ai/
├── .github/workflows/deploy.yml   # Automated GitHub Pages build, test & deploy
├── public/
│   ├── 404.html                   # SPA fallback redirect
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ConclusionPanel.jsx
│   │   ├── InferenceTrace.jsx
│   │   ├── Navbar.jsx
│   │   ├── PremiseInput.jsx
│   │   ├── PremiseList.jsx
│   │   ├── ReasoningGraph.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatisticsCards.jsx
│   ├── engine/
│   │   ├── compulsoryTests.js
│   │   ├── inferenceEngine.js
│   │   ├── normalizer.js
│   │   ├── parser.js
│   │   ├── rules.js
│   │   └── validator.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Dashboard.jsx
│   │   ├── History.jsx
│   │   ├── InferenceRules.jsx
│   │   ├── ReasoningWorkspace.jsx
│   │   └── TestCases.jsx
│   ├── tests/
│   │   └── inferenceEngine.test.js
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Run automated unit tests (all 10 compulsory cases + parser/validator tests)
npm test

# 3. Start local development server
npm run dev

# 4. Create production build
npm run build
```

---

## GitHub Pages Deployment Instructions

This repository is pre-configured with `.github/workflows/deploy.yml`, hash-based SPA routing (so refreshes never 404), and dynamic `VITE_BASE_PATH` resolution in `vite.config.js`.

1. **Create a new public repository on GitHub** (for example, `logicmind-ai`).
2. **Initialize Git and push the project** from inside `logicmind-ai/`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: LOGICMIND AI logical reasoning engine"
   git branch -M main
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/YOUR-REPOSITORY-NAME.git
   git push -u origin main
   ```
3. **Enable GitHub Pages via GitHub Actions:**
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. **Access your permanent public URL:**
   - Wait ~1 minute for the `Deploy LOGICMIND AI to GitHub Pages` workflow under the **Actions** tab to pass tests, build, and deploy.
   - Your site will be live at:
     `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/`
