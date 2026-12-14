# Quiz: Lesson 05A — Scheduled Tasks and Maintenance

## Questions

1. What is the difference between a task trigger and a task action?
2. What does a task’s security context determine?
3. Why should an automated task use only the privileges it needs?
4. Why should a scheduled task log its result?
5. Why does a task that deletes files require stronger review?

## Answer Key

1. A trigger defines when the task runs; an action defines what it runs.
2. The account and permissions under which the task operates.
3. Excessive privileges increase the possible impact of a mistake or compromise.
4. Logging shows whether the task ran, what happened, and whether follow-up is needed.
5. A small path or logic error could cause irreversible data loss.
