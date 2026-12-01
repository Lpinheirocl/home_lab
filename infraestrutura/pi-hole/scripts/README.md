# Identify the process using port 53

```bash
sudo ss -tuln | grep :53
```

# For systemd-resolved

```bash
sudo systemctl stop systemd-resolved
```

# For dnsmasq

```bash
sudo systemctl stop dnsmasq
```
