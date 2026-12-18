# Docs

The standard for what the docs at `/docs` say and how they're shaped: when something earns a group, a page or a section, what order a page's sections come in, and how a page is written. Follow it so that as the docs grow, every page still reads as though one person wrote them all. [ARCHITECTURE.md](ARCHITECTURE.md) maps where the docs' code lives; [AGENTS.md](AGENTS.md) covers the code.

## Who the docs are for

TODO(scaffold): who reads these docs, and what they're building, in a sentence or two.

They arrive from search, from a link in another page, from the quickstart, or through an LLM reading `/llms-full.txt`, so every page has to make sense to someone who lands on it cold, and every section to someone who lands on its heading from ⌘K.

The docs follow familiar reading patterns: a page list on the left, one reading column, the page's headings on the right, short sections that each answer one thing, and samples that show what comes back as well as what goes in.

## Groups, pages, sections

The sidebar has three levels, and each answers a different kind of question.

| Level | In the source | Answers |
| --- | --- | --- |
| Group | An entry in `catalog/docsNav.ts`, a PascalCase folder under `src/docs/` | One kind of question a reader brings |
| Page | A slug in its group, a folder with its Markdown and component | One thing the product names, or one job developers search for by name |
| Section | A `##` heading, listed under "On this page" and found by ⌘K | One question about that thing |

### The groups

Groups follow the reader's path: get it running, build with it, extend it, look things up. "Get started" comes first, and a "Reference" group, when there is one, stays last.

**A new group** is for a new surface a developer works with as a whole. It starts with at least three pages, all answering a question no existing group's name covers, and it goes where it falls on the reader's path. One page is never a group: it goes in the closest one.

### When a topic gets its own page

A topic gets a page when all three hold:

- **It has a name.** The product names it (a class, an endpoint, a feature) or developers search for it by name.
- **It's worth landing on.** A reader would arrive on it straight from search or a link and want just that.
- **It has enough to say.** At least two or three sections of its own.

Otherwise it's a section on the page that owns the concept it belongs to. An aside to a feature folds into that feature's section rather than standing alone.

A page that grows well past about 1,500 words is usually two topics: split it where a reader would want to land.

In a group, the page named for the group comes first and introduces it. The rest follow from the most read to the least.

### When a question gets its own section

- **A `##` answers one question.** Its heading has to stand alone, because ⌘K lists it as a result of its own, under only "Group › Page", and "On this page" lists it with no other context.
- **A `###` is for variants or consequences of the section above it.** There's no `####`: a section that needs one is two sections.
- **A section has at least a paragraph.** A single sentence belongs in its neighbour.
- **Each fact has one home.** It lives in the section of the page that owns the concept, and other pages link to that heading rather than repeating it.

## The order of a page's sections

Every page runs from the shortest working thing to the edges:

1. **The lead.**
2. **The shortest working thing:** a sample that runs.
3. **What it takes:** its fields or arguments, as a table.
4. **What you do with it:** tasks, most common first.
5. **Where it can go wrong:** failures and limits ("When the request fails", "What it won't accept").
6. **What it costs**, where it bills.
7. **What's next**, only on pages that start a path (Quickstart, a group's first page).

### Templates

**An onboarding page** (Quickstart) uses steps, one action each:

```
## Step 1: <imperative>        one action, its sample
## Step 2: <imperative>
## Step 3: <imperative>        ends with something the reader can see working
## What's next                 a link per page they'd go to next
```

**A group's first page** introduces the group:

```
## <The kinds or parts>        a table: each one, what it's for, linked to its page
## How <it> works              a numbered list, the order things happen in
## <Use it>                    steps from the first request to using it
## What's next
```

**A concept page:** the lead defines the noun ("A run is…"). It opens with the sample that makes one, then what it takes, then tasks, then edge cases.

**A reference page** is for looking things up:
- **A language's reference** opens with the full import line. A `##` groups names as the code does. Each exported name gets a `###`, one line on what it is, "See [its page]", and a `Field | Type | Default` table.
- **Errors** groups errors by when they happen, each as an `Error | When` table.

## Leads

The paragraph under the title is the page's lead, and it's also:
- the page's search description;
- its line in `llms.txt`;
- its meta description.

So it has to stand alone:

- **Length:** one paragraph of one or two sentences, about 40 words at most.
- **No links.** Code names in backticks are fine.
- **How it opens depends on the page:**
  - A concept page defines the noun first, then says what you do with it: "A run is one go of … : …"
  - A task page says what you'll do: "Install the package, set your key, and make your first request."

## Headings

- **Style:** sentence case, with no closing punctuation, no questions and no code formatting. Keep them short, six words or fewer where possible.
- **A task is an imperative:** Make a request, Handle errors, Add it.
- **Something to look up is a noun phrase:** Fields, Options, Output, Price. Or a "What…" phrase for what something takes, returns or carries: What it takes, What it returns.
- **A condition starts with "When":** When the request fails.
- **"Step N: <imperative>"** is only for steps whose order is the point.
- **A heading is also its anchor** (`#handle-errors`; an apostrophe becomes a hyphen, so "When it can't connect" is `#when-it-can-t-connect`), and other pages link to it. Before renaming one, search `src/docs` for links to it. The docs e2e test fails on any link to an anchor that's gone.

## Writing

- **Grammar:** second person, present tense, active voice. Say what happens, not what will.
- **Spelling:** British, as the rest of the site: labelled, behaviour, colour.
- **Code names:** name things as the code does, in code font.
- **Links:** link the first mention of a concept another page owns, to its heading. Links between pages are `/docs/<slug>`, with an `#anchor` where one fits.
- **Promises:** promise nothing that isn't shipped except in a NOTE ("coming soon", "a preview").
- **Product facts are never typed into a page:** prices, install commands, limits, the FAQ. They come in through placeholders (below), so the docs and the rest of the site can't disagree.

## Code samples

- **Every language, always,** in the order `md/sdkLanguages.ts` sets, with nothing between them so they share one card. A shell command that belongs to one language says so with `for=`.
- **Imports:** a concept's first sample carries the imports needed to paste and run it. Later samples of the same thing may leave them out.
- **Focus:** a sample shows the one thing its section is about, with realistic names (`look_up_order`, `conversation_id`), never `foo`.
- **Comments** mark only what the reader supplies (`# your table's id`).
- **What comes back** is shown as the app receives it: `json Result` for a payload, `text Output` for plain output.
- **Code a page shares with the site, or with other pages,** is a placeholder, never pasted.

## Tables, lists, callouts

- **Tables** are for comparing items on the same attributes.
  - The first column is the name, in code font where it's code.
  - Headers follow the existing ones: `Field | What it's for`, `Option | What it does | Default`, `Error | When`, `Field | Type | Default`.
  - Cells are fragments, with no closing full stop.
- **Numbered lists** are for a sequence.
- **Bulleted lists** are for options, or for links. A link item reads "[Page](/docs/slug): what it gives you."
- **Callouts** support the main point, never carry it:
  - NOTE for scope or a preview.
  - WARNING for a mistake that loses data or money.
  - TIP rarely.
  - At most one per section, rarely more than two per page.

## The Markdown the docs draw

Pages are Markdown. The parser draws exactly these blocks, and anything else (raw HTML, a plain quote, a nested list, a language it doesn't know) throws and fails the build.

- **Titles:** `# Title`, then the lead. Sections are `##`, sub-sections `###`.
- **Code fences** take a language (each of `md/sdkLanguages.ts`, `bash`, `json` or `text`; see `md/codeSample.ts`), then an optional tab label, then an optional `for=<language>`.
  - A tab label looks like ```` ```bash .env ```` or ```` ```text Output ````.
  - `for=` marks a shell command as belonging to one language: it wears that language's tab and logo, as in ```` ```bash Python for=python ````.
  - Fences with nothing between them share one card, a tab each.
  - Every card follows the reader's chosen language, on this page and the next.
- **Callouts** use GitHub's alerts: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`.
- **Placeholders:** a placeholder on a line of its own pulls in shared Markdown:

| Placeholder | What it brings in | From |
| --- | --- | --- |
| `{{first-request}}` | The first request, in each language | `GetStarted/Quickstart/firstRequest.ts`; also the overview's |

A new placeholder is named in `md/snippets/docsSnippets.ts`. What it's built from lives with the page or module that owns it, or in `md/snippets/` when several pages share it. Add it to the table above.

## Adding a page

1. **Decide where it goes**, using the rules above: a group, a page, or a section of a page that exists.
2. **Add its slug** in `catalog/docsNav.ts`, in its group, at its place in the reader's path. A slug is the URL in kebab case: `handle-errors`.
3. **Create its folder:** `src/docs/<Group>/<PageName>/`, holding `<pageName>.md` and `<PageName>.tsx`. Copy `GetStarted/Quickstart/Quickstart.tsx`: a page component is one line, `<MarkdownPage slug="…" />`. Anything only this page uses goes in the same folder.
4. **Register the component** in `catalog/docsPages.ts`.
5. **Write the lead**, then the sections, following the order and the template it's closest to.
6. **Link to it from where readers come from:** the group's first page, a "What's next" list, and the pages that mention it. The sidebar, the overview's page list, ⌘K, `/docs/<slug>.md` and `llms.txt` all pick it up on their own.
7. **Run the checks:**
   - `bun run check`
   - `bun run test:rules`: the page's folder, Markdown, component and registry.
   - `bun run test:e2e`: it renders, its Markdown serves, every link and anchor resolves, no layout shifts, and ⌘K finds it.

## Reviewing a docs change

- The lead stands alone, in two sentences or fewer.
- Each heading reads alone and follows the patterns above. A renamed heading has had its links updated.
- The sections follow the page's order, or its template.
- Each fact has one home, and the other pages link to it.
- Every sample is in every language.
- No product fact is typed in by hand.
