# Windows Power User Academy

A practical, safety-first curriculum for becoming confident with Windows. The course uses **Windows PowerShell** for Windows exercises and **Pop!_OS Terminal** only for host-side tasks.

This repository is designed for structured, hands-on learning rather than quick tips. Each lesson combines concepts, guided inspection, safety boundaries, verification, and review questions.

## Platform requirements

The local learning website runs on Windows, macOS, and Linux with Python 3.

The course exercises themselves require Windows. If you use macOS or Linux, you need one of the following for the hands-on practice:

- A Windows virtual machine with a properly licensed Windows installation
- A second Windows device that you own or are authorized to administer

The website can be read on any supported operating system, but the practical Windows exercises should be completed on Windows.

## Run the local website

The repository includes a local learning site with three main sections:

1. **Learn** — all 21 lessons.
2. **Quizzes** — the quiz questions without the answer keys.
3. **Quiz Answers** — the separate answer keys.

### Windows

1. Download the repository as a ZIP file.
2. Extract the ZIP file.
3. Double-click **`START-WINDOWS.bat`**.
4. The site starts locally and opens in your default browser at `http://127.0.0.1:8000/site/`.

Python 3 is required. If it is not installed, the launcher displays a message with the download link.

### macOS

1. Download the repository as a ZIP file.
2. Extract the ZIP file.
3. Double-click **`START-MAC.command`**.
4. The site starts locally and opens in your default browser at `http://127.0.0.1:8000/site/`.

If macOS blocks the file, right-click it and choose **Open**. You can also run it from Terminal:

```bash
chmod +x START-MAC.command
./START-MAC.command
```

Python 3 is required. If it is not installed, the launcher displays a message with the download link.

### Pop!_OS or Linux

From the extracted repository folder, run:

```bash
bash START-LINUX.sh
```

Press `Ctrl+C` in the terminal to stop the local server.

If port `8000` is already in use, start the site on port `8080` instead:

```bash
PORT=8080 bash START-LINUX.sh
```

Then open `http://127.0.0.1:8080/site/`.

On macOS, the alternate-port command is:

```bash
PORT=8080 ./START-MAC.command
```

## What you will learn

- Navigate and inspect Windows without making unnecessary changes
- Use PowerShell to discover commands and collect system information
- Work safely with files, processes, services, and network information
- Plan backups, updates, recovery, and troubleshooting
- Apply account, security, privacy, and permission fundamentals
- Automate low-risk tasks and document the result

## Start here

1. Run the local website using the instructions above.
2. Open **Learn** and begin with Lesson 01A.
3. Use a Windows virtual machine or second Windows device for the practical exercises if your main computer runs macOS or Linux.
4. Complete each guided exercise on a system you own or are authorized to administer.
5. Add the commands you use to [`Command-Index/CUMULATIVE-COMMANDS.md`](Command-Index/CUMULATIVE-COMMANDS.md).
6. Use **Quizzes** to review each lesson, then check **Quiz Answers**.
7. Continue only after you can meet the lesson's completion standard.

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
- [`site/`](site/README.md) contains the local learning website.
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
- Perform the exercises on a Windows virtual machine or authorized Windows device.
- Record what you expected, what happened, and how you verified it.
- Take the quiz without consulting the lesson first.
- Review missed concepts before moving to the next lesson.

## Repository layout

```text
.
├── README.md
├── ROADMAP.md
├── START-WINDOWS.bat
├── START-MAC.command
├── START-LINUX.sh
├── Command-Index/
│   └── CUMULATIVE-COMMANDS.md
├── Lessons/
│   └── 01A through 05C
├── Quizzes/
│   ├── README.md
│   └── 01A through 05C quizzes
├── site/
│   ├── README.md
│   ├── index.html
│   ├── styles.css
│   ├── center-layout.css
│   ├── app.js
│   └── serve.py
└── Templates/
    ├── LAB-TEMPLATE.md
    └── LESSON-TEMPLATE.md
```

## Safety and scope

These materials are for systems you own or are explicitly authorized to administer. Prefer a virtual machine for experiments. Do not use the material to bypass licensing, access controls, security controls, or organizational policy.

Never commit passwords, recovery keys, access tokens, personal screenshots, or other sensitive information to this repository.
