# MOMIEN | Modern Premium Clothing Brand Frontend

MOMIEN is a premium, minimalist clothing brand website frontend. Designed with a luxury, modern aesthetic featuring high-fidelity fashion model/product imagery, smooth micro-interactions, responsive typography, and an interactive slide-out shopping cart bag drawer.

## Directory Structure
- [index.html](file:///Users/hudsonnguyen/Desktop/momien/index.html): Responsive HTML layout containing structure, typography, and links.
- [style.css](file:///Users/hudsonnguyen/Desktop/momien/style.css): Custom CSS design system, typography (Inter + Playfair Display), custom variable grid, animations, and cart drawer styling.
- [app.js](file:///Users/hudsonnguyen/Desktop/momien/app.js): Cart state management, drawer toggle animations, and dynamic toast notifications.
- [assets/](file:///Users/hudsonnguyen/Desktop/momien/assets/): High-resolution model and product photography generated specifically for MOMIEN.
- [nginx.conf](file:///Users/hudsonnguyen/Desktop/momien/nginx.conf): Nginx production server configuration template configured for performance, security, and HTTPS redirects.

---

## Local Development & Testing

Since the project consists of pure static files, you can preview it locally in a couple of ways:

### Option A: VS Code Live Server
1. Open the `/momien` folder in VS Code.
2. Click **Go Live** at the bottom right corner of the status bar.

### Option B: Local Python Web Server
Open your terminal, navigate to this project directory, and run:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## Digital Ocean Droplet Deployment & HTTPS Setup

Here is the step-by-step guide to deploying your MOMIEN website on a Digital Ocean Droplet and configuring it for secure HTTPS access.

### Prerequisites
1. A Digital Ocean Droplet running **Ubuntu 20.04 or 22.04 LTS**.
2. A registered **domain name** (e.g. `momien.com`) pointing to your Droplet's public IP address via DNS A-Records:
   - `@ A [Droplet IP]`
   - `www A [Droplet IP]`

---

### Step 1: Connect to Your Droplet
SSH into your droplet using your terminal:
```bash
ssh root@your_droplet_ip
```

### Step 2: Install Nginx and Git
Update the system package repository and install Nginx:
```bash
sudo apt update
sudo apt install nginx git -y
```

### Step 3: Copy Frontend Files to the Droplet
From your local computer, copy the project folder to the server. Run this command **on your local machine** (replace `your_droplet_ip` with your droplet's IP):
```bash
rsync -avz --exclude '.git' /Users/hudsonnguyen/Desktop/momien/ root@your_droplet_ip:/var/www/momien/
```
Verify the directory permissions on the droplet to ensure Nginx can read the files:
```bash
sudo chown -R www-data:www-data /var/www/momien
sudo chmod -R 755 /var/www/momien
```

### Step 4: Configure HTTPS (SSL Certificate with Let's Encrypt)
To configure HTTPS, we will use **Certbot** to obtain and renew free Let's Encrypt SSL certificates.

1. Install Certbot and its Nginx plugin:
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   ```
2. Request a certificate for your domain:
   ```bash
   sudo certbot --nginx -d momien.com -d www.momien.com
   ```
   *Follow the interactive instructions. When prompted to redirect HTTP to HTTPS, select **Redirect** (this will configure Nginx to route all insecure HTTP requests to HTTPS).*

### Step 5: Configure Nginx Site Server Block
We want to use the customized `nginx.conf` template which contains security headers, gzip compression, and caching rules.

1. Create a configuration file on the droplet:
   ```bash
   sudo nano /etc/nginx/sites-available/momien
   ```
2. Copy the contents of the local `nginx.conf` file, paste it into the editor, and change `momien.com` to your actual domain name. Save and close (Ctrl+O, Enter, Ctrl+X).
3. Enable the site configuration:
   ```bash
   sudo ln -s /etc/nginx/sites-available/momien /etc/nginx/sites-enabled/
   ```
4. Remove the default Nginx site configuration to avoid conflicts:
   ```bash
   sudo rm /etc/nginx/sites-enabled/default
   ```
5. Test the Nginx syntax configuration:
   ```bash
   sudo nginx -t
   ```
   *If successful, you will see `syntax is ok` and `test is successful`.*
6. Restart Nginx to apply changes:
   ```bash
   sudo systemctl restart nginx
   ```

### Step 6: Verify HTTPS
Open your browser and visit `https://momien.com` (or `https://yourdomain.com`).
- Verify the padlock icon is displayed next to your domain.
- Test the responsive layout on desktop and mobile.
- Verify the shopping cart actions and toast notifications.
