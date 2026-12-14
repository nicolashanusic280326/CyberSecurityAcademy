# Lesson 01B: Files, Folders, and Storage

## Lesson information

- **Stage:** 1 — Windows foundations
- **Prerequisites:** Lesson 01A
- **Estimated time:** 45 minutes
- **Risk level:** Low
- **Goal:** Understand drives, folders, files, paths, file extensions, and available storage

## Concepts

A **drive** is a storage device or volume, such as `C:`. A **folder** groups files and other folders. A **file** contains data. A **path** describes a location, such as `C:\Users\Name\Documents\notes.txt`. The extension, such as `.txt`, often indicates the file type, but it does not guarantee what the file contains.

## Guided exercise

1. Open File Explorer and select **This PC**. Identify each drive and note whether it is fixed, removable, or network storage.
2. Open the properties of the system drive and record total, used, and free space.
3. In PowerShell, run:

```powershell
Get-Volume | Select-Object DriveLetter, FileSystemLabel, FileSystem, HealthStatus, SizeRemaining, Size
```

4. Run:

```powershell
Get-PSDrive -PSProvider FileSystem | Select-Object Name, Used, Free, Root
```

5. Compare the PowerShell output with File Explorer. Explain why the numbers can be displayed differently.
6. Browse your Documents and Downloads folders without deleting or moving anything. Identify one file and record its full path and extension.

## Safety and verification

This lesson makes no changes. Do not delete files to create free space during the exercise. Verify that you can explain the difference between a drive, volume, folder, file, and path.

## Review

1. Why should you inspect a file's path before opening or changing it?
2. What is the difference between used space and free space?
3. Why can file extensions be misleading?

## Completion standard

You can identify Windows storage, explain a full file path, and inspect capacity without modifying files.
