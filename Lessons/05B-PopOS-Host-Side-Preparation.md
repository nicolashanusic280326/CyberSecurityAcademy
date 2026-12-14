# Lesson 05B: Pop!_OS Host-Side Preparation and File Transfer

## Lesson information

- **Stage:** 5 — Automation and host integration
- **Prerequisites:** Lessons 02B and 03A
- **Estimated time:** 60–75 minutes
- **Risk level:** Medium if creating installation media; low for checksum and planning exercises
- **Goal:** Use Pop!_OS Terminal for host-side preparation and verify file integrity before transfer

## Concepts

The Pop!_OS host can download files, calculate checksums, prepare documentation, and transfer files. A checksum is a digest used to compare file contents. Installation media creation can erase a selected USB device, so device identification and backup are essential.

## Guided exercise

1. Open Pop!_OS Terminal and identify the current directory with `pwd` and list files with `ls`.
2. Create a practice folder and a small text file, then inspect it:

```bash
mkdir -p ~/wpa-host-practice
printf 'host-side practice\n' > ~/wpa-host-practice/notes.txt
cat ~/wpa-host-practice/notes.txt
```

3. Calculate a checksum:

```bash
sha256sum ~/wpa-host-practice/notes.txt
```

4. On Windows, calculate a checksum for a copied file:

```powershell
Get-FileHash -Algorithm SHA256 -Path (Join-Path $HOME 'Documents\WPA-Lab\notes.txt')
```

5. Explain why matching checksums increase confidence that two files have the same contents, but do not prove that a file is safe to run.
6. If preparing installation media, use only an official source, verify the downloaded image, identify the correct device, and follow the official writing instructions. Do not format a device during this lesson.

## Safety and verification

Never write an image to a device until you have verified the device path and backed up its contents. Do not use unofficial ISO mirrors or activation tools. Verify that you can explain the difference between checking a file and trusting its source.

## Review

1. Why should the target device be verified before writing installation media?
2. What does a SHA-256 checksum help compare?
3. Why is a checksum not a malware scan?

## Completion standard

You can perform a host-side file and checksum exercise and describe a safe media-preparation process.
