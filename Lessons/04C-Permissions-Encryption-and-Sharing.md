# Lesson 04C: Permissions, Encryption, and Safe Sharing

## Lesson information

- **Stage:** 4 — Security and privacy
- **Prerequisites:** Lessons 01B and 04A
- **Estimated time:** 60 minutes
- **Risk level:** Low
- **Goal:** Understand file permissions, encryption, and the risks of sharing access too broadly

## Concepts

Permissions control who can read, write, or modify a resource. Encryption protects data from being read without the appropriate key. Sharing can involve local permissions, network permissions, links, or copies. These are different mechanisms with different risks.

## Guided exercise

1. Create or choose a harmless test file in your verified lab folder.
2. Inspect its access control list:

```powershell
Get-Acl -Path (Join-Path $HOME 'Documents\WPA-Lab\notes.txt') | Format-List
```

3. Identify the owner and the listed access rules. Do not change permissions.
4. In Settings or File Explorer, inspect whether device encryption or BitLocker is available. Do not enable, disable, or suspend it.
5. Compare sending a file as an attachment, sharing a link, and granting another account permission to a folder.
6. Write down why encryption does not replace backups or strong authentication.

## Safety and verification

Do not expose recovery keys, passwords, or personal files in screenshots. Do not grant broad access to test a share. Verify that you can explain the difference between permission to access data and protection of the stored data.

## Review

1. What does an access control list describe?
2. Why is encryption not a backup strategy?
3. Why should sharing permissions be reviewed after a project ends?

## Completion standard

You can inspect permissions and encryption availability and describe safer sharing practices.
