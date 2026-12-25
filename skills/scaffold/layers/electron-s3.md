# S3 layer (Electron)

Publishes each release to an Amazon S3 bucket, which the installed app reads for updates. Requires `updates`.

## Adds

- `publish:` in `electron-builder.yml`: provider `s3`, with the bucket, its region, and no ACL (buckets block ACLs by default).
- In `.github/workflows/release.yml`: `PUBLISH: always`, and the `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` secrets.
- "Updates from S3" in `README.md`: the bucket, its public-read policy, and the CI user.

## Steps

1. If the request names the bucket or region, set them under `publish:`. Otherwise leave the `TODO(scaffold)` placeholders.

## Tell the user

- They create the bucket, its public-read policy and the CI user's keys, as `README.md` describes, and add the keys as repo secrets. Nothing is published until they do.
