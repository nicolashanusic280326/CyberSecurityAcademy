# Automated Quiz Grading

The grading tools require Python 3.9 or newer and use only the Python standard library.

## Validate all quizzes

From the repository root:

```bash
python Quizzes/validate_quizzes.py
```

This checks that every `*-Quiz.md` file contains five sequentially numbered questions and five matching answers.

## List available quizzes

```bash
python Quizzes/grade_quiz.py --list
```

## Grade one quiz interactively

Use the lesson identifier or a unique part of the quiz filename:

```bash
python Quizzes/grade_quiz.py 01B
```

For each question, type an answer and press Enter. The script reports an estimated result, keyword coverage, text similarity, and the model answer when review is needed.

## Grade from a JSON answer file

Create a file such as `answers-01B.json`:

```json
{
  "1": "A drive provides storage, a folder groups items, and a file contains data.",
  "2": "notes is the file name and .txt is the extension.",
  "3": "They may use different units or rounding.",
  "4": "Verifying the path reduces the risk of changing the wrong item.",
  "5": "No. An extension does not prove the file contents."
}
```

Then run:

```bash
python Quizzes/grade_quiz.py 01B --answers answers-01B.json
```

Missing numbered responses are treated as unanswered.

## Scoring model

The grader uses a lightweight combination of expected-answer keyword coverage and text similarity. It is intended for fast practice and structural checks, not authoritative assessment. A valid paraphrase can receive a low estimate, and a partially correct response can receive a high estimate. Review the model answers when the result says **needs review**.

Use `--show-all-answers` to display every model answer after grading and `--threshold` to change the default keyword-coverage threshold:

```bash
python Quizzes/grade_quiz.py 03A --threshold 0.35 --show-all-answers
```

## Safety

Do not change security settings, stop services, disable processes, or perform destructive recovery actions while answering quiz questions.
