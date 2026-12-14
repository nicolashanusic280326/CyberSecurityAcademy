# Lesson 05A: Scheduled Tasks and Repeatable Maintenance

## Lesson information

- **Stage:** 5 — Automation and host integration
- **Prerequisites:** Lesson 02E
- **Estimated time:** 60 minutes
- **Risk level:** Low; inspection and design only
- **Goal:** Understand scheduled-task components and design a safe, reversible maintenance task

## Concepts

Task Scheduler can run a program or script when a trigger occurs. A task has a trigger, action, conditions, and a security context. Automation should be predictable, logged, and easy to pause. A recurring task should not hide failures or require unnecessary administrator rights.

## Guided exercise

1. Open Task Scheduler and inspect the Task Scheduler Library without changing any task.
2. In PowerShell, list a few tasks:

```powershell
Get-ScheduledTask | Select-Object -First 10 TaskName, State, TaskPath
```

3. Choose one task and identify its trigger, action, and account context. Do not run, disable, or edit it.
4. Design, but do not create, a low-risk task that writes a timestamped health note to your own lab folder.
5. Write the task's purpose, trigger, action, output location, failure handling, and rollback procedure.
6. Explain why a task that deletes files or changes security settings should require stronger review.

## Safety and verification

Do not modify existing scheduled tasks. Verify that a proposed automation runs under the least privilege needed, writes only to an intended location, and can be disabled without affecting unrelated work.

## Review

1. What is the difference between a trigger and an action?
2. Why should an automated task log its result?
3. Why should a task use a limited account context when possible?

## Completion standard

You can inspect scheduled tasks and produce a safe design with verification and rollback steps.
