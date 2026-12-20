# R2 layer (Electron)

Publishes each release to a Cloudflare R2 bucket, which the installed app reads for updates through the bucket's public URL. R2 charges nothing for downloads, which is most of a desktop app's storage traffic. Requires `updates`.

## Adds

- `publish:` in `electron-builder.yml`, two entries:
  - first, a `generic` provider at the bucket's public URL: what the installed app reads (R2's S3 endpoint needs credentials even to read);
  - second, an `s3` provider at R2's S3-compatible endpoint: what electron-builder uploads through.
- In `.github/workflows/release.yml`: `PUBLISH: always`, and the `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY` secrets, passed as the AWS variables the `s3` provider reads.
- "Updates from R2" in `README.md`: the bucket, its public URL, and the API token.

## Steps

1. If the request names the bucket, the account id or the public domain, set them under `publish:`. Otherwise leave the `TODO(scaffold)` placeholders.

## Tell the user

- They create the bucket, give it a public URL (a custom domain rather than r2.dev, which is rate-limited), and add an R2 API token's S3 credentials as repo secrets, as `README.md` describes. Nothing is published until they do.
- electron-builder 27 adds an `r2` provider that does both jobs in one entry. It's in alpha; the two entries work on the stable 26.
