# Lesson 01A: Windows Desktop Orientation

## Lesson information

- **Stage:** 1 — Windows foundations
- **Prerequisites:** Access to a Windows 10 or Windows 11 system you own or are authorized to use
- **Estimated time:** 45–60 minutes
- **Risk level:** Low
- **Goal:** Identify the main Windows interface areas and inspect basic system information without changing configuration

## Why this matters

A power user needs a reliable mental map of the environment. Before changing settings or running administrative commands, you should know where information lives, what a normal state looks like, and how to record evidence.

This lesson is intentionally observational. Do not uninstall programs, disable services, change startup items, or modify security settings.

## What you will practice

- Recognizing the desktop, Start menu, taskbar, notification center, File Explorer, Settings, and PowerShell
- Finding basic device and Windows version information
- Inspecting a few processes and services in read-only mode
- Recording commands and observations for later lessons

## Part 1: Map the interface

Sign in to Windows and locate each item below. Record a short note about what you find.

1. **Desktop:** The main workspace. Note any icons or shortcuts, but do not delete them.
2. **Start menu:** The launcher for applications, settings, and power options.
3. **Taskbar:** The persistent bar containing running apps, pinned apps, and the notification area.
4. **Notification center:** The panel for quick settings and notifications. Its exact appearance depends on the Windows version.
5. **File Explorer:** The tool for browsing drives, folders, and files.
6. **Settings:** The main graphical interface for system, device, network, privacy, and account settings.
7. **Windows PowerShell:** A command-line environment for inspection and automation.

### Checkpoint

Without opening a search engine, point to each item and explain its purpose in one sentence.

## Part 2: Record system information

Open **Settings > System > About**. Record the following in your notes:

- Device name
- Windows edition
- Windows version
- Installed RAM
- System type

Then open Windows PowerShell from the Start menu. Run the following read-only command:

```powershell
Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber, CsName
```

Compare the output with the Settings page. The exact property values can vary by Windows version.

> **Safety note:** `Get-ComputerInfo` only reads information. If a property is blank or unavailable, record that result instead of trying random administrative commands.

## Part 3: Inspect File Explorer

Open File Explorer and locate:

- **This PC**
- **Desktop**
- **Documents**
- **Downloads**

Identify the system drive, usually `C:`. Do not move or delete system files. The objective is to understand the folder layout and recognize where your own files are stored.

### Checkpoint

Explain the difference between a drive, a folder, and a file. Give one example of each from your own system.

## Part 4: Inspect processes without changing them

In PowerShell, run:

```powershell
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, CPU
```

This lists five processes using the most CPU at the moment the command runs. CPU usage is dynamic, so running the command again may produce different results.

Answer these questions:

1. Which process appeared first?
2. Did the list change when you ran the command again?
3. Why should you avoid ending a process just because it appears in this list?

## Part 5: Inspect services without changing them

Run:

```powershell
Get-Service | Where-Object Status -eq 'Running' | Select-Object -First 10 Name, DisplayName, Status
```

This displays a small sample of running services. Services support many parts of Windows, including networking, updates, security, and hardware. Do not stop or disable a service based only on its name.

### Checkpoint

Choose one service from the output. Record its name and display name, then explain why more research is needed before changing it.

## Review and reflection

Write brief answers to these questions:

1. Which interface area was least familiar before this lesson?
2. What information did Settings and PowerShell agree on?
3. What evidence would you collect before making a system change?
4. What is one change you deliberately avoided making in this lesson?

## Command record

Add the commands from this lesson to [`../Command-Index/CUMULATIVE-COMMANDS.md`](../Command-Index/CUMULATIVE-COMMANDS.md). For each command, record its purpose and whether it only reads information.

## Completion standard

You have completed this lesson when you can:

- Navigate the main Windows interface areas
- Find basic Windows and device information
- Run the three inspection commands
- Explain why inspection comes before modification
- Record the commands and observations in the command index
