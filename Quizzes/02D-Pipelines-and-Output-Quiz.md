# Quiz: Lesson 02D — Pipelines, Filtering, and Output

## Questions

1. What does the pipeline operator `|` do?
2. Which command filters objects in a pipeline?
3. What is the difference between sorting and selecting?
4. Which command can count objects passing through a pipeline?
5. Why should you inspect the final command in a pipeline carefully?

## Answer Key

1. It passes objects from one command to the next.
2. `Where-Object`.
3. Sorting changes order; selecting chooses properties or a limited number of objects.
4. `Measure-Object`.
5. The final command may save, remove, stop, or otherwise change something.
