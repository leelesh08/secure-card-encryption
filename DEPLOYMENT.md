# 📦 Deployment Guide

## Local Development Setup

### Prerequisites
- Node.js v14+ installed
- npm or yarn
- Git installed
- Modern web browser

### Installation & Running

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Access application**
   ```
   http://localhost:3000
   ```

## Production Deployment

### Heroku Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

4. **Set environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set PORT=3000
   heroku config:set SESSION_SECRET=your-secret-key
   ```

5. **Deploy application**
   ```bash
   git push heroku main
   ```

6. **View logs**
   ```bash
   heroku logs --tail
   ```

### AWS Deployment

#### Using Elastic Beanstalk

1. **Install AWS CLI and EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize Elastic Beanstalk**
   ```bash
   eb init -p node.js-18 secure-card-encryption
   ```

3. **Create environment**
   ```bash
   eb create production-env
   ```

4. **Set environment variables**
   ```bash
   eb setenv NODE_ENV=production SESSION_SECRET=your-secret-key
   ```

5. **Deploy**
   ```bash
   eb deploy
   ```

#### Using EC2

1. **Launch EC2 instance**
   - Choose Ubuntu 22.04 LTS
   - Select appropriate instance type
   - Configure security groups

2. **SSH into instance**
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/secure-card-encryption.git
   cd secure-card-encryption
   ```

5. **Install dependencies and start**
   ```bash
   npm install
   sudo npm start
   ```

### Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   EXPOSE 3000
   CMD ["node", "server.js"]
   ```

2. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     web:
       build: .
       ports:
         - "3000:3000"
       environment:
         NODE_ENV: production
         PORT: 3000
   ```

3. **Build and run**
   ```bash
   docker-compose up --build
   ```

### DigitalOcean Deployment

1. **Create Droplet**
   - Choose Ubuntu 22.04
   - Select appropriate size
   - Enable SSH key

2. **Connect to Droplet**
   ```bash
   ssh root@your-droplet-ip
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Install Nginx**
   ```bash
   sudo apt-get install -y nginx
   ```

5. **Configure Nginx**
   ```nginx
   server {
     listen 80;
     server_name your-domain.com;
     
     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

6. **Clone and run application**
   ```bash
   git clone https://github.com/yourusername/secure-card-encryption.git
   cd secure-card-encryption
   npm install
   npm start
   ```

### Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow prompts to configure**

## SSL/TLS Configuration

### Using Let's Encrypt (Certbot)

1. **Install Certbot**
   ```bash
   sudo apt-get install -y certbot python3-certbot-nginx
   ```

2. **Get certificate**
   ```bash
   sudo certbot certonly --nginx -d your-domain.com
   ```

3. **Configure Nginx for SSL**
   ```nginx
   server {
     listen 443 ssl http2;
     server_name your-domain.com;
     
     ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
     ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
     
     location / {
       proxy_pass http://localhost:3000;
     }
   }
   
   # Redirect HTTP to HTTPS
   server {
     listen 80;
     server_name your-domain.com;
     return 301 https://$server_name$request_uri;
   }
   ```

## Process Management

### Using PM2

1. **Install PM2**
   ```bash
   sudo npm install -g pm2
   ```

2. **Start application**
   ```bash
   pm2 start server.js --name "secure-card-app"
   ```

3. **Enable startup script**
   ```bash
   pm2 startup
   pm2 save
   ```

4. **Monitor application**
   ```bash
   pm2 logs
   pm2 status
   ```

## Environment Variables Checklist

```bash
# Required for production
NODE_ENV=production
PORT=3000
SESSION_SECRET=your-secret-key-here
ALLOWED_ORIGINS=https://your-domain.com

# Optional
ENCRYPTION_ALGORITHM=AES-256-GCM
API_TIMEOUT=30000
MAX_REQUEST_SIZE=10kb
```

## Performance Optimization

1. **Enable Gzip Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Implement Caching**
   ```javascript
   app.set('etag', false);
   app.use((req, res, next) => {
     res.set('Cache-Control', 'public, max-age=3600');
     next();
   });
   ```

3. **Load Balancing**
   - Use Nginx as reverse proxy
   - Multiple Node.js instances
   - Session persistence with Redis

## Monitoring & Logging

1. **Application Monitoring**
   - Use New Relic, DataDog, or similar
   - Monitor CPU, memory, response times
   - Set up alerts

2. **Error Tracking**
   - Use Sentry for error reporting
   - Monitor production errors
   - Alert on critical issues

3. **Log Aggregation**
   - Use ELK Stack or CloudWatch
   - Centralize logs
   - Analyze patterns

## Security Hardening

1. **Update System**
   ```bash
   sudo apt-get update && sudo apt-get upgrade -y
   ```

2. **Configure Firewall**
   ```bash
   sudo ufw default deny incoming
   sudo ufw default allow outgoing
   sudo ufw allow 22/tcp
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```

3. **Fail2Ban**
   ```bash
   sudo apt-get install -y fail2ban
   ```

## Backup & Recovery

1. **Database Backups**
   - Automated daily backups
   - Off-site backup storage
   - Test restore procedures

2. **Application Backups**
   - Git repository backups
   - Configuration backups
   - Disaster recovery plan

## Database Setup (if needed)

### MongoDB

1. **Install MongoDB**
   ```bash
   sudo apt-get install -y mongodb
   ```

2. **Start service**
   ```bash
   sudo systemctl start mongodb
   sudo systemctl enable mongodb
   ```

### PostgreSQL

1. **Install PostgreSQL**
   ```bash
   sudo apt-get install -y postgresql postgresql-contrib
   ```

2. **Create database**
   ```bash
   sudo -u postgres createdb secure_card_db
   ```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Memory Issues
```bash
# Increase Node.js memory
NODE_OPTIONS=--max-old-space-size=4096 node server.js
```

### Permission Denied
```bash
# Fix file permissions
sudo chown -R ubuntu:ubuntu /path/to/app
sudo chmod -R 755 /path/to/app
```

## Continuous Integration/Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run build
      - name: Deploy to Heroku
        run: |
          git push https://heroku:${{ secrets.HEROKU_API_KEY }}@git.heroku.com/${{ secrets.HEROKU_APP_NAME }}.git main
```

---

**Last Updated**: January 2024
