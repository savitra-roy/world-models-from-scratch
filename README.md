# World Models from Scratch

A static, browser based companion for the supplied four volume course. It uses the records in `course.json` and the grading and gate definitions in `core.mjs`.

## Run and verify

Use Node.js 20 or newer. From this directory run `node verify.mjs`, `node tests.mjs`, then `node build.mjs`. Serve the directory with `node -e "require('http').createServer((q,s)=>{const fs=require('fs'),p=require('path');let f=p.join(process.cwd(),decodeURIComponent(q.url.split('?')[0]));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=p.join(f,'index.html');fs.readFile(f,(e,d)=>{s.statusCode=e?404:200;s.end(e?'Not found':d)})}).listen(4173)"` and open `http://localhost:4173/`.

## Data and learning state

The source schema contains four books, chapters, practice items, quizzes, exams, curriculum pages, reference systems and cumulative items. `verify.mjs` validates the supplied bundle. All learner data stays in this browser's local storage. Use Settings to export or restore a versioned JSON backup. The self-assessed written answers and all local gates are for self-study; the answer keys and browser state are inspectable. No server runs learner code.

## GitHub Pages

The workflow builds an explicit `dist/` allowlist and deploys that artifact with the official Pages actions. Set the repository's Pages source to GitHub Actions. The workflow is configured for the `main` branch. No private PDFs or personal browser state enter the build.

## Source notes

Chapter text, examples, assessment questions, solutions, notebooks, original-paper references and source credits are carried through from the supplied World Models Codex Kit. Original figure links and page references are displayed where supplied in chapter extras. The optional PDF reader is not included.
## Local preview

Run `node verify.mjs`, `node tests.mjs`, `node build.mjs`, and `node serve.mjs dist`. Open http://127.0.0.1:4173/world-models-from-scratch/. The server also serves the same build at the root.

The scalar checker requires a finite number with the expected unit. Its tolerance is 0.000001 times the larger of 1 and the magnitude of the expected value. Written explanations use the supplied reference for self-marking. Blank submissions score zero.
