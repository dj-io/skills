# __APP_NAME__

TODO(scaffold): what the app does, in a sentence or two.

## Develop

Needs [Bun](https://bun.sh) 1.2 or later. Electron downloads its own binary on first run.

```bash
bun install
bun run dev
```

[AGENTS.md](AGENTS.md) lists every command and the rules the code follows. [ARCHITECTURE.md](ARCHITECTURE.md) maps the code.

## Signing

Unsigned builds work, but macOS refuses to open an unsigned app downloaded from the internet, and Windows warns before running an unsigned installer. Signing reads everything from environment variables, so nothing secret lives in the repo. `.gitignore` ignores `.p12`, `.p8` and `.env*` files: keep them out of the repo regardless.

### macOS

macOS needs the app signed with a Developer ID certificate, then notarized: uploaded to Apple, scanned, and stamped.

1. **Join the Apple Developer Program** (paid, per team) at developer.apple.com.
2. **Create a Developer ID Application certificate.** In Xcode, Settings → Accounts → Manage Certificates → + → Developer ID Application. Or create it on developer.apple.com from a certificate signing request made with Keychain Access.
3. **Export it** from Keychain Access as a `.p12` with a password (right-click the certificate → Export).
4. **Create an App Store Connect API key** for notarization: App Store Connect → Users and Access → Integrations → App Store Connect API → +, with the Developer role. Download the `.p8` (you get one chance), and note its Key ID and the Issuer ID above the list. An API key keeps working when your Apple ID password changes; an app-specific password doesn't.
5. **Add the repo's secrets** (GitHub → Settings → Secrets and variables → Actions):

| Secret | Value |
| --- | --- |
| `CSC_LINK` | The `.p12`, base64: `base64 -i cert.p12 \| pbcopy` |
| `CSC_KEY_PASSWORD` | The `.p12`'s password |
| `APPLE_API_KEY` | The `.p8` file's contents |
| `APPLE_API_KEY_ID` | The key's ID |
| `APPLE_API_ISSUER` | The Issuer ID |

**Signing on your Mac.** With the certificate in your login keychain, electron-builder finds it on its own. For notarization, keep the API key in the keychain rather than in a file or a script:

```bash
xcrun notarytool store-credentials __APP_NAME__-notary --key AuthKey_XXXX.p8 --key-id <key id> --issuer <issuer id>
APPLE_KEYCHAIN_PROFILE=__APP_NAME__-notary bun run dist
```

The entitlements the hardened runtime needs are in `apps/desktop/resources/mac/entitlements.mac.plist`. Add one only when the app needs it (a camera, a microphone), each with a comment saying why.

### Windows

Windows trusts an installer signed with a code-signing certificate, and SmartScreen warns about unsigned ones until they build up a reputation. The least-effort option is Azure Trusted Signing: a monthly Azure subscription with no hardware token. Once you have an account and a certificate profile, add to `electron-builder.yml`:

```yaml
win:
  azureSignOptions:
    endpoint: https://<region>.codesigning.azure.net
    codeSigningAccountName: <account>
    certificateProfileName: <profile>
    publisherName: <the name on the certificate>
```

and give the release workflow `AZURE_TENANT_ID`, `AZURE_CLIENT_ID` and `AZURE_CLIENT_SECRET` as secrets and in its `env:`.

### Linux

AppImage and deb packages aren't signed. Set `linux.maintainer` in `electron-builder.yml` to a real name and address: the deb package requires one.

## Release

Push a version tag to build every platform on its own runner:

```bash
git tag v0.1.0 && git push origin v0.1.0
```

`.github/workflows/release.yml` verifies, packages, signs where its secrets are set, and keeps each platform's installers as the run's artifacts. Where else they go, and where the app looks for updates, is the `publish:` block in `electron-builder.yml`: with none, the artifacts are the release.

__README_RELEASE__
