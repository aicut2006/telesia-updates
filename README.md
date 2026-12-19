# Telesia updates

Every installed Telesia reads `update.json` here to find a new version, then downloads its APK from `apks/`.
Only Telesia's release step writes to this repository (see RELEASING.md in the app's repository).

This repository has to be public, so phones can read it without signing in. It holds only finished app files,
never the app's source code or signing key.
