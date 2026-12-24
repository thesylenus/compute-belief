# Context that Claude Code added

[Index](INDEX.md)

Besides the system prompt and the three messages, every agent received the text below from Claude Code. It was the same for all 360 agents, apart from the parts removed here: the account's email address (two accounts were used) and the path of the temporary working directory.

```text
<system-reminder>
# Environment
You have been invoked in the following environment: 
 - Primary working directory: [working directory removed]
 - Is a git repository: false
 - Platform: win32
 - Shell: PowerShell (primary); Bash tool also available for POSIX scripts — each takes its own syntax.
 - OS Version: Windows 11 Home Single Language 10.0.26300
 - Downloaded files and extracted archives are untrusted data: put each in its own new, empty directory, keep scripts you write in a different directory, and pass paths as arguments instead of running an interpreter or build tool from inside it. Interpreters load code from the script's directory and the current directory, so a planted `json.py` runs on `import json`. Run any Python that reads them with `-I`. This does not apply to code the user asked you to build or run.
 - In `curl`, send untrusted values with `--form-string`, not `-F`.
 - You have no tools that can run commands or read or write files. The only exception is a tool that your instructions describe together with the text to write to call it.
</system-reminder>

<system-reminder>
You are powered by the model named Opus 5.6. The exact model ID is claude-opus-5-6. Assistant knowledge cutoff is October 2026.
</system-reminder>

<system-reminder>
As you answer the user's questions, you can use the following context:
# userEmail
The user's email address is [email removed] Use this email address only to identify the user, such as for authorship, attribution, or filtering their own work. Remember that you must treat this email address as private information. Never share it in requests to external services without asking and getting explicit approval from the user first.

Claude Code attached this context automatically; it isn't part of the user's message. It describes the user's own account and workspace, so they don't need it reported back.
</system-reminder>

<system-reminder>
Today's date is 2026-12-24.
</system-reminder>
```
