# Lesson 03D: Structured Troubleshooting

## Lesson information

- **Stage:** 3 — Maintenance and recovery
- **Prerequisites:** Lessons 01D and 03B
- **Estimated time:** 60 minutes
- **Risk level:** Low
- **Goal:** Use a repeatable method to define a problem, collect evidence, and test one change at a time

## Method

1. Define the symptom in observable terms.
2. Establish when it started and what changed.
3. Identify the scope: one app, one user, one network, or the whole device.
4. Collect read-only evidence.
5. Form one testable hypothesis.
6. Make one reversible change, or make no change yet.
7. Record the result and either keep or revert the change.

## Guided exercise

1. Choose a harmless scenario, such as an application taking unusually long to start.
2. Write a problem statement without guessing the cause.
3. Inspect recent system events:

```powershell
Get-WinEvent -LogName System -MaxEvents 20 | Select-Object TimeCreated, Id, LevelDisplayName, ProviderName
```

4. Record the operating-system version and recent boot time:

```powershell
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, LastBootUpTime
```
5. List three possible causes and one safe test for each.
6. Explain why changing several settings at once makes the result harder to interpret.

## Safety and verification

Do not use troubleshooting as a reason to disable security, delete logs, or make broad registry changes. Preserve evidence and sensitive data. Verify that every proposed test has a success condition and a rollback.

## Review

1. Why should the problem statement avoid assumed causes?
2. Why is one change at a time easier to evaluate?
3. What makes a troubleshooting step reversible?

## Completion standard

You can investigate a scenario using evidence, hypotheses, controlled tests, and documented outcomes.
