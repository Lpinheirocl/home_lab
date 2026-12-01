# Home Server Manager RBAC

The manifests in `deployment/rbac/` grant the backend read access for discovery and monitoring, plus `patch` permission restricted to Deployments for restarting and scaling applications:

- Namespaces.
- Pods e logs.
- Services.
- Events.
- Deployments.
- Ingresses.
- Métricas de Pods pela API `metrics.k8s.io`.

The backend cannot create or delete resources and has no access to Secrets. Deployment patches are used only by the validated restart and scaling endpoints.

Apply the manifests:

```bash
kubectl apply -f deployment/namespace.yaml
kubectl apply -f deployment/rbac/
```
