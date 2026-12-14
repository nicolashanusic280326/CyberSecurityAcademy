# Lesson 04A: Accounts, Authentication, and Least Privilege

## Lesson information

- **Stage:** 4 — Security and privacy
- **Prerequisites:** Lesson 01C
- **Estimated time:** 60 minutes
- **Risk level:** Low
- **Goal:** Understand account types, authentication, and why everyday work should not use unnecessary administrative privileges

## Concepts

Authentication proves an identity. Authorization determines what that identity may do. Least privilege means using only the access needed for a task. Multi-factor authentication adds another proof beyond a password. A password manager can help create unique passwords, but its recovery process must also be protected.

## Guided exercise

1. Run `whoami` and record the current account name.
2. Inspect local accounts:

```powershell
Get-LocalUser | Select-Object Name, Enabled, LastLogon
```

3. In Settings, identify whether your account is local or Microsoft-connected and whether it has administrative rights.
4. List three tasks that require administrator approval and three that do not.
5. Review your authentication plan: unique passwords, multi-factor authentication where available, secure recovery methods, and no shared credentials.
6. Do not change passwords or account roles during this lesson.

## Safety and verification

Never place passwords, recovery codes, or authentication tokens in the repository. Verify that you can distinguish authentication from authorization and explain why an administrator account should not be used for routine browsing.

## Review

1. What is the difference between authentication and authorization?
2. Why does least privilege reduce risk?
3. Why is account recovery part of authentication planning?

## Completion standard

You can identify account types and privileges and explain a safer authentication and least-privilege approach.
