# Lesson 03B: Windows Update and Driver Hygiene

## Lesson information

- **Stage:** 3 — Maintenance and recovery
- **Prerequisites:** Lesson 01C
- **Estimated time:** 45–60 minutes
- **Risk level:** Low
- **Goal:** Inspect update history and understand a conservative approach to drivers

## Concepts

Windows Update delivers security, quality, and sometimes driver updates. A driver lets Windows communicate with hardware. Newer is not automatically better; compatibility, source, and rollback options matter. Avoid unofficial update tools and activation bypasses.

## Guided exercise

1. Open **Settings > Windows Update** and inspect update status and update history. Do not install optional updates during the lesson.
2. In PowerShell, list recent installed updates:

```powershell
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10 HotFixID, Description, InstalledOn
```

3. Open **Device Manager** and inspect one device's properties and driver details. Do not update, roll back, or uninstall the driver.
4. Record the driver provider, version, and date for one device.
5. Explain when you would use the device manufacturer's official support page instead of an unofficial driver pack.

## Safety and verification

Do not install drivers from unknown sources. Do not disable updates or security controls to make an installation easier. Verify that you can explain why a driver rollback plan should exist before changing a working driver.

## Review

1. Why can a newer driver cause a regression?
2. What information helps identify a driver before changing it?
3. Why should update history be recorded during troubleshooting?

## Completion standard

You can inspect update status and driver details and explain a safe, source-controlled update approach.
