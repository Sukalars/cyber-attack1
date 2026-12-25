# Ransomware: Interactive Cyber Attack Demonstration

A safe, client-side classroom web simulation matching the provided **Ransomware: Interactive Cyber Attack Demonstration** interface screenshots, built with HTML, CSS, and vanilla JavaScript.

> **Educational simulation:** This demonstration contains no real malware, encryption code, ransom demands, passwords, or network payloads. No real files on your device are accessed or modified. Generative AI assisted in creating this webpage; all content is for educational illustration only and should be verified independently.

## Project Structure

```text
.
├── index.html   # Interface markup, disclaimer banner, 5-stage stepper, cards, Use Generative AI, and footer
├── styles.css   # Solid black background, white Arial typography, and screenshot-matched blue palette
├── script.js    # Interactive 5-stage navigation, simulated file labels, monitoring metrics, and Student Check
└── README.md    # Documentation and local run guide
```

## Theme & Design Specifications

- **Theme:** Ransomware: Interactive Cyber Attack Demonstration
- **Background:** Solid black (`#000000`)
- **Typography:** White (`#FFFFFF`) `Arial, Helvetica, sans-serif`
- **Colour Scheme:**
  - Panels: `#070f1c` | Stepper track: `#060f1d` | Cards & disclaimer banner: `#0d182c`
  - Disclaimer stripe & active node border: `#72b5df` | Stepper subtitles: `#85a5ca`
  - Active node icon & `Student Check` badge: `#2a4dd0` | `Next Stage →` button: `#3662e3` | `Reset` button: `#132342`
  - `SIMULATED SAMPLE FILES` inset background: `#000000` | Heading label: `#7b9dcf`
  - Footer rule: `#1d3156` | Footer text: `#9dc4f8`
- **Layout:** Two-column desktop grid (`1.54fr : 1fr`, `16px` gap) that collapses responsively on tablet and mobile viewports.

## Interface Content

- **Header & Disclaimer:** `Ransomware: Interactive Cyber Attack Demonstration`, subtitle, and blue-accented `Educational simulation` banner.
- **Stage Stepper:** `1. Entry`, `2. Execution`, `3. Discovery`, `4. Encryption`, `5. Extortion`.
- **Stage 1 Panel:** Four flow node cards (`Entry Point`, `User Computer`, `File System`, `Ransom Lock`), `SIMULATED SAMPLE FILES` (`essay.docx`, `budget.xlsx`, `slides.pptx`, `photos.zip`), `What is happening?` card, plus `Reset` and `Next Stage →` buttons.
- **Sidebar:** `System Monitoring` (`FILES ENCRYPTED`, `SYSTEM ACCESS`, illustrative progress bar, `Why ransomware is important` bullets) and `Student Check` interactive quiz card.
- **Use Generative AI:** Concise disclosure section placed above the footer (under 50 words).
- **Footer:** `Safe classroom simulation • Theme: Ransomware: Interactive Cyber Attack Demonstration • Client-side demonstration only.`

## Use Generative AI

Generative AI was used to format this webpage's HTML, CSS, and JavaScript code and draft the accompanying README.md based on the provided interface screenshots. All interactions remain safe client-side simulations with no real malware, network calls, or file access.

## How to Run Locally

1. Unzip the package into a folder.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari). No server or internet connection is required.
