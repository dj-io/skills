# The stage list

`bin/explain.mjs` reads one JSON file. Everything the page shows comes from it, except the code, which the script reads from the repo at the lines you name.

```json
{
  "title": "How a run flows through grit-sdk",
  "question": "How does a run get from Runner.run to RunFinished?",
  "topic": "run-flow",
  "ideas": [
    "A run is one loop: ask the model, run the tools it asked for, repeat until it asks for none.",
    "Tools run in two places: on the server inside the loop, or in your app while the loop waits.",
    "Every event is stamped with a label on its way out, so a UI shows progress without knowing the tools."
  ],
  "summary": "Optional: a sentence or two shown on the overview beside the ideas.",
  "stages": [
    {
      "name": "Runner",
      "file": "src/grit_sdk/runner.py",
      "does": "starts a run and hands it to the loop",
      "detail": "Optional: one or two plain sentences more.",
      "moment": "Optional: a punchy line, for a few big moments only.",
      "code": {
        "lines": [24, 41],
        "focus": [[29, 34]],
        "notes": [{ "line": 31, "text": "One runner can't hold the same run_id twice." }],
        "arrows": [{ "from": 31, "to": 38, "label": "registers" }]
      },
      "decisions": [
        {
          "title": "The runner owns the bridge",
          "chose": "one ClientToolBridge per runner, shared by its runs",
          "over": "a bridge per run",
          "because": "a client submits a tool result by run id, so one place has to know every live run",
          "source": "the docstring on ClientToolBridge"
        }
      ]
    }
  ]
}
```

| Field | Required | Rules |
| --- | --- | --- |
| `title` | yes | What the explainer shows, as a plain sentence. |
| `question` | no | The user's question, as they asked it. Shown on the overview. |
| `topic` | no | The file name, in kebab case. Defaults to the title, slugged. Reuse it to overwrite an earlier explainer of the same thing. |
| `repo` | no | Defaults to the repo folder's name. |
| `ideas` | yes | 2 or 3. The things the viewer should leave knowing, each one plain sentence. The overview shows them before stage 1. |
| `summary` | no | A sentence or two on the overview. |
| `stages` | yes | 2 to 12, in the order the flow runs. |
| `stages[].name` | yes | The code's own name for the stage: the class, function or module. |
| `stages[].file` | yes | The stage's file, relative to the repo root. |
| `stages[].does` | yes | One line, at most 140 characters: what it does to the thing flowing through, verb first ("points each node to its parent"). |
| `stages[].detail` | no | One or two sentences more, only when `does` can't carry it. |
| `stages[].moment` | no | A punchy line, shown large. At most 3 in an explainer. |
| `stages[].code.file` | no | When the code shown lives in another file than the stage's. |
| `stages[].code.lines` | yes, with `code` | `[first, last]`, 1-based and inclusive, at most 80 lines. The script reads them from the file. |
| `stages[].code.focus` | no | `[[first, last], ...]`: the lines that do the stage's work. The rest dim. With none, every line is lit. |
| `stages[].code.notes` | no | `[{ "line", "text" }]`, at most 3: a callout under that line. |
| `stages[].code.arrows` | no | `[{ "from", "to", "label" }]`: a hop within the lines shown (a call to the line it lands on, a value to where it's read). |
| `stages[].decisions` | no | Only where a real choice was made. Each has `title`, `chose`, `because`, and optionally `over` (what was passed up) and `source` (where the reasoning comes from: a comment, a doc, a commit, or "inferred from the code"). |

A stage with no `code` (a call out to another service) shows its name, file and line without code.

The script checks all of this, reports every problem at once, and writes nothing until they're fixed. It dedents the lines it reads, so the code starts at the left edge with its real line numbers.
