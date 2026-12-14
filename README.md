# Windows Power User Academy

A practical, safety-first curriculum for becoming confident with Windows. The course uses **Windows PowerShell** for Windows exercises and **Pop!_OS Terminal** only for host-side tasks.

This repository is designed for structured, hands-on learning rather than quick tips. Each lesson combines concepts, guided inspection, safety boundaries, verification, and review questions.

## What you will learn

- Navigate and inspect Windows without making unnecessary changes
- Use PowerShell to discover commands and collect system information
- Work safely with files, processes, services, and network information
- Plan backups, updates, recovery, and troubleshooting
- Apply account, security, privacy, and permission fundamentals
- Automate low-risk tasks and document the result

## Start here

1. Open [`ROADMAP.md`](ROADMAP.md) to see the full learning path.
2. Begin with [Lesson 01A](Lessons/01A-Windows-Desktop-Orientation.md).
3. Complete each guided exercise on a system you own or are authorized to administer.
4. Add the commands you use to [`Command-Index/CUMULATIVE-COMMANDS.md`](Command-Index/CUMULATIVE-COMMANDS.md).
5. Use the matching quiz in [`Quizzes/`](Quizzes/README.md) to review the lesson.
6. Continue only after you can meet the lesson's completion standard.

## Curriculum

| Stage | Focus | Lessons |
|---|---|---|
| 1 | Windows foundations | 01A–01E |
| 2 | PowerShell fundamentals | 02A–02E |
| 3 | Maintenance and recovery | 03A–03D |
| 4 | Security and privacy | 04A–04D |
| 5 | Automation and host integration | 05A–05C |

The repository contains **21 lessons** and **21 lesson quizzes**. The quiz collection covers Lessons 01A–05C.

## Repository contents

- [`Lessons/`](Lessons/) contains the complete lesson sequence.
- [`Quizzes/`](Quizzes/README.md) contains quizzes and answer keys.
- [`Command-Index/CUMULATIVE-COMMANDS.md`](Command-Index/CUMULATIVE-COMMANDS.md) records commands, their purpose, and whether they change the system.
- [`Templates/`](Templates/) contains reusable lesson and lab formats.
- [`ROADMAP.md`](ROADMAP.md) explains the stage order, checkpoints, and capstone.

## Learning rules

1. Complete one lesson at a time.
2. Use Pop!_OS Terminal only for host-side tasks.
3. Use Windows PowerShell for Windows exercises.
4. Avoid activation bypasses and unofficial keys.
5. Inspect before changing; back up before risky changes.
6. Never disable security, updates, or recovery blindly.
7. Record each lesson's commands in the cumulative command index.

## Recommended study routine

- Read the lesson and its safety notes before running anything.
- Perform the exercises on a virtual machine when possible.
- Record what you expected, what happened, and how you verified it.
- Take the quiz without consulting the lesson first.
- Review missed concepts before moving to the next lesson.

## Repository layout

```text
.
├── README.md
├── ROADMAP.md
├── Command-Index/
│   └── CUMULATIVE-COMMANDS.md
├── Lessons/
│   └── 01A through 05C
├── Quizzes/
│   ├── README.md
│   └── 01A through 05C quizzes
└── Templates/
    ├── LAB-TEMPLATE.md
    └── LESSON-TEMPLATE.md
```

## Safety and scope

These materials are for systems you own or are explicitly authorized to administer. Prefer a virtual machine for experiments. Do not use the material to bypass licensing, access controls, security controls, or organizational policy.

Never commit passwords, recovery keys, access tokens, personal screenshots, or other sensitive information to this repository.
