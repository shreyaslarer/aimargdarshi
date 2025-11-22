# Backend Server Setup

## Quick Start

### Option 1: Using Batch File (Recommended)
```bash
cd backend
start-server.bat
```

### Option 2: Manual Start
```bash
cd backend
node server.js
```

## Server URLs

- **Local Access**: http://localhost:5000
- **Network Access**: http://172.24.102.16:5000
- **Health Check**: http://172.24.102.16:5000/api/health

## Important Notes

1. **App Works Offline**: The app is designed to work perfectly without the backend server. All features have local fallbacks.

2. **No Errors**: Network errors are now handled silently. The app will automatically use local data when the backend is unavailable.

3. **When to Start Backend**:
   - Only start the backend if you need:
     - Real-time leaderboards
     - Cross-device sync
     - Backend-powered AI features
   - For testing and demos, the app works great without it!

4. **Environment Variables**: Make sure `.env` file exists in the backend folder with:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### MongoDB Connection Issues
- Check if MongoDB is running
- Verify MONGODB_URI in .env file
- Ensure network connectivity

## Professional Setup

For production deployment:
1. Use PM2 or similar process manager
2. Set up proper logging
3. Configure CORS for your domain
4. Use environment-specific configs
5. Set up SSL/TLS certificates
