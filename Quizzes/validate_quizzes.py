#!/usr/bin/env python3
"""Validate the structure of every quiz Markdown file."""

from __future__ import annotations

import re
from pathlib import Path

QUIZ_DIR = Path(__file__).resolve().parent


def parse_numbered(section: str, label: str) -> list[str]:
    entries: list[str] = []
    current_number: int | None = None
    current_lines: list[str] = []

    for raw_line in section.splitlines():
        match = re.match(r"^\s*(\d+)\.\s+(.*\S)\s*$", raw_line)
        if match:
            if current_number is not None:
                entries.append(" ".join(current_lines).strip())
            current_number = int(match.group(1))
            if current_number != len(entries) + 1:
                raise ValueError(f"{label} numbering is not sequential near item {current_number}.")
            current_lines = [match.group(2)]
        elif current_number is not None and raw_line.strip():
            current_lines.append(raw_line.strip())

    if current_number is not None:
        entries.append(" ".join(current_lines).strip())
    return entries


def parse_quiz(path: Path) -> dict[str, object]:
    text = path.read_text(encoding="utf-8")
    if "## Questions" not in text or "## Answer Key" not in text:
        raise ValueError(f"{path.name} must contain Questions and Answer Key sections.")

    after_questions = text.split("## Questions", 1)[1]
    question_section, answer_section = after_questions.split("## Answer Key", 1)
    questions = parse_numbered(question_section, f"{path.name} questions")
    answers = parse_numbered(answer_section, f"{path.name} answers")

    if len(questions) != 5:
        raise ValueError(f"{path.name} has {len(questions)} questions; expected 5.")
    if len(answers) != 5:
        raise ValueError(f"{path.name} has {len(answers)} answers; expected 5.")
    if any(not item for item in questions + answers):
        raise ValueError(f"{path.name} contains an empty question or answer.")

    return {"questions": questions, "answers": answers}


def main() -> int:
    quizzes = sorted(QUIZ_DIR.glob("*-Quiz.md"))
    if not quizzes:
        print("No quiz files found.")
        return 1

    errors: list[str] = []
    for path in quizzes:
        try:
            parse_quiz(path)
        except (OSError, ValueError) as exc:
            errors.append(str(exc))

    if errors:
        print("Quiz validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Validated {len(quizzes)} quizzes: 5 questions and 5 answers each.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
