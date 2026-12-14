# Lesson 04B: Microsoft Defender and Firewall Fundamentals

## Lesson information

- **Stage:** 4 — Security and privacy
- **Prerequisites:** Lessons 01C and 03B
- **Estimated time:** 45–60 minutes
- **Risk level:** Low
- **Goal:** Inspect antivirus and firewall status without disabling protection

## Concepts

Microsoft Defender provides malware protection and related security features. Windows Firewall filters network traffic according to profiles and rules. Security software can report a problem, but a status message is not a complete diagnosis. Do not disable protection to work around an unexplained issue.

## Guided exercise

1. Open **Windows Security** and record the current virus and threat protection status.
2. In PowerShell, inspect Defender status:

```powershell
Get-MpComputerStatus | Select-Object AMServiceEnabled, AntivirusEnabled, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated
```

3. Inspect firewall profiles:

```powershell
Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction, DefaultOutboundAction
```

4. Record which firewall profiles are active. Do not create, disable, or delete rules.
5. Explain why a legitimate application can still be blocked and what evidence you would gather before changing a rule.

## Safety and verification

Do not turn off Defender, the firewall, or other security controls. Do not run commands from unknown sources that claim to optimize security. Verify that you can explain the purpose of antivirus protection and network filtering.

## Review

1. Why is disabling security a poor troubleshooting shortcut?
2. What does a firewall profile represent?
3. Why should a firewall rule change be specific and reversible?

## Completion standard

You can inspect Defender and firewall status and explain why protection should remain enabled.
