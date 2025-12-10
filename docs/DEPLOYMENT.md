# Deployment Guide

## Prerequisites

- Node.js 18+ and npm 9+
- Anthropic API Key
- Google Cloud Project with Sheets API enabled

## Local Development Setup

### 1. Install Dependencies

```bash
# Root dependencies
npm install

# Install all workspace dependencies
cd frontend && npm install
cd ../backend && npm install
cd ..
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your credentials
nano .env  # or use your preferred editor
```

Required environment variables:
- `ANTHROPIC_API_KEY`: Your Anthropic API key
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret
- `GOOGLE_REDIRECT_URI`: OAuth callback URL

### 3. Initialize Database

```bash
npm run db:init
```

This creates the SQLite database with all required tables.

### 4. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
npm run dev:backend  # Backend on port 3001
npm run dev:frontend # Frontend on port 5173
```

## Production Deployment

### Option 1: Docker Deployment

1. **Build and run with Docker Compose:**

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f
```

2. **Environment Configuration:**
   - Ensure `.env` file is present with production credentials
   - Update `GOOGLE_REDIRECT_URI` to match your production domain

3. **Access Application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

### Option 2: Manual Deployment

1. **Build Applications:**

```bash
# Build backend
cd backend
npm run build

# Build frontend
cd ../frontend
npm run build
```

2. **Set up Production Server:**

```bash
# Install PM2 for process management
npm install -g pm2

# Start backend
cd backend
pm2 start dist/server.js --name "iam-lead-qualifier-backend"

# Serve frontend (using nginx or similar)
# Copy frontend/dist to your web server directory
```

3. **Configure Nginx (Optional):**

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /path/to/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 3: Cloud Platform Deployment

#### Deploy to Heroku

1. **Create Heroku apps:**

```bash
# Backend
heroku create iam-lead-qualifier-backend
heroku config:set ANTHROPIC_API_KEY=your_key -a iam-lead-qualifier-backend
heroku config:set GOOGLE_CLIENT_ID=your_id -a iam-lead-qualifier-backend
# ... set other environment variables

# Deploy
git subtree push --prefix backend heroku main
```

#### Deploy to AWS

1. **Use AWS Elastic Beanstalk or ECS**
2. **Configure environment variables in AWS Console**
3. **Set up RDS for database (optional, can use SQLite)**

## Post-Deployment Configuration

### 1. Google OAuth Setup

1. Go to Google Cloud Console
2. Navigate to APIs & Services > Credentials
3. Update OAuth 2.0 redirect URIs to include production URL:
   - `https://your-domain.com/auth/google/callback`

### 2. Database Backups

```bash
# Backup database
cp data/leads.db data/leads.db.backup

# Schedule automated backups (cron example)
0 2 * * * cp /path/to/data/leads.db /path/to/backups/leads-$(date +\%Y\%m\%d).db
```

### 3. Monitoring

Set up monitoring for:
- API uptime
- Database size
- Error rates
- API quota usage

Recommended tools:
- PM2 monitoring
- Sentry for error tracking
- New Relic or DataDog for performance

## Security Considerations

1. **API Keys:**
   - Never commit `.env` file
   - Use environment variable management (AWS Secrets Manager, HashiCorp Vault)
   - Rotate keys regularly

2. **Database:**
   - Regular backups
   - Encrypt sensitive data
   - Limit database access

3. **Network:**
   - Use HTTPS in production
   - Configure CORS properly
   - Implement rate limiting

4. **Authentication:**
   - Implement user authentication for production
   - Use secure session management
   - Add CSRF protection

## Maintenance

### Database Maintenance

```bash
# Vacuum database (optimize)
sqlite3 data/leads.db "VACUUM;"

# Check database integrity
sqlite3 data/leads.db "PRAGMA integrity_check;"
```

### Log Management

```bash
# View PM2 logs
pm2 logs

# Clear old logs
pm2 flush
```

### Updates

```bash
# Pull latest code
git pull origin main

# Install dependencies
npm install

# Rebuild
npm run build

# Restart services
pm2 restart all
```

## Troubleshooting

### Issue: Port already in use
```bash
# Find process using port
lsof -i :3001
# or
netstat -ano | findstr :3001

# Kill process
kill -9 <PID>
```

### Issue: Database locked
```bash
# Close all connections
pm2 stop all

# Remove lock files
rm data/*.db-shm data/*.db-wal

# Restart
pm2 start all
```

### Issue: Out of memory
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" npm run start
```

## Performance Optimization

1. **Database Indexes:**
   - Already configured in schema.sql
   - Monitor slow queries

2. **API Rate Limiting:**
   - Configure in `.env`: `MAX_REQUESTS_PER_MINUTE`
   - Adjust Claude batch size: `CLAUDE_BATCH_SIZE`

3. **Caching:**
   - Implement Redis for session caching (optional)
   - Cache static assets with CDN

## Scaling

### Horizontal Scaling

1. **Use Redis for shared state:**
   - Session storage
   - Queue management

2. **Load Balancer:**
   - Configure nginx or AWS ALB
   - Health check endpoint: `/api/health`

3. **Database:**
   - Consider PostgreSQL for multi-instance deployments
   - Use read replicas for analytics

## Backup and Disaster Recovery

### Automated Backups

```bash
#!/bin/bash
# backup.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"

# Backup database
cp data/leads.db $BACKUP_DIR/leads_$DATE.db

# Backup uploads
tar -czf $BACKUP_DIR/uploads_$DATE.tar.gz uploads/

# Keep only last 7 days
find $BACKUP_DIR -name "leads_*.db" -mtime +7 -delete
find $BACKUP_DIR -name "uploads_*.tar.gz" -mtime +7 -delete
```

### Recovery Procedure

1. Stop application
2. Restore database from backup
3. Restore uploads directory
4. Restart application
5. Verify functionality

## Support

For deployment assistance, contact the development team.
