# K3s deployment

## Before applying

1. The `.github/workflows/container-images.yml` workflow publishes images to GHCR.
2. Configure these GitHub Actions secrets: `RPI_HOST`, `RPI_USER`, `RPI_SSH_PORT`, `RPI_SSH_PRIVATE_KEY`, `HSM_POSTGRES_PASSWORD`, and `HSM_DATABASE_URL`.
3. Confirm that Traefik is enabled and the `local-path` StorageClass exists.
4. Confirm that the K3s volume provisioner is using the SSD.

## Building ARM64 images

GitHub Actions builds images automatically after a push to the configured branches. Images are published to:

```text
ghcr.io/lpinheirocl/home-server-manager-backend:arm64
ghcr.io/lpinheirocl/home-server-manager-frontend:arm64
```

If the GHCR packages are private, create an `imagePullSecret` in the namespace and reference it in the Deployments. For the first test, making the packages public simplifies pulling them from the Raspberry Pi.

## Applying to the cluster

The workflow runs these commands on the Raspberry Pi:

```bash
kubectl apply -k deployment/
kubectl apply -f deployment/backend/migration-job.yaml
kubectl -n home-server-manager get pods,pvc,ingress
kubectl -n home-server-manager logs job/home-server-manager-migration
```

The migration Job must reach `Completed` before you validate the backend.

## Access

The Ingress uses the host `home-server-manager.local`. For local testing, add a DNS or `/etc/hosts` entry that points the Raspberry Pi's IP address to this hostname.
