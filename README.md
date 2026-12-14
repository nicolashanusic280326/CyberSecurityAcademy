# Windows Power User Academy

A practical, safety-first learning path for becoming a confident Windows power user. Host-side preparation and recovery tasks are performed in Pop!_OS Terminal; Windows exercises use Windows PowerShell.

Start with [`ROADMAP.md`](ROADMAP.md) and [Lesson 01A](Lessons/01A-Windows-Desktop-Orientation.md).

## Curriculum contents

- Twenty lessons across five stages: Windows foundations, PowerShell, maintenance and recovery, security and privacy, and automation
- A cumulative command index
- Reusable lesson and lab templates

## Learning rules

1. Complete one lesson at a time.
2. Use Pop!_OS Terminal only for host-side tasks.
3. Use Windows PowerShell for Windows exercises.
4. Avoid activation bypasses and unofficial keys.
5. Inspect before changing; back up before risky changes.
6. Never disable security, updates, or recovery blindly.
7. Add each lesson's commands to [`Command-Index/CUMULATIVE-COMMANDS.md`](Command-Index/CUMULATIVE-COMMANDS.md).

## Suggested workflow

1. Read the roadmap and choose the next incomplete lesson.
2. Review the lesson's safety notes and prerequisites.
3. Complete the guided exercises on a system you own or are authorized to administer.
4. Record commands and observations in the command index.
5. Review the checkpoint before moving on.

## Repository map

```text
.
├── README.md
├── ROADMAP.md
├── Command-Index/
│   └── CUMULATIVE-COMMANDS.md
├── Lessons/
│   ├── 01A-Windows-Desktop-Orientation.md
│   ├── 01B-Files-Folders-and-Storage.md
│   ├── 01C-Settings-Accounts-and-Updates.md
│   ├── 01D-Task-Manager-and-Startup.md
│   ├── 01E-Network-and-Connectivity-Basics.md
│   ├── 02A-PowerShell-Navigation-and-Discovery.md
│   ├── 02B-Files-and-Content-in-PowerShell.md
│   ├── 02C-Processes-Services-and-System-Information.md
│   ├── 02D-Pipelines-and-Output.md
│   ├── 02E-Safe-Scripts-and-Functions.md
│   ├── 03A-Backups-and-Restore-Planning.md
│   ├── 03B-Windows-Update-and-Driver-Hygiene.md
│   ├── 03C-Recovery-Options-and-Rescue-Media.md
│   ├── 03D-Structured-Troubleshooting.md
│   ├── 04A-Accounts-Authentication-and-Least-Privilege.md
│   ├── 04B-Defender-and-Firewall-Fundamentals.md
│   ├── 04C-Permissions-Encryption-and-Sharing.md
│   ├── 04D-Privacy-and-Data-Minimization.md
│   ├── 05A-Scheduled-Tasks-and-Maintenance.md
│   ├── 05B-PopOS-Host-Side-Preparation.md
│   └── 05C-Documentation-and-Safe-Remote-Support.md
└── Templates/
    ├── LAB-TEMPLATE.md
    └── LESSON-TEMPLATE.md
```

## Safety and scope

These materials are for systems you own or are explicitly authorized to administer. Prefer a virtual machine for experiments. Do not use the material to bypass licensing, access controls, or organizational policy.
