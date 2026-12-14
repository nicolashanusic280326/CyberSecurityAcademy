# Local Learning Website

This folder contains the local website for the Windows Power User Academy. The main page has three study paths:

1. **Learn** — all 21 lessons
2. **Quizzes** — the quiz questions without the answer keys
3. **Quiz Answers** — the separate answer keys

## Platform note

The website runs on Windows, macOS, and Linux with Python 3. The course exercises require Windows, so macOS and Linux users need a Windows virtual machine or a second Windows device for hands-on practice.

## Run the site

### Windows

1. Download the repository as a ZIP and extract it.
2. Double-click `START-WINDOWS.bat` in the repository root.
3. The site opens at `http://127.0.0.1:8000/site/`.

### macOS

1. Download the repository as a ZIP and extract it.
2. Double-click `START-MAC.command` in the repository root.
3. If macOS blocks it, right-click it and choose **Open**.
4. The site opens at `http://127.0.0.1:8000/site/`.

Or run it from Terminal:

```bash
chmod +x START-MAC.command
./START-MAC.command
```

### Pop!_OS or Linux

From the repository root, run:

```bash
bash START-LINUX.sh
```

Or run the server directly:

```bash
python3 site/serve.py
```

Press `Ctrl+C` in the terminal to stop the server.

## Why a local server is required

The browser fetches the Markdown lessons and quizzes from the repository. Browsers normally block those requests when `index.html` is opened directly as a file, so use one of the launchers instead of double-clicking the HTML file.

## Features

- Separate Learn, Quizzes, and Quiz Answers sections
- All 21 lessons and 21 quizzes
- Quiz pages hide the answer key
- Answer-key pages are available separately
- Completed-lesson tracking in browser storage
- Responsive layout for desktop and mobile

## Port

To use a different port:

```bash
PORT=8080 python3 site/serve.py
```
