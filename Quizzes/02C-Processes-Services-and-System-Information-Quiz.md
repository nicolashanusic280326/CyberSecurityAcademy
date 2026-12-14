# Quiz: Lesson 02C — Processes, Services, and System Information

## Questions

1. What is a process ID?
2. What is one difference between a process and a service?
3. Why are read-only commands useful before troubleshooting?
4. Why should you not stop a service based only on its name?
5. Which command can display operating-system caption, version, and build number?

## Answer Key

1. A unique identifier assigned to a running process.
2. A process is a running program instance; a service is a long-running Windows component managed by the service system.
3. They collect evidence without changing the system.
4. The name may be unfamiliar or similar to another component; dependencies and impact must be researched.
5. `Get-CimInstance Win32_OperatingSystem` with selected properties.
