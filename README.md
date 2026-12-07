# <img src="docs/website/mark.svg" width="32" height="32" alt=""> MacdroidBridge

**Your Android. Right in Finder.**

MacdroidBridge is a macOS utility in development for browsing Android storage over USB and copying files to your Mac. It uses Android File Transfer (MTP). Finder access is read-only.

[Official website](https://pramitm1910-droid.github.io/MacdroidBridge/) · [Installation guide](https://pramitm1910-droid.github.io/MacdroidBridge/guide.html#installation) · [Support](SUPPORT.md)

![MacdroidBridge website on desktop, showing the read-only USB walkthrough](docs/website/desktop.png)

The Finder walkthrough is a concept illustration. Finder’s device label can vary. [View the website in mobile dark mode](docs/website/mobile-dark.png).

## Compatibility and installation

Use an Android phone that exposes storage through USB File Transfer (MTP) and a data-capable USB cable. The supported macOS versions, Mac architectures, and Android configurations are still being verified. Check the [compatibility guide](https://pramitm1910-droid.github.io/MacdroidBridge/guide.html#compatibility) for the current status.

Public installers are pending. Stable and Beta downloads are both disabled. Approved versions will include a disk image, checksum, and installation instructions. [Check download status](https://pramitm1910-droid.github.io/MacdroidBridge/#download)

## Development status

| Status | Scope |
| --- | --- |
| Observed in development | USB/MTP connection, read-only Finder browsing, and supported Android-to-Mac file copies. |
| Still being verified | Consistent device naming in Finder, large-file partial reads (Partial64), and connection recovery acceptance. |
| Planned | Uploads, folder creation, rename, move, and delete. |

For connection problems, start with the [troubleshooting guide](https://pramitm1910-droid.github.io/MacdroidBridge/guide.html#troubleshooting). Use the [security policy](SECURITY.md) for suspected vulnerabilities.

MacdroidBridge is independent. Apple and Google do not sponsor or endorse it. Software licensing terms are pending.
