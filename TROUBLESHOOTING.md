# 🔧 TROUBLESHOOTING GUIDE

## Common Issues and Solutions

---

## 🚨 **DEPLOYMENT ISSUES**

### Issue: "Build Failed" on Vercel

**Symptoms:**
- Deployment fails during build process
- Red error messages in Vercel dashboard

**Solutions:**

1. **Check all files were uploaded to GitHub:**
   - Go to your GitHub repository
   - Verify you see all folders: `public/`, `src/`
   - Verify you see `package.json` in root directory

2. **Check package.json is valid:**
   - Open `package.json` in GitHub
   - Make sure it's proper JSON format
   - No extra commas or brackets

3. **Check Vercel build settings:**
   - Framework: "Create React App"
   - Build Command: (leave default)
   - Output Directory: (leave default)

4. **View build logs:**
   - Click on failed deployment
   - Read error message
   - Copy error and ask for help

---

## 🔌 **CONNECTION ISSUES**

### Issue: "Cannot connect to backend"

**Symptoms:**
- App loads but upload fails
- Error message about backend connection
- Network errors in browser console

**Solutions:**

1. **Verify environment variable:**
   - Go to Vercel project settings
   - Click "Environment Variables"
   - Check `REACT_APP_API_URL` exists
   - Verify URL is correct (no trailing slash)
   - Example: `https://smarts-analyzer-backend-production.up.railway.app`

2. **Check backend is running:**
   - Visit your backend URL in browser
   - You should see a health check response
   - If not, check Railway deployment

3. **Redeploy after adding environment variable:**
   - Go to Vercel "Deployments" tab
   - Find latest deployment
   - Click "..." menu → "Redeploy"
   - Wait for new deployment to complete

4. **Check CORS settings on backend:**
   - Backend must allow your Vercel URL
   - Contact backend administrator
   - Add your Vercel URL to CORS_ORIGIN

---

## 🌐 **WEBSOCKET ISSUES**

### Issue: "Real-time progress not updating"

**Symptoms:**
- Upload works but no progress shown
- Progress bar doesn't move
- No log messages appear

**Solutions:**

1. **Check WebSocket connection:**
   - Open browser DevTools (F12)
   - Go to Console tab
   - Look for "WebSocket connected" message
   - If not connected, check backend URL

2. **Check browser compatibility:**
   - Use modern browser (Chrome, Firefox, Safari, Edge)
   - Disable browser extensions temporarily
   - Try incognito/private mode

3. **Check backend WebSocket support:**
   - Verify backend has Socket.io running
   - Check Railway deployment logs
   - Ensure backend port is correct

---

## 📤 **UPLOAD ISSUES**

### Issue: "File upload fails"

**Symptoms:**
- Can't select file
- Upload button doesn't work
- Validation errors appear

**Solutions:**

1. **Check file is valid CSV:**
   - File must end in `.csv`
   - Must have required headers
   - Maximum 100 rows

2. **Check file size:**
   - Maximum 10MB per file
   - Large files may timeout
   - Try smaller test file first

3. **Check CSV format:**
   - Headers must match requirements
   - Dates in MM/DD/YYYY format
   - SIC codes: 4 digits
   - ZIP codes: 5 digits

4. **Clear browser cache:**
   - Ctrl+Shift+Delete (Windows)
   - Cmd+Shift+Delete (Mac)
   - Clear cache and reload

---

## 🎨 **DISPLAY ISSUES**

### Issue: "App looks broken or unstyled"

**Symptoms:**
- No colors or styling
- Layout is broken
- Missing fonts

**Solutions:**

1. **Check CSS loaded:**
   - Open DevTools (F12)
   - Go to Network tab
   - Reload page
   - Check for failed CSS requests

2. **Check fonts loaded:**
   - Look for IBM Plex fonts in Network tab
   - Google Fonts may be blocked by firewall
   - Try different network

3. **Clear browser cache:**
   - Hard refresh: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
   - Clear all cached data
   - Reload page

4. **Check browser compatibility:**
   - Use modern browser
   - Update to latest version
   - Disable compatibility mode

---

## 📱 **MOBILE ISSUES**

### Issue: "App doesn't work on mobile"

**Symptoms:**
- Buttons too small
- Layout broken on phone
- Can't upload files

**Solutions:**

1. **Use mobile browser:**
   - Safari on iOS
   - Chrome on Android
   - Edge on Windows Phone

2. **Check viewport:**
   - Page should scale automatically
   - Try portrait and landscape
   - Zoom out if needed

3. **File upload on mobile:**
   - Tap upload button
   - Select from Files app
   - Grant permissions if asked

---

## 🔐 **ENVIRONMENT VARIABLE ISSUES**

### Issue: "Environment variables not working"

**Symptoms:**
- Backend URL undefined
- Console errors about REACT_APP_API_URL
- App can't find backend

**Solutions:**

1. **Verify variable name:**
   - Must be EXACTLY: `REACT_APP_API_URL`
   - Case sensitive
   - Must start with `REACT_APP_`

2. **Add variable in Vercel:**
   - Project Settings → Environment Variables
   - Name: `REACT_APP_API_URL`
   - Value: Your Railway backend URL
   - Click "Add"

3. **Redeploy after adding:**
   - Variables only apply to NEW deployments
   - Must redeploy for changes to take effect
   - Go to Deployments → Redeploy

4. **Check variable in build logs:**
   - Look for environment variables section
   - Should show REACT_APP_API_URL (value hidden)

---

## 🐛 **DEBUGGING TIPS**

### How to debug issues:

1. **Open Browser DevTools:**
   - Press F12 (Windows) or Cmd+Option+I (Mac)
   - Go to Console tab
   - Look for red error messages

2. **Check Network Tab:**
   - Shows all requests
   - Look for failed requests (red)
   - Check request/response details

3. **Read error messages:**
   - Copy exact error text
   - Search online for solution
   - Ask for help with error details

4. **Test in steps:**
   - First: Does app load?
   - Second: Can you select file?
   - Third: Does upload work?
   - Fourth: Does progress show?
   - Fifth: Do results display?

---

## 📞 **GETTING HELP**

### Before asking for help, gather:

1. **Error messages:**
   - Take screenshot of error
   - Copy exact text from console
   - Note when error occurs

2. **Your setup:**
   - Browser name and version
   - Operating system
   - Backend URL
   - Vercel deployment URL

3. **Steps to reproduce:**
   - What you did before error
   - What you expected to happen
   - What actually happened

4. **Logs:**
   - Browser console logs
   - Vercel build logs
   - Railway backend logs (if relevant)

### Where to get help:

- **Vercel:** vercel.com/support
- **GitHub:** github.com/community
- **React:** react.dev/community
- **Stack Overflow:** stackoverflow.com

---

## ✅ **PREVENTION CHECKLIST**

To avoid issues:

- [ ] Use modern, updated browser
- [ ] Check all files uploaded to GitHub
- [ ] Verify environment variables in Vercel
- [ ] Test backend is running before deploying
- [ ] Validate CSV format before uploading
- [ ] Clear cache when making changes
- [ ] Bookmark working deployment URL
- [ ] Document any custom settings

---

## 🎯 **QUICK FIXES**

**Most common fixes:**

1. ✅ Redeploy in Vercel
2. ✅ Clear browser cache
3. ✅ Check environment variables
4. ✅ Verify backend is running
5. ✅ Try different browser

**When in doubt:**
1. Check the console (F12)
2. Read the error message
3. Copy the error
4. Ask for help with details

---

**Remember: Most issues are simple configuration problems that are easy to fix!**
