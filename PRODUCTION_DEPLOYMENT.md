# Production Deployment Guide

## 🚀 Making Your App Production-Ready

This guide will help you deploy your application to production with all security and performance optimizations.

---

## ✅ Production Checklist

### Security
- [x] Helmet.js for security headers
- [x] Rate limiting enabled
- [x] CORS configured for production domains
- [x] Input validation on all endpoints
- [x] Error handling without exposing stack traces
- [x] Environment variables secured
- [x] JWT secret changed from default

### Performance
- [x] Compression middleware enabled
- [x] Frontend build optimized
- [x] Code splitting configured
- [x] Console logs removed in production
- [x] Source maps disabled in production

### Monitoring
- [x] Request logging
- [x] Error logging
- [ ] Error tracking service (Sentry - optional)
- [ ] Analytics (optional)

### Database
- [ ] Firebase configured (for permanent storage)
- [ ] Database backups configured

---

## 🔧 Production Configuration

### Step 1: Update Environment Variables

1. Copy production environment template:
   ```bash
   cp backend/.env.production.example backend/.env
   ```

2. Update `backend/.env` with production values:
   ```env
   NODE_ENV=production
   PORT=5000
   FRONTEND_URL=https://your-domain.com
   JWT_SECRET=your-super-secret-key-minimum-32-chars
   OPENAI_API_KEY=sk-proj-your-production-key
   ```

### Step 2: Build Frontend

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

### Step 3: Test Production Build Locally

```bash
# Test frontend
npm run preview

# Test backend
cd backend
NODE_ENV=production npm start
```

---

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Railway/Render (Backend)

#### Frontend (Vercel)
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel --prod`
3. Add environment variable: `VITE_API_URL=https://your-backend-url.com/api`

#### Backend (Railway)
1. Go to: https://railway.app
2. New Project → Deploy from GitHub
3. Add environment variables
4. Deploy!

### Option 2: Netlify (Frontend) + Heroku (Backend)

#### Frontend (Netlify)
1. Go to: https://netlify.com
2. Drag & drop `dist/` folder
3. Add environment variable: `VITE_API_URL=https://your-backend-url.com/api`

#### Backend (Heroku)
1. Install Heroku CLI
2. `heroku create your-app-name`
3. `git push heroku main`
4. Set environment variables in Heroku dashboard

### Option 3: AWS/DigitalOcean (Full Stack)

#### Using PM2 (Process Manager)
```bash
# Install PM2
npm install -g pm2

# Start backend
cd backend
pm2 start server.js --name candidate-api

# Save PM2 configuration
pm2 save
pm2 startup
```

---

## 🔒 Security Best Practices

### 1. Environment Variables
- ✅ Never commit `.env` files
- ✅ Use different keys for production
- ✅ Rotate keys regularly
- ✅ Use secrets management (AWS Secrets Manager, etc.)

### 2. API Security
- ✅ Rate limiting enabled (100 req/15min)
- ✅ CORS restricted to your domain
- ✅ Input validation on all endpoints
- ✅ Helmet.js security headers

### 3. Database Security
- ✅ Use Firebase with proper security rules
- ✅ Enable authentication
- ✅ Restrict database access

### 4. HTTPS
- ✅ Always use HTTPS in production
- ✅ SSL certificate required
- ✅ Redirect HTTP to HTTPS

---

## 📊 Monitoring & Logging

### Add Error Tracking (Optional)

#### Sentry Setup
1. Sign up: https://sentry.io
2. Install: `npm install @sentry/node`
3. Add to `backend/server.js`:
   ```javascript
   import * as Sentry from "@sentry/node"
   Sentry.init({ dsn: process.env.SENTRY_DSN })
   ```

### Add Logging Service (Optional)

#### Loggly Setup
1. Sign up: https://loggly.com
2. Update `backend/middleware/logger.js` to send logs

---

## 🚀 Quick Deploy Commands

### Build for Production
```bash
# Frontend
npm run build

# Backend (no build needed, but check dependencies)
cd backend
npm install --production
```

### Test Production Locally
```bash
# Frontend
npm run preview

# Backend
cd backend
NODE_ENV=production npm start
```

### Deploy Commands
```bash
# Vercel
vercel --prod

# Railway
railway up

# Heroku
git push heroku main

# PM2
pm2 start backend/server.js --name candidate-api
```

---

## 📝 Production Environment Variables

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.com/api
```

### Backend (.env)
```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-domain.com
JWT_SECRET=your-secret-key-min-32-chars
OPENAI_API_KEY=sk-proj-your-key
FIREBASE_SERVICE_ACCOUNT={...}
```

---

## ✅ Post-Deployment Checklist

- [ ] Test all API endpoints
- [ ] Verify CORS is working
- [ ] Check error handling
- [ ] Test rate limiting
- [ ] Verify HTTPS is enabled
- [ ] Check database connectivity
- [ ] Monitor error logs
- [ ] Set up alerts
- [ ] Configure backups
- [ ] Document deployment process

---

## 🐛 Troubleshooting

### CORS Errors
- Check `FRONTEND_URL` in backend `.env`
- Ensure frontend URL matches exactly
- Check browser console for CORS errors

### Rate Limiting Too Strict
- Adjust limits in `backend/server.js`
- Increase `max` value in rate limiter

### Build Errors
- Check Node.js version (18+)
- Clear `node_modules` and reinstall
- Check for missing dependencies

---

## 📚 Additional Resources

- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- Heroku Docs: https://devcenter.heroku.com
- PM2 Docs: https://pm2.keymetrics.io

---

**Your app is now production-ready!** 🎉

