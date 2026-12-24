# Editorial review · first pass

The figures below are provisional author assessments, not independent peer review. A working numerical test is evidence about one implementation. It cannot validate all statements in a chapter.

|Dimension / 10|math-02|eng-05|pred-10|ctrl-06|
|---|---|---|---|---|
|Mathematical correctness|8 · kernel proof and SVD check agree|8 · dense derivative checked coordinatewise|8 · fixed teacher distinguished from coupled updates|8 · finite discounted assumptions explicit|
|Completeness|5 · needs quotient spaces and basis transformations|5 · lacks full tensor tape|4 · masked Transformer not implemented|6 · lacks policy iteration analysis|
|Clarity|7 · consistent sensor example|7 · traces slot multiplicity|7 · separates context and conditioning|7 · separates reward and successor|
|Worked examples|7 · five solved with noise extension|7 · five including detachment|7 · five including collapse|7 · five including misspecification|
|Implementation|6 · full SVD only|6 · working scalar tape and independent tensor rule|4 · linear controlled experiment only|7 · explicit planner and policy solve|
|Practice relevance|6 · four tasks plus numerical cutoff|6 · shared-node mutation test|6 · frozen-teacher ablation|6 · action-gap test|
|Solution checks|5 · lab checked, exercise review pending|5 · gradient tests, proofs pending|5 · empirical four-state check only|5 · numerical solve, manual solutions pending|
|Sources|4 · textbook pointer only|5 · survey verified, primary study needed|6 · original I-JEPA source checked|4 · textbook pointer only|
|Research relevance|5 · sensor shift experiment proposed|5 · replay and gradient diagnostics|7 · controlled confound demonstrated|6 · model bias reverses policy|
|Reference utility|5 · needs notation table|5 · needs primitive rule table|5 · needs fuller comparison|6 · residual and gap bounds|

## Next work

1. Expand math-02 with quotient maps, basis changes, dual spaces and a second numerical lab. Check every solution and add separate new assessment IDs before switching the practice route.
2. Build a tensor tape with unbroadcasting and compare its gradients to a reference framework. Extend the scalar lab to non-polynomial operations.
3. Implement masked image prediction, verify teacher updates and audit the literature comparison. Keep the four-state experiment as a counterexample.
4. Extend ctrl-06 to policy iteration, tie handling and finite-horizon control. Verify action gaps and residuals over independent generated MDPs.
5. Review all four chapters again before starting subsequent batches. Each requires a fuller bibliography, substantive problem bank, new quiz and explicit rubrics. Legacy quizzes and practice remain on the existing routes. Do not infer graduate completion from legacy marks.
