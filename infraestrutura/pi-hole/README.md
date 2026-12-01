![alt text](image.png)

![alt text](image-1.png)
# Pi-hole

Pi-hole is ad-blocking software and a powerful local DNS service that helps you audit the domains queried on your network.

If you use Pi-hole, avoid running services that use port 53 (such as K3s), since the router communicates with Pi-hole through this port.

# Configuration

Configuring Pi-hole on the server is simple. Run the [adjust_port](./scripts/ajuste_porta53.sh) script to configure port 53 for Pi-hole.
After that, start the Pi-hole container.
To access Pi-hole, enter the machine's IP address followed by `/admin`.

> [!TIP]
> **To change the Pi-hole password, run:**
> ```bash
> docker exec -it pihole sudo pihole setpassword
> ```

To inspect all internet traffic and block ads, configure your router to use your server.
Find the DHCP settings in your router; the configuration is straightforward:

- Check DHCP to find the MAC address and IP address of your server.
- Reserve the address so the server's IP does not change when it is shut down.
- Set the server's IP address as the **DNS Server**.

> [!TIP]
> Configure the secondary DNS with Google's IP address (`8.8.8.8`) so internet access is not interrupted if the server goes down.

Restart the router to apply the Pi-hole configuration.
