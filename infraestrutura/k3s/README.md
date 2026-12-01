![alt text](image.png)
# What is K3s?

K3s is a lightweight Kubernetes distribution developed by Rancher Labs. It is designed to be easy to install and manage while remaining compatible with upstream Kubernetes. It uses containerd as its container runtime and also supports Docker.

## Install K3s

Run the following command in a terminal:

```bash
curl -sfL https://get.k3s.io | sh -
```

## Install K3s with Docker as the runtime

```bash
curl -sfL https://get.k3s.io | sh -s - --docker
```

## Install Docker

See the [Docker installation guide](https://docs.docker.com/engine/install/).

## Configure kubectl

K3s creates a Kubernetes configuration file at `/etc/rancher/k3s/k3s.yaml`. To use `kubectl`:

```bash
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
```

## Run kubectl without administrator privileges

```bash
sudo kubectl get nodes --kubeconfig /etc/rancher/k3s/k3s.yaml
```

## Create the .kube directory

```bash
mkdir -p ~/.kube
```

## Make kubectl configuration available to the user

```bash
sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
sudo chown $(id -u):$(id -g) ~/.kube/config
```

## Configure Helm access

```bash
ls -l /home/ubuntu/.kube/config
sudo chown ubuntu:ubuntu /home/ubuntu/.kube/config
chmod 600 /home/ubuntu/.kube/config
```
