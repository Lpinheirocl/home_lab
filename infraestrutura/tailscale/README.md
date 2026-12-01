![alt text](image.png)
# Tailscale

VPN for accessing applications outside the local network.

# Docker configuration

- Start Docker Compose on the machine.
- Replace `TS_AUTHKEY=TESTE` with the key generated in Tailscale.

# Service configuration

I prefer to run it as a service because it is a core system I need to access from other locations. To set it up this way, follow their documentation:

- https://tailscale.com/download/linux
