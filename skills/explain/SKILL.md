---
name: explain
description: Explains how a system works with an interactive explainer, like pairing at a whiteboard. It builds one self-contained HTML page that steps through the real code stage by stage (the code on one side; the stage's name, file and what it does on the other; a clickable stage bar; autoplay; the tradeoffs and decisions where they were made), saves it under ~/Developer/explainers/<repo>/ and opens it in the browser, alongside a short answer in the terminal. Use when the user asks how a system, feature or request works or flows through the code, how its parts fit together, or why a design choice or tradeoff was made, whether in a codebase they're learning or one Claude built. Not for questions a sentence or two answers ("is this a change to AGENTS.md?", "what does this flag do?").
argument-hint: "[what to explain]"
---

# Explain

Answer a "how does this work" or "why is it built this way" question with an explainer: a page that walks the flow through the real code, one stage at a time, like someone pairing with you at a whiteboard. Each stage shows its code on the left and, on the right, its name, its file and one line on what it does, with a bar of every stage along the bottom. Prev and next step through it; play runs it like a video. Where a stage is the result of a choice, a panel says what was chosen, over what, and why.

The page is one HTML file with everything inline: no build step, no dependencies, nothing fetched.

## When to make one

- **Make one** when the answer is a flow or a structure: something passes through three or more stages across two or more files, or the question is why a system is shaped the way it is.
- **Answer in text only** when a sentence or two does it: a yes or no, one value, one line of code, one flag. Also when the user asks for text.

If it's borderline, give the short answer, and offer the explainer.

## Content and tone

Assume the viewer has no context and will only watch the video quickly once. Stick to 2-3 ideas and explain them like you're talking to a friend. Save any punchy lines for a few big moments.

So:

- **No prior knowledge.** Every stage makes sense to someone who has never opened the repo. Say what a thing is the first time it appears, in a few words. No unexplained acronyms or internal nicknames.
- **One quick pass.** Each stage has to land on first sight: one line for what it does, a sentence more only when needed, a few lines of code lit up. If a stage needs a second look, it's two stages or too much detail.
- **2 or 3 ideas.** Decide them before writing any stage: the things the viewer should leave knowing. They open the page, and every stage serves one of them. Detail that serves none is cut.
- **Like talking to a friend.** Plain, spoken words: "this is where…", "it hands the call to…". No marketing, no jargon you wouldn't say out loud.
- **Punchy lines, rarely.** A stage's `moment` is for the few big turns (where the flow splits, where the clever part is), at most three in an explainer. Everywhere else, plain.

## 1. Read the real code

Trace the flow from where it starts to where it ends, in the code, not from memory: open each file, follow each call, and note the file and line range of each step. Use the code's own names.

For "why" questions, find the evidence: comments and docstrings, `ARCHITECTURE.md` and other docs, design notes, tests that pin the behaviour, and commit messages (`git log -L <start>,<end>:<file>`, `git log -S <name>`). A decision states where its reasoning comes from. When the code shows the choice but nothing says why, say so: `"source": "inferred from the code"`.

## 2. Choose the ideas, then the stages

1. Write the 2 or 3 ideas.
2. Pick the stages: each one a place where the thing flowing through changes hands or changes shape. 2 to 12 of them, usually 4 to 8, in the order the code runs them. Name each as the code does (`Loop`, `ToolDispatch`, `linker`).
3. Where the flow splits (a server call or a client call), give the split its own stage, and name both branches in it. Follow one branch on, and say in a sentence where the other rejoins.

## 3. Write the stage list

Write it as JSON, as `references/format.md` (in this skill's folder) describes. Read that file first. For each stage:

- **`does`:** one line, verb first, saying what it does to the thing flowing through: "points each node to its parent", "turns the model's stream into events".
- **`code.lines`:** the tightest range that shows the stage doing it. A whole function if it's short, else the part that does the work. The script reads the lines from the file, so the code on the page is always the code in the repo.
- **`code.focus`:** the few lines that do the stage's job. **`notes`:** at most three, only for what the code can't say at a glance. **`arrows`:** a hop within the lines shown.
- **`decisions`:** only at stages where a real choice was made, and only ones that serve the ideas.

## 4. Build it and open it

Write the stage list to a temporary file, then from the repo's root:

```bash
node <this skill's folder>/bin/explain.mjs --data <stages.json>
```

It reads each stage's code from the repo, stamps the commit, writes `~/Developer/explainers/<repo>/<topic>.html` with the stage list beside it as `<topic>.json`, and opens the page in the browser. If it reports problems, fix the stage list and run it again. `--no-open` skips the browser.

The page lives outside the repo. Copy it into the repo only when the user asks (to attach to a PR, or to keep under `docs/`): it's one file and needs nothing else.

## 5. Answer in the terminal too

Alongside the page, give a short answer in text, a few lines in the same friendly voice: the flow as a chain of stages (`Runner → Loop → … → RunFinished`), the 2 or 3 ideas, and the page's path. Then invite follow-up questions.

## Follow-ups

Answer follow-ups in the terminal, pointing at stages by name. When a follow-up deserves its own walk-through (one stage in depth, a different path through the system), make a new explainer with its own topic. When it corrects or extends this one, edit `<topic>.json` beside the page and run the script on it again: the page is rewritten in place, so a browser refresh shows it.

## Out of scope

Rendered video (Remotion, ffmpeg) isn't built yet. If the user asks for a video, say so, and point them to play: it runs the explainer stage by stage, like one.
