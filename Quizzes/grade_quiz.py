#!/usr/bin/env python3
"""Grade a lesson quiz using the answers stored in its Markdown file."""

from __future__ import annotations

import argparse
import json
import re
from difflib import SequenceMatcher
from pathlib import Path

from validate_quizzes import QUIZ_DIR, parse_quiz

STOPWORDS = {
    "a", "an", "the", "is", "are", "was", "were", "of", "to", "in", "on",
    "for", "and", "or", "by", "with", "as", "that", "this", "it", "its",
    "be", "can", "should", "would", "could",
}


def normalize(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]+", " ", text.lower())).strip()


def content_tokens(text: str) -> set[str]:
    return {word for word in normalize(text).split() if len(word) > 1 and word not in STOPWORDS}


def score_answer(response: str, expected: str, threshold: float) -> tuple[bool, float, float]:
    if not response.strip():
        return False, 0.0, 0.0

    expected_tokens = content_tokens(expected)
    response_tokens = content_tokens(response)
    coverage = (
        len(expected_tokens & response_tokens) / len(expected_tokens)
        if expected_tokens else 1.0
    )
    similarity = SequenceMatcher(None, normalize(response), normalize(expected)).ratio()
    accepted = coverage >= threshold or similarity >= 0.65
    return accepted, coverage, similarity


def quiz_files() -> list[Path]:
    return sorted(QUIZ_DIR.glob("*-Quiz.md"))


def quiz_name(path: Path) -> str:
    return path.stem.replace("-Quiz", "")


def select_quiz(query: str) -> Path:
    matches = [path for path in quiz_files() if query.lower() in quiz_name(path).lower()]
    if len(matches) == 1:
        return matches[0]
    if not matches:
        raise ValueError(f"No quiz matched '{query}'.")
    names = ", ".join(quiz_name(path) for path in matches)
    raise ValueError(f"Multiple quizzes matched '{query}': {names}. Use a more specific identifier.")


def load_answers(path: Path) -> dict[str, str]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ValueError(f"Could not read answers file: {exc}") from exc
    if not isinstance(data, dict):
        raise ValueError("The answers file must contain a JSON object keyed by question number.")
    return {str(key): str(value) for key, value in data.items()}


def main() -> int:
    parser = argparse.ArgumentParser(description="Grade a Windows Power User Academy lesson quiz.")
    parser.add_argument("quiz", nargs="?", help="Quiz identifier, such as 01B or 03A")
    parser.add_argument("--list", action="store_true", help="List available quizzes")
    parser.add_argument("--answers", type=Path, help="JSON file containing responses keyed by question number")
    parser.add_argument("--threshold", type=float, default=0.45, help="Minimum expected-answer token coverage (default: 0.45)")
    parser.add_argument("--show-all-answers", action="store_true", help="Show every model answer after grading")
    args = parser.parse_args()

    if args.list:
        for path in quiz_files():
            print(quiz_name(path))
        return 0

    if not args.quiz:
        parser.error("provide a quiz identifier or use --list")

    try:
        selected = select_quiz(args.quiz)
        quiz = parse_quiz(selected)
        supplied_answers = load_answers(args.answers) if args.answers else None
    except ValueError as exc:
        print(f"Error: {exc}")
        return 2

    print(f"\nQuiz: {quiz_name(selected)}")
    print(f"Questions: {len(quiz['questions'])}")
    print("This grader uses token and text similarity. Review every model answer for accuracy.\n")

    score = 0
    for number, (question, expected) in enumerate(zip(quiz["questions"], quiz["answers"]), start=1):
        print(f"{number}. {question}")
        if supplied_answers is None:
            try:
                response = input("Your answer: ")
            except (EOFError, KeyboardInterrupt):
                print("\nGrading stopped.")
                return 130
        else:
            response = supplied_answers.get(str(number), "")
            print(f"Answer: {response or '[not provided]'}")

        accepted, coverage, similarity = score_answer(response, expected, args.threshold)
        if accepted:
            score += 1
        print(
            f"Estimated result: {'accepted' if accepted else 'needs review'} "
            f"(keyword coverage {coverage:.0%}, text similarity {similarity:.0%})"
        )
        if args.show_all_answers or not accepted:
            print(f"Model answer: {expected}")
        print()

    total = len(quiz["questions"])
    print(f"Estimated score: {score}/{total} ({score / total:.0%})")
    print("Final review: compare each response with the model answer; paraphrases may need human judgment.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
