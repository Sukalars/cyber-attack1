# Ransomware: Interactive Cyber Attack Demonstration

A safe, client-side classroom web simulation demonstrating how ransomware progresses conceptually from initial delivery through file locking and extortion, built strictly with HTML, CSS, and vanilla JavaScript.

> **Educational Safety Notice:** This demonstration contains no real malware, encryption code, ransom demands, passwords, or network payloads. No real files on your device are accessed or modified.

## Project Structure

```text
.
├── index.html   # Page layout, disclaimer banner, 5-stage stepper, cards, and footer
├── styles.css   # Black background, white Arial typography, blue theme, responsive layout
├── script.js    # Interactive 5-stage state machine, file cards, metrics, and Student Check
└── README.md    # Documentation and usage guide
```

## Key Features

- **Five-Stage Walkthrough:** Click any tab in the top progress bar or use **Next Stage →** and **Reset** to step through:
  1. **Entry** — Initial delivery via phishing emails, malicious attachments, or fake updates.
  2. **Execution** — Simulated background launch inside the active user session.
  3. **Discovery** — Scanning placeholder folders for common document and archive types.
  4. **Encryption** — Visual lock state on four simulated sample file cards (`essay.docx`, `budget.xlsx`, `slides.pptx`, `photos.zip`).
  5. **Extortion** — Conceptual classroom notice explaining attacker pressure tactics without real demands or payment links.
- **Visual Flow Nodes:** Four cards (`Entry Point`, `User Computer`, `File System`, and `Ransom Lock`) highlight progressively with a glowing blue border.
- **System Monitoring Panel:** Displays illustrative `FILES ENCRYPTED` and `SYSTEM ACCESS` percentages, an animated progress bar, and a **Why ransomware is important** summary.
- **Interactive Student Check:** Includes a multiple-choice awareness question for each stage with immediate educational feedback. Stage 1 features the question: *"What makes ransomware especially disruptive?"*
- **Use Generative AI Section:** Dedicated disclosure section (kept under 50 words) explaining how Generative AI assisted in creating the webpage.

## Design & Styling Requirements

- **Background:** Solid black (`#000000`)
- **Typography:** White (`#FFFFFF`) `Arial, Helvetica, sans-serif`
- **Colour Scheme:** Layered dark navy panels (`#081221`, `#0c1a2e`), crisp blue borders (`#1c3556`, `#5ea3ff`), vibrant blue controls (`#2d6df6`), and soft blue highlights (`#66a6ff`, `#9dc5ff`)
- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile screens with zero external dependencies.

## Use Generative AI

Generative AI assisted in designing this webpage's HTML, CSS, and JavaScript code, drafting the educational explanations for each stage, and creating the Student Check questions. All interactions remain safe client-side simulations with no real malware, network calls, or file access.

## How to Run Locally

1. Unzip the package into a folder.
2. Double-click `index.html` to open it in any modern web browser (no server, installation, or internet connection required).
3. Use the stage tabs, **Next Stage →**, **Reset**, and **Student Check** options to explore all five stages.

## Accessibility & Browser Support

- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`) and ARIA attributes (`aria-current`, `aria-live`, `role="progressbar"`).
- Works in current versions of Chrome, Edge, Firefox, and Safari.
