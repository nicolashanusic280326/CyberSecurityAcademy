# Quiz: Lesson 02A — PowerShell Navigation and Discovery

## Questions

1. What is the difference between `Get-Command` and `Get-Help`?
2. What does `Get-Member` show?
3. Does `Set-Location` move or delete files?
4. How can you display examples for a PowerShell command?
5. Why should you discover and understand a command before running it?

## Answer Key

1. `Get-Command` finds commands; `Get-Help` explains their purpose and usage.
2. The properties and methods of an object passed to it.
3. No. It changes the current PowerShell location only.
4. Use `Get-Help <command> -Examples`.
5. Its name or syntax may not reveal side effects, required permissions, or destructive behavior.
