# Cyber Safety Challenge

A responsive, browser-based cyber safety activity styled to match the dark navigation bar and geometric charcoal hero banner of the supplied MCD1740 campaign webpage reference.

## Features

- A knowledge introduction screen covering phishing, password protection, malware, public Wi-Fi, social engineering, privacy and account safety.
- 8 scenario-based questions covering phishing, password security, public Wi-Fi, malware, social engineering, privacy, account security and safe browsing.
- Multiple-choice interaction with one answer per scenario.
- Immediate answer evaluation and explanatory feedback.
- Progress indicator, final score, accuracy and tailored learning advice.
- Campaign-style dark navigation bar, large geometric charcoal hero banner and centered “Cyber Attack” heading.
- Responsive navigation menu for desktop and mobile.
- Responsive layout for desktop, tablet and mobile.
- No build tools, external libraries, server or API keys required.

## Project files

```text
cyber-safety-challenge/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Run locally

1. Download or extract the project folder.
2. Open `index.html` in a modern web browser.
3. Complete the quiz and test the restart button.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new repository, for example `cyber-safety-challenge`.
2. Choose **Public** if you want the published activity to be accessible to everyone.
3. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the repository's root folder.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then click **Save**.
7. Wait for GitHub Pages to publish the site. The URL will usually look like:
   `https://YOUR-USERNAME.github.io/cyber-safety-challenge/`
8. Open that URL in a private/incognito browser window to test it.

## Embed in Google Sites

1. Open your Google Sites project.
2. Navigate to the page where the activity should appear.
3. Choose **Insert → Embed → By URL**.
4. Paste the GitHub Pages URL and insert it.
5. Resize the embedded frame, then publish the Google Site.
6. Test the published page on desktop and mobile.

## Activity flow

Visitors first review the **Knowledge Introduction** cards and three essential safety rules. They then select **I'm ready — start the challenge** to begin the quiz. After all questions, they receive a score report and can restart from the introduction screen.

## Customise the activity

Edit the `questions` array near the top of `script.js`. Each question has:
- `category`: topic label
- `icon`: scenario symbol
- `title`: short heading
- `text`: scenario description
- `answers`: three answer options
- `correct`: zero-based index of the correct answer (`0`, `1` or `2`)
- `feedback`: explanation shown after the answer is submitted

Keep the `correct` index between 0 and 2. If you add or remove questions, the question count and score update automatically.

## Educational note

This is an awareness and learning activity, not a live security test. The scenarios are fictional examples designed to teach safe online behaviour. Do not enter real passwords, personal details or payment information.
