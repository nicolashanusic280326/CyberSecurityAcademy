# Lesson 01C: Settings, Accounts, and Updates

## Lesson information

- **Stage:** 1 — Windows foundations
- **Prerequisites:** Lesson 01A
- **Estimated time:** 45 minutes
- **Risk level:** Low
- **Goal:** Locate account, update, notification, and device settings and record their current state

## Concepts

Windows Settings is the primary graphical place for system configuration. Account type affects what you can change. Windows Update delivers security and quality fixes. Notifications and focus settings affect interruptions but should not be confused with security controls.

## Guided exercise

1. Open **Settings > Accounts** and identify whether the signed-in account is a local account or a Microsoft account. Do not change the account type.
2. Open **Settings > Windows Update** and record whether updates are up to date, paused, or waiting for a restart.
3. Open **Settings > System > Notifications** and note the current notification state. Do not disable security-related notifications.
4. Run `winver` from the Start menu and record the Windows version and build.
5. In PowerShell, run:

```powershell
Get-LocalUser | Select-Object Name, Enabled, LastLogon
```

If the command is unavailable in your edition, use Settings instead and record that limitation.
6. Write down one setting you would change only after checking its effect and rollback path.

## Safety and verification

Do not change passwords, account types, update settings, or notification policies in this lesson. Verify your notes against the graphical Settings pages and explain the difference between an account setting and a device setting.

## Review

1. Why does account type matter before making administrative changes?
2. What should you check before pausing updates?
3. Why should you record the Windows build number when troubleshooting?

## Completion standard

You can locate essential Settings pages, identify account and update status, and record system information without changing configuration.
