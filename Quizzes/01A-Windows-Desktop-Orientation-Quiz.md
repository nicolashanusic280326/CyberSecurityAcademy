# Quiz: Lesson 01A — Windows Desktop Orientation

## Questions

1. Which Windows interface area is used to launch applications, open settings, and access power options?
2. Where in Settings can you find the device name, Windows edition, version, installed RAM, and system type?
3. Which read-only PowerShell command displays the Windows product name, version, build number, and computer name?
4. Why can the order of processes in a CPU-sorted list change between two runs?
5. Why should you not stop or disable a service based only on its name?

## Answer Key

1. The Start menu.
2. **Settings > System > About**.
3. `Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber, CsName`.
4. CPU usage is dynamic, so the processes using the most CPU can change over time.
5. A service may support an important Windows function; its purpose, dependencies, and impact should be researched before any change.
