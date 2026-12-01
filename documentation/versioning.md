# Image versioning

When a pull request is merged into `main`, `master`, or `develop`, the `Tag merged pull request` workflow creates a Git SemVer tag on the merge commit.

- No version label: increment the patch version (`v0.1.0` → `v0.1.1`).
- The `minor` or `semver:minor` label: increment the minor version.
- The `major` or `semver:major` label: increment the major version.
- The first tag defaults to `v0.1.0`; the `minor` and `major` labels can start at `v0.2.0` and `v1.0.0`.

After creating the tag, the workflow triggers publication of ARM64 images to GHCR with the version tag. This publication does not deploy the version to the Raspberry Pi; pushes to branches continue to use the existing deployment flow.
