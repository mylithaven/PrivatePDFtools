# Security Policy

Privacy is the main promise of this project, so we take reports seriously.

## What to report
- Any way a user's file, file name or file contents could leave their device.
- Any request to an outside server during file processing.
- Vulnerabilities in the site or its dependencies.
- Tools that claim to protect data but don't (for example, redaction that leaves text behind).

## How to report
Email pvtpdftools@gmail.com with the subject "Security". Or use GitHub's "Report a vulnerability" option on this repo, if enabled.
Please don't post it in a public issue first.
Send steps, browser, device and what you saw. **Do not send real personal documents.**

## What to expect
This is a small project. We will try to reply within 3 days and fix serious privacy problems quickly.
We will thank you in the release notes if you want.

## What is not supported
- Recovering or bypassing forgotten PDF passwords (Lock PDF supports adding a 256-bit AES password, and Unlock PDF requires knowing the existing password).
- Files processed on a device that has malware or a harmful browser extension. We cannot protect against that.

## Our checks
- No backend, no database, no file uploads.
- Libraries and models are hosted on the same site, not on outside servers.
- We check the browser Network tab when we add or change tools.
