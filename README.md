# 🏠 Home_Lab

Welcome to my **Home_Lab** project!

This project aims to build and maintain a personal server for experimenting with new technologies, testing applications, and exploring software that can make everyday life easier.

Home_Lab is also a learning environment for infrastructure, automation, containers, and self-hosted services.

It includes a dashboard for monitoring and viewing the applications running on the personal server.

## 🎯 Home Lab Manager

**Home Lab Manager** is the web dashboard for this server. It brings together K3s information and lets you organize applications in one place. The Angular interface queries the FastAPI backend, which communicates with Kubernetes. The dashboard does not replace K3s: available operations are performed through specific API actions.

### Dashboard pages

#### Dashboard

The home page provides an overview of the server and cluster:
![Home Lab Dashboard](./documentation/images/Dashboard.png)![Home Lab Dashboard](./documentation/images/Dashboard1.png)

- **Server telemetry:** shows CPU and memory usage, disks, network traffic, and temperature when available. Data is refreshed every five minutes.
- **Metrics history:** displays CPU and memory charts provided by Prometheus when it is configured and has data.
- **Visible applications:** shows entries marked to appear on the Dashboard. Favorites appear first; cards with a registered URL open the service in another tab.
- **Cluster overview:** reports connectivity, online or degraded applications, and running Pods. It also lists application status and recent events. Data is queried approximately every minute.
- **Real-time updates:** when the WebSocket is available, displays the Pod count and metrics received from the API.

#### Applications

![Home Lab Applications](./documentation/images/aplicaçoes.png)

This page is a catalog for registering and organizing applications. The form accepts a technical name, display name, description, image, category, namespace, and access URL. You can also mark an application as a favorite and choose whether it appears on the Dashboard.

You can edit or remove an entry from the list. Removing an application from the catalog does not delete its Deployment, Service, or other Kubernetes resources. For applications associated with a namespace, the page also provides log access, restart requests, and replica count adjustments. These actions change the workload in the cluster and request confirmation when applicable.

#### Pods

![Home Lab Pods](./documentation/images/pods.png)

Lists Pods found in the cluster, including namespace, node, status, ready containers, and restart count. The list refreshes every 30 seconds. The legend helps interpret statuses such as `Running`, `Pending`, `Succeeded`, and `Failed`.

The **Logs** button retrieves the Pod's logs. **Restart** requests a restart of the Deployment controlling that Pod; the action is unavailable for Pods that cannot be restarted through this mechanism, such as Job Pods.

#### Cluster

![Home Lab Cluster](./documentation/images/cluster.png)

This page displays Kubernetes resources in expandable sections:

- **Namespaces:** namespace names and statuses.
- **Deployments:** desired, ready, and available replicas.
- **Services:** type, internal IP, and ports.
- **Ingresses:** published hosts and addresses.
- **Pod metrics:** CPU and memory, if the Metrics Server provides this data.
- **Events:** recent activity recorded by the cluster.

Lists refresh every minute. This page is for viewing; workload administration is available on the Applications and Pods pages.

#### Discovery

![Home Lab Discovery](./documentation/images/descoberta.png)

Queries Kubernetes for applications that have not yet been registered, primarily using associated Deployments and Services. Results appear as candidates for review. **Add to dashboard** creates the application entry and associates the discovered resources; discovery does not register everything automatically.

### Theme and navigation

The sidebar provides access to the pages and includes a **Dark mode** button to switch between light and dark themes. The choice is saved in the current browser.

### Access and dependencies

The frontend is served by Kubernetes and can be accessed through node port `30000` when the `frontend` Service is configured as a `NodePort`. The backend API must be available and able to access the cluster through its ServiceAccount and the project's RBAC permissions. Historical metrics require Prometheus; individual Pod metrics require the Metrics Server.

If cluster data does not appear, check that the backend Pods are ready, the API is reachable from the frontend, and the required RBAC permissions and metrics services are configured.

## 🖥️ Hardware

| Component | Specification |
|---|---|
| Device | Raspberry Pi 4 Model B |
| RAM | 4 GB |
| Primary storage | 64 GB SD card |
| Additional storage | 256 GB SSD |

## ⚙️ Infrastructure

- **Operating system:** Ubuntu Server
- **Container orchestration:** K3s (Docker)
- **VPN:** Tailscale
- **Ad blocking:** Pi-hole

## 📦 Applications

Applications installed or used in Home_Lab:

- [Pi-hole](./infraestrutura/pi-hole/) — ad blocking and DNS management.
- [Tailscale](./infraestrutura/tailscale/) — secure remote access to the infrastructure.
- [K3s](./infraestrutura/k3s/) — lightweight Kubernetes container orchestration.
- [Nextcloud](./aplicacoes/nextcloud/)
- [Transmission](./aplicacoes/transmission/)
- [Navidrome](./aplicacoes/navidrome/)
- [MeTube](./aplicacoes/metube/)
- [Jellyfin](./aplicacoes/jellyfins/)

## 🛠️ Custom applications

Space for projects and applications I develop to extend Home_Lab.
- [Home Lab Manager]()

## 🎯 Project goals

- Experiment with new applications and technologies.
- Learn about infrastructure and server administration.
- Host personal services.
- Automate everyday tasks.
- Develop custom applications.
- Document installations, configurations, and experiences.

---

This is a personal experimental project that is continuously evolving.
