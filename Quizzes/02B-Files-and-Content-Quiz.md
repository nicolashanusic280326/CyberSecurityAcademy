# Quiz: Lesson 02B — Files and Content in PowerShell

## Questions

1. Why is a dedicated lab folder useful for file exercises?
2. What does the `-WhatIf` parameter do?
3. Why is `-WhatIf` not a substitute for verifying a path?
4. Which command reads a text file’s contents?
5. Why should wildcard paths be handled carefully with removal commands?

## Answer Key

1. It limits exercises to a known location and reduces the risk of affecting unrelated files.
2. It previews what an operation would do without performing it.
3. It shows the intended operation, but the path may still be wrong or broader than expected.
4. `Get-Content`.
5. A wildcard can match more files than intended, including important data.
