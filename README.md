<p align="center">
  <img src="https://shiftnomous.github.io/aplorix-releases/img/icon-192.png" width="96" height="96" alt="APLORIX">
</p>

<h1 align="center">APLORIX</h1>

<p align="center"><b>Mobile app security testing and digital forensics for Android and iOS</b><br>
Desktop app for Windows and Linux, made by shiftnomous</p>

<p align="center">
  <a href="https://shiftnomous.github.io/aplorix-releases/">Website</a> ·
  <a href="https://github.com/shiftnomous/aplorix-releases/releases/latest">Download the latest release</a> ·
  <a href="https://shiftnomous.github.io/aplorix-releases/#faq">FAQ</a> ·
  <a href="https://shiftnomous.github.io/aplorix-releases/privacy.html">Privacy</a>
</p>

![APLORIX dashboard](https://shiftnomous.github.io/aplorix-releases/img/dashboard.jpg)

## What is APLORIX?

APLORIX is a desktop application for **mobile app security testing** and **mobile device forensics** on Android and iOS. It does two jobs, each in its own kind of project.

### Security assessment

For mobile penetration testers and app teams: find the passwords, tokens, keys and personal data an app leaks, and prove it in the report.

- Live logcat and iOS syslog capture for one app, following every process across restarts
- Detection of passwords, PINs, session tokens, JWTs, API and cloud keys, private keys, card numbers and personal data, including Base64, hex, URL and gzip encoded values
- App storage (SharedPreferences, plists, SQLite) and memory scanning on rooted devices
- Package analysis of .apk, .apks, .xapk and .ipa files: hardcoded secrets, risky configuration, binary protections and third-party libraries
- Code map with JADX and Ghidra, and a compare of two builds
- Re-tests that show what was fixed, and checks that logout really clears secrets
- HTML reports, with references to OWASP Mobile Top 10 (2024), OWASP MASVS and CWE

### Forensic case

For digital forensic examiners and incident responders: examine a phone after fraud, account takeover or suspected spyware.

- Guided case intake: examiner, incident, legal basis and authorized scope
- Android and iPhone acquisition over USB, with nothing installed on the device
- SHA-256 hashing of every file, read-only evidence and a hash-chained audit log
- Red flags: sideloaded and enterprise-signed apps, spyware-like access, device management profiles, user certificates, proxies and STIX 2 indicator matches
- One timeline of installs, app use, permissions, unlocks and data use
- Messages, calls, contacts and browsing within scope, including encrypted iPhone backups with the owner's password
- A PDF report with the hash manifest, and a hashed case export for hand-over

## Download

Get the installer from the [latest release](https://github.com/shiftnomous/aplorix-releases/releases/latest):

- **Windows 10 / 11**: `APLORIX-Setup.exe`
- **Linux (64-bit)**: `APLORIX-x86_64.AppImage`, `APLORIX-amd64.deb` or `APLORIX-x86_64.rpm`

Every new version installs itself through the in-app updater. There is a free 14-day trial with no credit card. Sign in with Google or an email account.

## About this repository

This repository publishes APLORIX releases and hosts the [website](https://shiftnomous.github.io/aplorix-releases/). The application source code is not public.

APLORIX is for authorised security testing and lawful investigations only.
