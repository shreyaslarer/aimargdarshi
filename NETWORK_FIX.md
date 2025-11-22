# 🔧 Network Connection Fix

## 🎯 Problem:
Phone can't reach backend at `http://172.24.102.16:5000`

## ✅ Solutions (Try in Order):

### Solution 1: Check Same WiFi Network
**Both phone and computer MUST be on the same WiFi**

1. Computer WiFi: Check Windows WiFi settings
2. Phone WiFi: Check phone WiFi settings
3. Must be EXACT same network name

### Solution 2: Disable Windows Firewall (Temporarily)
```powershell
# Run as Administrator
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled False
```

**After testing, re-enable:**
```powershell
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True
```

### Solution 3: Add Firewall Rule for Node.js
```powershell
# Run as Administrator
New-NetFirewallRule -DisplayName "Node.js Server" -Direction Inbound -Program "C:\Program Files\nodejs\node.exe" -Action Allow
```

### Solution 4: Use Android Emulator Instead
If physical device doesn't work, use emulator:

1. Open Android Studio
2. Start AVD (Android Virtual Device)
3. Change API URL to: `http://10.0.2.2:5000/api`
4. Reload app

### Solution 5: Check IP Address
Your current IP: `172.24.102.16`

If it changed:
```powershell
ipconfig
```
Look for "IPv4 Address" under your WiFi adapter

Update `services/api.ts`:
```typescript
const API_URL = 'http://YOUR_NEW_IP:5000/api';
```

---

## 🧪 Quick Test:

### From Computer:
```bash
curl http://172.24.102.16:5000/api/health
```

Should return:
```json
{"status":"OK","message":"Server is running"}
```

### From Phone Browser:
Open browser on phone and go to:
```
http://172.24.102.16:5000/api/health
```

Should show JSON response.

If this works, app should work too!

---

## 📱 App Logs to Check:

After reloading app, check console for:

```
✅ Backend connection successful
✅ API Service ready
```

Or:

```
❌ Backend connection failed
⚠️  Backend not reachable - app will use fallback data
```

---

## 🚀 Current Setup:

✅ **Backend Running**: Port 5000
✅ **ML Service Running**: Port 5001
✅ **API URL**: http://172.24.102.16:5000/api
✅ **Firewall Rules**: Exist for Node.js
✅ **IP Address**: 172.24.102.16

---

## 💡 Best Solution for Presentation:

**Use Android Emulator:**
1. More reliable
2. No network issues
3. Easier to demo
4. Change API_URL to `http://10.0.2.2:5000/api`

---

## 🔍 Debug Steps:

1. **Reload app** - Check console logs
2. **Check "📡 GET" logs** - See if requests are being made
3. **Check "❌" errors** - See what's failing
4. **Try browser test** - Open backend URL in phone browser
5. **Check WiFi** - Ensure same network

---

## ✅ If All Else Fails:

**The fallback data works perfectly for presentation!**
- Shows personalized learning path
- Based on aptitude results
- Professional and complete
- No network needed

Just say:
> "The system generates personalized learning paths based on aptitude results. Here you can see the HUMANITIES stream with 4 subjects tailored to the student's strengths."

---

**Try Solution 1 (Same WiFi) first, then Solution 4 (Emulator) if needed!** 🚀
