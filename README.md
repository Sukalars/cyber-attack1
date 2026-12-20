# Ransomware: Interactive Cyber Attack Demonstration

**Theme:** *Ransomware: A form of malware that locks or encrypts files, demanding a financial payment to restore access.*

## Overview
This interactive web application is a **safe, browser-based classroom simulation** showing how a ransomware attack progresses step by step—from initial delivery to file encryption and payment demand.

It runs completely inside the browser using HTML, CSS, and JavaScript. **No real malware, encryption code, ransom demands, passwords, or network payloads are included, and no real files are ever accessed or changed.**

## Features
- **5-Stage Interactive Progression:** Step through **1. Entry**, **2. Execution**, **3. Discovery**, **4. Encryption**, and **5. Extortion** using the top navigation tabs, the flow cards, or the **Reset** / **Next Stage →** / **Restart ↻** buttons.
- **Visual Attack Flow:** Four interactive cards illustrate how an attack moves from **Entry Point** → **User Computer** → **File System** → **Ransom Lock**.
- **Simulated File Status Strip:** Shows sample documents transitioning from accessible to scanned and locked (`.locked`) purely as mock text in the browser.
- **System Monitoring Panel:** Displays illustrative percentages for encrypted files and system access alongside a blue progress bar and **Why ransomware is important** summary points.
- **Student Check:** Interactive multiple-choice check matching the classroom demonstration template, with instant visual feedback.

## Project Structure
- `index.html` — Main HTML structure for the 5-stage classroom demonstration.
- `styles.css` — Black background, white Arial typography, and shades-of-blue responsive styling.
- `script.js` — Client-side stage controller, monitoring updates, simulated file states, and Student Check logic.
- `README.md` — Overview, local viewing instructions, and GitHub Pages publishing guide.

## Important: Viewing Locally
If you double-click `index.html` **directly inside the `.zip` viewer**, Windows/macOS opens only `index.html` in a temporary folder without `styles.css` or `script.js`, making the page appear plain white with no layout.

To view the full styled simulation on your computer:
1. Right-click `ransomware-classroom-simulator.zip` and choose **Extract All...** (Windows) or double-click the `.zip` to extract the folder (macOS).
2. Open the extracted folder and make sure all four files (`index.html`, `styles.css`, `script.js`, `README.md`) sit together in the **same folder**.
3. Double-click `index.html` in that extracted folder.

## How to Publish on GitHub Pages
1. Create a new public repository on GitHub (for example, `ransomware-simulation`).
2. Extract this ZIP file first, then upload all four files (`README.md`, `index.html`, `script.js`, `styles.css`) directly to the **root** of your repository (not inside a zip file).
3. Commit the files to the `main` branch.
4. Go to **Settings → Pages** in the repository.
5. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish. Your live URL will appear at the top of the Pages settings page (for example: `https://<your-username>.github.io/<repo-name>/`).
