# Project status

The static build includes the supplied 64 chapters, 1,600 practice exercises, 97 assessment gates and notebooks. Run `node build.mjs` followed by `node serve.mjs dist` to preview it.

Verified with `node verify.mjs`, `node tests.mjs` and `node browser-tests.cjs` against the built project. Browser coverage includes the four first chapters at 375, 768 and 1440 pixels, a locked chapter, search, a practice draft across reload, notebook download, failure at 11/15 and a successful retake at 12/15, highlight and note persistence, recolouring and backup restoration. Browser tests require playwright-core and Chromium. The website itself has no package dependencies.

Publication is waiting on GitHub device authentication. Next verify the account, create the requested public repository, push main, enable Actions Pages and check the deployed website. No public deployment has been verified.
