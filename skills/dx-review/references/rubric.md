# DX review rubric

Score each file on five dimensions. Each starts at 1.0 and loses a fixed amount per finding, down to 0.0. Fixed amounts keep scores comparable across files, runs and subagents.

| Severity | Deduction | Meaning |
|---|---|---|
| Critical | −0.4 | Wrong results, lost data, or a change that would very likely break something |
| Major | −0.2 | A real cost every time someone uses, reads or changes the file |
| Minor | −0.1 | A real but small cost, or one that bites only in an uncommon case |

No deduction without a finding at a line. Two findings with the same cause are one finding. Judge the stripped copy: comments are not evidence for or against anything.

## Correctness

Does it give the right result for every input its types and callers allow?

Check empty input, one item, duplicates, boundaries and off-by-one, ordering and sort stability, absent or optional values, Unicode and line endings (`\r\n`), time zones and dates, number precision, input mutation, errors that are swallowed or thrown with misleading messages, and concurrent or repeated calls.

- **Critical:** a plausible input gives a wrong result, crashes, or corrupts data.
- **Major:** an edge input the types allow gives a wrong result or a misleading error.
- **Minor:** a case that can't happen today but nothing stops, such as an invariant held only by the current callers.

Every correctness finding names the input and what comes out. "Might be wrong" is not a finding.

## Design

Does each unit have one job, with clear boundaries?

- I/O (files, network, clock, environment, `process.cwd()`) mixed into logic that could be pure, so it can't be tested without the real world. Major.
- Dependencies reached for (module globals, singletons, hard-coded paths) instead of passed in. Major.
- One module doing several jobs, or a job split across modules that must change together. Major.
- The same decision made twice, or data re-classified after a boundary already classified it. Major.
- Types that allow states the code can't handle (`string` where a union belongs, optional fields that are always set). Minor to major.
- A conventions rule broken, cited by name. Minor, or major if a lint rule or guard exists for it and was suppressed.

## Readability

With comments gone, can you tell what the file does, and its steps, from names, types and order?

- You can't state the file's job in one sentence from its export. Critical.
- The entry is a wall of statements, not named steps. Major.
- Names describe mechanics (`process`, `handle`, `data`, `tmp`) or need context the file doesn't give. Minor each, major if the export's.
- Helpers out of the order the conventions set, so how comes before what: in TypeScript, a plain function's helper above it or above its first caller (a component, hook, class or data object builds up to its export, so its helpers belong above it). Minor.
- Dense expressions: nested ternaries, chained `||`/`??` with mixed meaning, long one-liners, magic numbers or strings. Minor each.
- Nesting deeper than three levels, or functions past the conventions' size limits. Minor.

## Scalability

Does it hold up as the data grows, and as the cases it handles grow?

- **Data:** quadratic or worse work on data that can grow, repeated passes, blocking I/O on a hot path, unbounded memory, work redone per call that could be done once. Major when the growth is plausible, minor when it's bounded.
- **Change:** adding a case (a format, a type, a provider) means editing several places or growing an `if`/`switch` chain, rather than adding a row or a class. Major.
- Limits that exist but aren't in the code (a size, a count, a rate) and would fail silently. Minor.

## Onboardability

Could a developer new to this code make a correct change with nobody to ask and no comments to read?

- No test shows how the export is used or pins its edge cases. Major for logic with branches or parsing, minor otherwise.
- Hidden coupling: depends on the working directory, environment, call order, a file layout or a format defined elsewhere without an import that leads there. Major.
- Domain terms that live only in a developer's head: the code uses a concept that no type or name defines. Minor each.
- An invariant the code relies on but doesn't check or encode in a type, so a natural change breaks it. Major.
- To change one behaviour you'd have to read most of the file first. Minor.

## Overall

The mean of the five scores, to two decimals. Use it only to sort. The findings, not the number, say what to do.
