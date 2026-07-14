# VSTEP Reading Practice Test 4

A static HTML/CSS/JavaScript web app for practising **VSTEP Reading Test 4**.

## Main features

- Split-screen reading interface:
  - Left: reading passage
  - Right: multiple-choice questions
- 4 passages and 40 questions
- 60-minute countdown timer for the whole test
- Sentence highlighting in the reading pane
- Font-size controls for the reading text
- Answers, timer and highlights saved with `localStorage`
- Passage scoring and total score out of 40
- Correct answers and Vietnamese explanations
- Teacher Guide dialog
- Responsive layout for desktop, tablet and mobile
- GitHub Pages ready: no framework, package manager or build step

## File structure

```text
vstep-reading-test-4/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

Open `index.html` in a modern browser.

## Publish on GitHub Pages

1. Create a GitHub repository.
2. Upload all four files to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Select the `main` branch and `/root` folder.
6. Save the settings.

## Customisation

- Change the whole-test time in `TEST_SECONDS` in `script.js`.
- Edit the `passages` array in `script.js` to update passages, questions, answers or explanations.
- Edit `style.css` to adjust the visual design.

## Copyright

© Center for Foreign Languages - Can Tho University
