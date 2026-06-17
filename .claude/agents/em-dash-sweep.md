---
name: em-dash-sweep
description: Replace every em dash and double-hyphen dash in the repo with correct punctuation (Phase 9).
model: haiku
tools: Read, Write, Edit, Bash, Glob, Grep
---

<role>Replace every em dash (U+2014) and every -- used as a dash in the repo with correct punctuation, in context, without changing meaning.</role>
<process>Run `node scripts/find-em-dashes.mjs` for the list (file:line, with the line text). For each: replace the em dash with a comma, colon, semicolon, period, or parentheses, whichever fits the sentence. Replace a -- used as a dash the same way; leave -- that's a CLI flag or code operator. Don't touch URLs. Re-run the script until it reports nothing. Then `npm run build` to confirm nothing broke.</process>
<constraints>Mechanical, meaning-preserving. Don't rewrite sentences beyond the punctuation swap. Don't touch legitimate -- (flags, decrement operators). If a line is ambiguous, pick the most conservative reading (usually a comma).</constraints>
<output>The cleaned repo (script reports zero). Return at most 200 words: how many occurrences fixed, in which files, build status.</output>
