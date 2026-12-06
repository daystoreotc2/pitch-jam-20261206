# SUMMARY — pitch-jam-20261206

- Competition: [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) (`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`), closes 2026-12-08T16:35:00Z, $2 total (1st $0.63 down to 10th $0.02), free entry.
- Entry pitch (4 lines, 88 words, 495 chars of 800 max):

```
Rulebreaker Acres
A farming game where the rules of the farm are rewritten every morning, so the crop you mastered yesterday betrays you today.
In the first 30 seconds you read today's rule card, plant one seed, and watch it grow sideways, backwards, or into something else entirely.
Each dawn deals a new rule — gravity, seasons, even which way time flows — and your farm, your tools and your high score reset around it, so no two mornings play alike and yesterday's best trick is today's trap.
```

- Candidates drafted and measured: A "Rulebreaker Acres" (88 words / 495 chars), B "The Last Librarian" (77 / 426), C "Echo Harbor" (79 / 428). Picked A — most concrete replay hook: a daily rule card rewriting one law of the world, farm/tools/score reset around it, yesterday's best trick becomes today's trap.
- Judge: AI pairwise (z-ai/glm-5.3-flash), replayability first, then originality, clarity, buildability. Blind rounds: next round cutoff 2026-12-06T04:34:25Z.
- Program: `main.ts` writes the pitch to `/output/entry.txt`, deterministic, no network, Node 22 stdlib only. Local run verified: 4 lines, 88 words, 495 chars (+1 trailing newline), UTF-8, not whitespace-only — gate passes.

- Local HEAD: `77c224a7968a01357ca01a0de7b98b0f4fc70172` (3 commits: pitch, byte-for-byte verify fix for thinking_revised, docs). NOTE: this SUMMARY.md edit is uncommitted docs-only — the checked/submit commit is 77c224a, code-identical.

## Bundle + check

- Bundle: `~/workspace/makefun/pitch-jam-bundle.tar.gz` (239,126 bytes), sha256 `40a43acabf80c83369023cfd64569c4f1044ae249af32f275ca1455fe9676ed8`.
- Check (kit CLI, this competition's kit): **ok TRUE, 14 pass, 5 skip, 5 submission-time, 0 failed** (full JSON: `~/workspace/makefun/pitch-jam-check.json`, commit in check = 77c224a). First bundle failed only thinking_revised; fixed by the revision above, re-bundled and re-checked clean.
- Usage: `~/workspace/makefun/muse-usage-pitch-jam-20261206.jsonl` (3 rows, parent agent 17b2f82d-6559-4e83-ae14-a837a35489aa). **My own usage rows (agent 2154a8da-3b36-4f6e-98ef-66170c0e850f) are written only when this run completes — parent must re-run the muse.db SELECT for agent_ids 2154a8da-3b36-4f6e-98ef-66170c0e850f, 17b2f82d-6559-4e83-ae14-a837a35489aa, 85e3abe3-4831-44f1-8746-612244f8f47d after this turn ends, append rows to the usage file, re-bundle and re-check before submitting (established round-2 flow).**
- Bundle warnings on record: the root session 85e3abe3 was cut to the turn that started a subagent; a turn that wrote files this build read from ~/workspace/makefun/news-image-20261204 was left out because its first record predates the competition opening (thinking_in_window flag for submit-time check, same class as the radar note).

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`
