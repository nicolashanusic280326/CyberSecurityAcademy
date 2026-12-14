# Cumulative Command Index

Record commands used in each lesson. Include enough context that you can understand the entry later without reopening the lesson.

| Date | Lesson | Command | Purpose | Changes system? | Result or notes |
|---|---|---|---|---|---|
| 2026-12-14 | 01A | `Get-ComputerInfo \| Select-Object WindowsProductName, WindowsVersion, OsBuildNumber, CsName` | Read basic Windows and device information | No |  |
| 2026-12-14 | 01A | `Get-Process \| Sort-Object CPU -Descending \| Select-Object -First 5 Name, CPU` | Show the five processes with the highest current CPU values | No |  |
| 2026-12-14 | 01A | `Get-Service \| Where-Object Status -eq 'Running' \| Select-Object -First 10 Name, DisplayName, Status` | Show a sample of running services | No |  |

## Entry guidance

- Use the date you actually ran the command.
- Mark a command as changing the system if it creates, modifies, deletes, starts, stops, enables, disables, or configures anything.
- Record errors and unexpected output instead of hiding them.
- Add a rollback or recovery note for any command that changes the system.
