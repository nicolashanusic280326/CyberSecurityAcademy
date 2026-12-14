# Lesson 05C: Documentation and Safe Remote Support

## Lesson information

- **Stage:** 5 — Automation and host integration
- **Prerequisites:** Lessons 03D and 04A
- **Estimated time:** 60 minutes
- **Risk level:** Low
- **Goal:** Create a useful operations record and plan remote support with consent and privacy controls

## Concepts

Good documentation states the environment, symptom, evidence, action, result, and rollback. Remote support should begin with informed consent, a defined scope, an approved tool, and a plan for ending access. Never share passwords, one-time codes, recovery keys, or unrestricted control of a device.

## Guided exercise

1. Create a runbook section for a harmless task, such as checking free disk space.
2. Include the purpose, prerequisites, exact steps, expected result, verification, and rollback or no-change statement.
3. Collect a small system inventory:

```powershell
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, BuildNumber, LastBootUpTime
Get-Volume | Select-Object DriveLetter, FileSystemLabel, HealthStatus, SizeRemaining, Size
```

4. Redact personal information before storing or sharing the output.
5. Write a remote-support checklist covering identity verification, consent, scope, approved software, supervision, sensitive-data handling, and ending the session.
6. Review the repository for accidental secrets or personal data.

## Safety and verification

Do not install remote-control software without the device owner's consent and organizational approval. Do not allow an unverified caller to control a device. Verify that documentation can be followed without exposing credentials or private data.

## Review

1. What should a runbook record after a change?
2. Why is consent essential for remote support?
3. Which information should never be placed in a support ticket or repository?

## Completion standard

You can produce a clear runbook section and a consent-based, privacy-conscious remote-support checklist.
