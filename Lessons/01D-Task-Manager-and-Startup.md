# Lesson 01D: Task Manager, Startup, and Reliability

## Lesson information

- **Stage:** 1 — Windows foundations
- **Prerequisites:** Lessons 01A and 01B
- **Estimated time:** 45–60 minutes
- **Risk level:** Low
- **Goal:** Inspect processes, startup entries, and reliability information without disabling anything

## Concepts

Task Manager shows running applications, background processes, performance, startup impact, users, and some service information. A process is a running program. Startup entries launch programs or components when a user signs in. Reliability Monitor summarizes application, Windows, and hardware events over time.

## Guided exercise

1. Open Task Manager and inspect the **Processes** tab. Identify one app, one background process, and one Windows process.
2. Open the **Performance** tab and record current CPU, memory, disk, and network activity. Explain why a single snapshot is not a diagnosis.
3. Open the **Startup apps** tab. Record two enabled entries and their publisher or command location. Do not disable them.
4. In PowerShell, run:

```powershell
Get-CimInstance Win32_StartupCommand | Select-Object Name, Command, Location, User
```

5. Open **Control Panel > Security and Maintenance > Reliability Monitor** or search for **Reliability Monitor**. Record one recent event without attempting a repair.
6. Explain what evidence you would collect before changing a startup entry.

## Safety and verification

Do not end processes, disable startup entries, or uninstall applications. Some processes are essential to Windows. Verify that you can connect a Task Manager observation with a reliability event and explain why correlation is not proof of cause.

## Review

1. Why can high CPU usage be normal?
2. What is the difference between an application and a background process?
3. Why should startup entries be researched before they are disabled?

## Completion standard

You can inspect processes, startup entries, performance, and reliability history while leaving the system unchanged.
