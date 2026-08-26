# 📄 ResumeTailor — Chrome Extension (Manifest V3)

> Maintain a master resume profile and generate job-specific tailored LaTeX resumes (`.tex`) using deterministic bullet ranking and multi-provider AI refinement.

![Manifest V3](https://img.shields.io/badge/Manifest-V3-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![LaTeX](https://img.shields.io/badge/LaTeX-Overleaf-008080)

---

## 🌟 Key Features

- **Master Profile Repository**: Maintain your complete history of work experiences, projects, education, skills, and achievements locally (`chrome.storage.local`).
- **DOM Job Extraction**: Automatically extracts Job Title, Company, and full Job Description from **LinkedIn** and **Greenhouse** job pages with an injected floating action button.
- **Deterministic Selection Engine**: Code-driven scoring engine (`selectBullets`) ranks experiences, projects, and bullets by required/preferred skill overlap, keyword density, and metrics while filtering out redundancy.
- **Top 2 Entry Filtering & Single-Page Output**: Ranks whole experiences and projects, picking only the **top 2 most relevant experiences** and **top 2 projects** to guarantee fitting on **exactly 1 page**.
- **Multi-Provider AI Tone Refine**: Integrated with **Google Gemini**, **Anthropic (Claude)**, **OpenAI (ChatGPT)**, **Groq**, **DeepSeek**, and **Custom/Ollama** endpoints for tone polishing with strict anti-hallucination guardrails.
- **LaTeX Generator**: Compiles tailored bullets into an Overleaf-ready single-page LaTeX template (`.tex`) with automated character escaping.

---

## 🚀 Installation & Setup

1. Clone or download this repository:
   ```bash
   git clone https://github.com/aksh1403/ResumeTailor.git
   ```
2. Open Google Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the `ResumeTailor` directory.

---

## 🧪 Unit Testing

Run the selection engine test suite standalone via Node:
```bash
node tests/testSelectionEngine.js
```

---

## 📄 License

MIT License. Built by [aksh1403](https://github.com/aksh1403).
