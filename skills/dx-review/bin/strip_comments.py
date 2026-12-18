"""Blank the comments and docstrings of Python files, keeping every line number.

Called by strip-comments.mjs: strip_comments.py --out <dir> <file>... Prints the
number of comments and docstrings removed. Tool directives (# noqa, # type:,
# pragma, # fmt:, # pyright:, # mypy:) stay, because they change what the
tools check.
"""

import argparse
import ast
import io
import re
import sys
import tokenize
from pathlib import Path

DIRECTIVE = re.compile(r"#\s*(noqa|type:|pragma|fmt:|pyright:|mypy:|ruff:)|#!")
DOCSTRING_OWNERS = (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)


class Stripper:
    def __init__(self, out: Path) -> None:
        self._out = out
        self.removed = 0

    def strip(self, file: Path) -> None:
        text = file.read_text(encoding="utf-8")
        lines = text.splitlines(keepends=True)
        for span in self._comment_spans(text) + self._docstring_spans(text, lines):
            self._blank(lines, span)
            self.removed += 1
        self._write(file, "".join(self._trim(line) for line in lines))

    def _comment_spans(self, text: str) -> list[tuple[int, int, int, int]]:
        tokens = tokenize.generate_tokens(io.StringIO(text).readline)
        return [
            (token.start[0], token.start[1], token.end[0], token.end[1])
            for token in tokens
            if token.type == tokenize.COMMENT and not DIRECTIVE.match(token.string)
        ]

    def _docstring_spans(self, text: str, lines: list[str]) -> list[tuple[int, int, int, int]]:
        spans = []
        for node in ast.walk(ast.parse(text)):
            if not isinstance(node, DOCSTRING_OWNERS) or not node.body:
                continue
            first = node.body[0]
            if not (
                isinstance(first, ast.Expr)
                and isinstance(first.value, ast.Constant)
                and isinstance(first.value.value, str)
            ):
                continue
            assert first.end_lineno is not None and first.end_col_offset is not None
            spans.append(
                (
                    first.lineno,
                    self._char_column(lines[first.lineno - 1], first.col_offset),
                    first.end_lineno,
                    self._char_column(lines[first.end_lineno - 1], first.end_col_offset),
                )
            )
        return spans

    def _char_column(self, line: str, byte_offset: int) -> int:
        return len(line.encode("utf-8")[:byte_offset].decode("utf-8"))

    def _blank(self, lines: list[str], span: tuple[int, int, int, int]) -> None:
        start_line, start_col, end_line, end_col = span
        for number in range(start_line, end_line + 1):
            line = lines[number - 1]
            body = line.rstrip("\r\n")
            ending = line[len(body) :]
            start = start_col if number == start_line else 0
            end = end_col if number == end_line else len(body)
            lines[number - 1] = body[:start] + " " * (end - start) + body[end:] + ending

    def _trim(self, line: str) -> str:
        body = line.rstrip("\r\n")
        return body.rstrip(" \t") + line[len(body) :]

    def _write(self, file: Path, text: str) -> None:
        target = self._out / self._relative(file)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8")

    def _relative(self, file: Path) -> Path:
        resolved = file.resolve()
        try:
            return resolved.relative_to(Path.cwd())
        except ValueError:
            return resolved.relative_to(resolved.anchor)


class Main:
    def run(self, argv: list[str]) -> None:
        parser = argparse.ArgumentParser()
        parser.add_argument("--out", required=True, type=Path)
        parser.add_argument("files", nargs="+", type=Path)
        args = parser.parse_args(argv)
        stripper = Stripper(args.out)
        for file in args.files:
            stripper.strip(file)
        sys.stdout.write(f"{stripper.removed}\n")


if __name__ == "__main__":
    Main().run(sys.argv[1:])
