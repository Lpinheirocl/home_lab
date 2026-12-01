# Current architecture

The project uses Angular, FastAPI, PostgreSQL, and K3s. Kubernetes integration uses a ServiceAccount with read access to cluster resources and patch permission only on Deployments, for restarting or changing replica counts through validated endpoints.

## Backend

- REST API at `/api/v1` for the catalog, discovery, Dashboard, namespaces, Pods, Deployments, Services, Ingresses, events, logs, and metrics.
- WebSocket at `/ws/dashboard`, with Pod and telemetry updates every 30 seconds.
- PostgreSQL stores applications, associated resources, operation events, users, and settings.
- Prometheus and Node Exporter are deployed in the `home-server-manager` namespace; local retention is set to seven days.
- Workload metrics are queried through the `metrics.k8s.io` API when the Metrics Server is available in the cluster.

## Frontend

- Dashboard showing the current status of the cluster and applications, recent activity, and telemetry.
- Periodic automatic discovery that filters out applications already in the catalog.
- Pages for applications, Pods, and cluster resources.
- Log access, restart controls, and scaling controls for applications associated with Deployments.

Administrative operations use only the official Kubernetes API. The backend does not execute shell commands sent by the browser.
