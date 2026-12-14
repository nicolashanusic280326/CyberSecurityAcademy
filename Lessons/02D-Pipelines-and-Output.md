# Lesson 02D: Pipelines, Filtering, and Output

## Lesson information

- **Stage:** 2 — PowerShell fundamentals
- **Prerequisites:** Lessons 02A–02C
- **Estimated time:** 60 minutes
- **Risk level:** Low
- **Goal:** Filter, sort, select, measure, and format objects in a PowerShell pipeline

## Concepts

The pipe character `|` passes objects from one command to the next. `Where-Object` filters, `Sort-Object` orders, `Select-Object` chooses properties or a number of results, and `Measure-Object` calculates counts or statistics.

## Guided exercise

1. Count running services:

```powershell
Get-Service | Where-Object Status -eq 'Running' | Measure-Object
```

2. Sort processes by memory use:

```powershell
Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 10 Name, Id, WorkingSet64
```

3. Display selected service properties in a table:

```powershell
Get-Service | Select-Object -First 10 Name, DisplayName, Status | Format-Table
```

4. Save the result to a text report in your lab folder after creating and verifying the folder:

```powershell
$lab = Join-Path $HOME 'Documents\WPA-Lab'
Get-Service | Select-Object -First 10 Name, Status | Out-File -FilePath (Join-Path $lab 'services.txt')
Get-Content -Path (Join-Path $lab 'services.txt')
```

5. Change the filter to find stopped services and explain how the output changed.

## Safety and verification

Pipelines can carry objects into commands that change the system. Inspect the final command in every pipeline before pressing Enter. Verify that filtering changes which objects pass through rather than changing the source data.

## Review

1. What does the pipeline operator do?
2. What is the difference between filtering and sorting?
3. Why should you inspect the last command in a pipeline carefully?

## Completion standard

You can build and explain a read-only pipeline that filters, sorts, selects, measures, formats, and saves output.
