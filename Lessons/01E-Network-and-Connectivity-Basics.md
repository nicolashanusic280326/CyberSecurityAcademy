# Lesson 01E: Network and Connectivity Basics

## Lesson information

- **Stage:** 1 — Windows foundations
- **Prerequisites:** Lesson 01A
- **Estimated time:** 45–60 minutes
- **Risk level:** Low
- **Goal:** Identify network adapters, addressing, name resolution, and basic connectivity status

## Concepts

An adapter connects a device to a network. An IP address identifies an interface on a network. DNS translates names such as `example.com` into addresses. A default gateway forwards traffic outside the local network. A successful ping or DNS query is evidence, not a complete diagnosis.

## Guided exercise

1. Open **Settings > Network & internet** and record the active connection type.
2. In PowerShell, run:

```powershell
Get-NetAdapter | Select-Object Name, InterfaceDescription, Status, LinkSpeed
```

3. Run:

```powershell
Get-NetIPConfiguration | Select-Object InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer
```

4. Test name resolution:

```powershell
Resolve-DnsName example.com
```

5. Test a small number of Echo requests:

```powershell
Test-Connection example.com -Count 2
```

6. Record which steps succeeded and which failed. Do not change adapters, DNS servers, or firewall rules.

## Safety and verification

Use only networks you are authorized to access. Do not run broad network scans or attempt to access other devices. Verify that you can distinguish link status, IP configuration, DNS resolution, and remote reachability.

## Review

1. What does an IP address identify?
2. Why can DNS fail while the network link is still connected?
3. Why is a ping result not enough to prove that an application is working?

## Completion standard

You can inspect the active adapter and addressing, test name resolution and reachability, and explain each result safely.
