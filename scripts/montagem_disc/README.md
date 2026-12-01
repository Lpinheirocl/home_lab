# Disk mounting

## 1. Check whether the SSD is detected

```bash
lsblk
```

## 2. Create a mount point for the SSD

```bash
sudo mkdir /mnt/ssd
```

## 3. Mount the SSD

```bash
sudo mount /dev/sda1 /mnt/ssd
```

## 4. Check the SSD UUID

```bash
sudo blkid
```

## 5. Configure automatic mounting

Add the UUID, save the file, and then restart the machine:

```bash
sudo nano /etc/fstab
```

## 6. Move the user's files to the SSD

Create the directory and move the files:

```bash
mkdir /mnt/ssd/your_username
mv /home/your_username/* /mnt/ssd/your_username/
```

Then create a symbolic link:

```bash
ln -s /mnt/ssd/your_username /home/your_username
```
