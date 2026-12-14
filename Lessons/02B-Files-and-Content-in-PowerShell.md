# Lesson 02B: Files and Content in PowerShell

## Lesson information

- **Stage:** 2 — PowerShell fundamentals
- **Prerequisites:** Lesson 02A
- **Estimated time:** 60 minutes
- **Risk level:** Low, with a controlled file-creation exercise
- **Goal:** Create, read, copy, and safely preview the removal of files inside a dedicated lab folder

## Guided exercise

1. Create a clearly named lab folder:

```powershell
$lab = Join-Path $HOME 'Documents\WPA-Lab'
New-Item -ItemType Directory -Path $lab -Force
```

2. Create and read a text file:

```powershell
Set-Content -Path (Join-Path $lab 'notes.txt') -Value 'PowerShell file lab'
Get-Content -Path (Join-Path $lab 'notes.txt')
```

3. Copy the file:

```powershell
Copy-Item -Path (Join-Path $lab 'notes.txt') -Destination (Join-Path $lab 'notes-copy.txt')
Get-ChildItem -Path $lab
```

4. Preview a removal instead of performing it:

```powershell
Remove-Item -Path (Join-Path $lab 'notes-copy.txt') -WhatIf
```

5. If you want to clean up, first display `$lab`, confirm that it is exactly your `WPA-Lab` folder, and then remove only that folder. Do not use broad wildcards.

## Safety and verification

Never run `Remove-Item` against a path you have not displayed and verified. `-WhatIf` previews an operation but does not prove that a path is correct. Verify that all created files are inside `Documents\WPA-Lab`.

## Review

1. Why is a dedicated lab folder safer than working in Documents directly?
2. What does `-WhatIf` do?
3. Why should wildcard paths be treated carefully?

## Completion standard

You can create and read a file, copy it, preview removal, and explain how to avoid deleting the wrong path.
