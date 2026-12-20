# Updates layer (Electron)

electron-updater, so the installed app keeps itself current from the release storage. Required by `s3` and `r2`; never chosen alone, since it reads the feed they publish.

## Adds

```
apps/desktop/src/main/app/Updates.ts   checks on launch and every 4 hours, downloads in the background, notifies,
                                       installs on quit; does nothing unless the app is packaged
package.json                           electron-updater in the root's dependencies, so electron-vite leaves it
                                       unbundled and electron-builder ships it
```

`DesktopApp` calls `Updates.check()` once the window is open.

## Steps

None beyond the storage layer's.

## Tell the user

- macOS installs an update only into a signed app, and only from the zip target (kept in `electron-builder.yml`). Until signing is set up, macOS users update by downloading the new dmg.
- To try an update: release v0.1.0, install it, release v0.1.1, and reopen the installed app.
