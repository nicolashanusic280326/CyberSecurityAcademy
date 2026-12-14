# Lesson 02A: PowerShell Navigation and Command Discovery

## Lesson information

- **Stage:** 2 — PowerShell fundamentals
- **Prerequisites:** Lesson 01A
- **Estimated time:** 60 minutes
- **Risk level:** Low
- **Goal:** Navigate locations, discover commands, and read PowerShell help

## Concepts

PowerShell commands are commonly called cmdlets. `Get-Command` finds commands, `Get-Help` explains them, and `Get-Member` shows the properties and methods of an object. The current location is part of the PowerShell session; changing it does not move or delete files by itself.

## Guided exercise

1. Check the current location with `Get-Location`.
2. List the current directory with `Get-ChildItem`.
3. Change to your Documents folder:

```powershell
Set-Location (Join-Path $HOME 'Documents')
```

4. Run `Get-Location` and `Get-ChildItem` again. Explain what changed.
5. Discover commands related to processes:

```powershell
Get-Command *process* | Select-Object Name, CommandType, Source
```

6. Read examples for a command:

```powershell
Get-Help Get-ChildItem -Examples
```

7. Inspect an object's properties:

```powershell
Get-ChildItem | Select-Object -First 1 | Get-Member
```

## Safety and verification

This lesson changes only the current PowerShell location. Do not use commands whose names suggest deletion, formatting, shutdown, or credential changes until you understand them. Verify that you can explain the difference between discovering a command and running it.

## Review

1. What is the difference between `Get-Command` and `Get-Help`?
2. Why does `Get-Member` help when output looks unfamiliar?
3. Does `Set-Location` move files?

## Completion standard

You can navigate with PowerShell, find relevant commands, and use built-in help before running an unfamiliar command.
