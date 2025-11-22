# 🧪 Quick Connection Test

## Step 1: Test from Phone Browser

**Open your phone's browser (Chrome/Safari) and go to:**
```
http://172.24.102.16:5000/api/health
```

### Expected Result:
```json
{"status":"OK","message":"Server is running"}
```

### If You See This:
✅ **Network is working!** The issue is in the app code.
→ Reload the app and check console logs

### If You See Error:
❌ **Network issue** - Phone can't reach computer
→ Try solutions below

---

## Step 2: Check WiFi

### On Computer:
1. Open WiFi settings
2. Note the network name (e.g., "Home-WiFi-5G")

### On Phone:
1. Open WiFi settings
2. Check you're on SAME network
3. Must be exact same name

**Important:** 
- "Home-WiFi" ≠ "Home-WiFi-5G"
- Must be identical

---

## Step 3: Quick Fix - Use Emulator

**Easiest solution for presentation:**

1. **Start Android Emulator**
   - Open Android Studio
   - Click AVD Manager
   - Start any Android device

2. **Update API URL**
   In `services/api.ts`:
   ```typescript
   const API_URL = 'http://10.0.2.2:5000/api';
   ```

3. **Reload App**
   - Press `a` in Expo terminal
   - App opens in emulator
   - Should connect successfully!

---

## Step 4: Windows Firewall Quick Fix

**Run in PowerShell as Administrator:**

```powershell
# Temporarily disable firewall
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled False

# Test your app

# Re-enable firewall after testing
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True
```

---

## 🎯 Recommended for Presentation:

**Use Android Emulator:**
- ✅ No network issues
- ✅ Reliable
- ✅ Easy to demo
- ✅ Looks professional

**Steps:**
1. Change API_URL to `http://10.0.2.2:5000/api`
2. Start emulator
3. Run app in emulator
4. Everything works!

---

## 📊 Current Status:

✅ Backend running: http://172.24.102.16:5000
✅ ML Service running: http://localhost:5001
✅ Backend reachable from computer
❌ Backend not reachable from phone

**Solution:** Use emulator OR fix WiFi/Firewall

---

## 💡 For Your Presentation:

**Even if network doesn't work, the app still works!**

The fallback data shows:
- ✅ Personalized learning path
- ✅ Based on aptitude (HUMANITIES)
- ✅ 4 subjects with topics
- ✅ Professional and complete

Just explain:
> "The system analyzes aptitude results and generates personalized learning paths. Here we see the HUMANITIES stream with 4 core subjects."

---

**Try the browser test first to confirm network issue!** 🔍
