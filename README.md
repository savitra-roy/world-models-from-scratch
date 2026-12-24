# World Models from Scratch

[Open the interactive textbook](https://savitra-roy.github.io/world-models-from-scratch/)

## Run locally

Use Node.js 22 or newer. Run `node verify.mjs`, `node tests.mjs`, `node build.mjs`, then `node serve.mjs dist`. Open http://127.0.0.1:4173/. For the browser suite install playwright-core and its Chromium headless shell and run `node browser-tests.cjs` with the server stopped.

## Study data

The supplied World Models Codex Kit provides Mathematical Foundations, Engineering and Systems, Predictive Learning, and Reinforcement Learning and Control. The books in course.json contain chapters, exercises and exams. The curriculum, reference systems and cumulative questions are shared. See chapter extras for source pages and paper links.

Progress, notes, practice and attempts are local to this browser and origin. Use Settings to export or restore a JSON backup. Short terms and scalar answers use automated checks. Scalar tolerance is 0.000001 times the larger of 1 and the absolute expected value. Self-mark written reasoning against the supplied key. All keys and locks are inspectable. Output prediction compares stored stdout. Run notebooks separately in Python.

## Publishing

GitHub Pages serves the root of gh-pages. Rebuild with `node build.mjs` and publish the contents of dist to that branch after each change to main.
All chapters are open. Assessment results track progress. Run node index-tests.cjs with Playwright installed to verify the 64 chapter destinations, readings and KaTeX equations. The first mathematics chapter includes MIT Mathematics for Computer Science as a supplementary source.
