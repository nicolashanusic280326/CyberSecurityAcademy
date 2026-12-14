# Lesson 02C: Processes, Services, and System Information

## Lesson information

- **Stage:** 2 — PowerShell fundamentals
- **Prerequisites:** Lesson 02A
- **Estimated time:** 60 minutes
- **Risk level:** Low
- **Goal:** Inspect processes, services, and operating-system details with read-only commands

## Guided exercise

1. List processes using the most CPU:

```powershell
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Name, Id, CPU, WorkingSet64
```

2. Find a process by name:

```powershell
Get-Process -Name explorer
```

3. List running services:

```powershell
Get-Service | Where-Object Status -eq 'Running' | Select-Object -First 15 Name, DisplayName, StartType, Status
```

4. Inspect operating-system information:

```powershell
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, BuildNumber, LastBootUpTime
```

5. Compare process IDs and service names with what you can safely observe in Task Manager and Services. Do not stop or disable anything.

## Safety and verification

Process and service names can be similar to malicious software or to essential Windows components. Do not terminate a process or change a service based only on a name. Verify that you can explain why a process can run without having a corresponding Windows service.

## Review

1. What is a process ID?
2. What is the difference between a process and a service?
3. Why is read-only inspection useful before troubleshooting?

## Completion standard

You can collect process, service, and operating-system information without changing the system.
