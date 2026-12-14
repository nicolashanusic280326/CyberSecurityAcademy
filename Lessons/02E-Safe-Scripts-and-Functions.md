# Lesson 02E: Safe Scripts, Variables, and Functions

## Lesson information

- **Stage:** 2 — PowerShell fundamentals
- **Prerequisites:** Lessons 02A–02D
- **Estimated time:** 75 minutes
- **Risk level:** Low
- **Goal:** Build a small read-only script that collects a system summary and explains each part

## Concepts

A variable stores a value. A function groups reusable commands. A script is a file containing commands. Good scripts state their purpose, validate inputs, avoid broad destructive operations, and explain their output.

## Guided exercise

1. In your verified `WPA-Lab` folder, create `system-summary.ps1` containing:

```powershell
[CmdletBinding()]
param()

$os = Get-CimInstance Win32_OperatingSystem

[pscustomobject]@{
    ComputerName = $env:COMPUTERNAME
    UserName     = $env:USERNAME
    CapturedAt   = Get-Date
    OperatingSystem = $os.Caption
    Version      = $os.Version
    Build        = $os.BuildNumber
}
```

2. Read the file before running it:

```powershell
Get-Content -Path (Join-Path $HOME 'Documents\WPA-Lab\system-summary.ps1')
```

3. Run the script:

```powershell
& (Join-Path $HOME 'Documents\WPA-Lab\system-summary.ps1')
```

4. Explain what each property represents and why the script does not require administrator access.

## Safety and verification

Read every script before running it. Do not run downloaded scripts just because they appear useful. Verify that this script only reads information and creates an object in the current session.

## Review

1. Why is `param()` useful even when the script has no inputs yet?
2. Why should a script be readable before execution?
3. What would you add before allowing a script to change files?

## Completion standard

You can create, inspect, run, and explain a small read-only PowerShell script.
