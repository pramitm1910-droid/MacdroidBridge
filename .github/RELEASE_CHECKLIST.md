# Release checklist

- [ ] Approve a version, channel and exact artifact hashes. Review application licensing and notices for every bundled runtime and dependency.
- [ ] Verify the signed and notarized final DMG, Gatekeeper acceptance and launch from a freshly downloaded, quarantined asset on clean supported Macs.
- [ ] Verify graphical install, Agent setup, permissions prompts, update, rollback and removal on the supported architecture and macOS matrix.
- [ ] Verify read-only USB/MTP workflows and channel-specific acceptance. Describe unresolved Finder naming, Partial64 and recovery limits.
- [ ] Inspect the final image and release notes for private paths, credentials, identifiers, fixtures, logs, validation tools and unrelated payloads.
- [ ] Calculate `SHA256SUMS.txt` from the final assets after signing and stapling. Verify the exact uploaded files against it.
- [ ] Create an approved draft GitHub Release for the exact version. Use prerelease for beta and keep stable on its previous verified release.
- [ ] Confirm Pages, Issues, Discussions, privacy text and private vulnerability reporting on the approved distribution repository.
- [ ] Publish the approved release, check asset URLs and update only the matching website channel and changelog. Verify both channels and links after deployment.
- [ ] Preserve the preceding approved installer, hash and rollback guidance. If necessary, remove the affected channel link and document the withdrawal without overwriting the versioned asset.
