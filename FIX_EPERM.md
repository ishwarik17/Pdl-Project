# Quick Fix for EPERM Error on MacBook 🍎

## What is EPERM Error?

`EPERM` means "Error PERMission" - npm doesn't have permission to write files.

---

## ⚡ Quick Fix (Try This First)

### Option 1: Fix npm Permissions (Recommended - 2 minutes)

Open Terminal and run these commands **one by one**:

```bash
# 1. Create a safe directory for npm
mkdir ~/.npm-global

# 2. Tell npm to use this directory
npm config set prefix '~/.npm-global'

# 3. Add to your PATH (for zsh - default on Mac)
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc

# 4. Reload your shell
source ~/.zshrc

# 5. Now try npm install
cd ~/Downloads/"PDL website"
npm install
```

**If you're using bash (older Mac):**
```bash
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bash_profile
source ~/.bash_profile
```

---

### Option 2: Fix Project Folder Permissions

If Option 1 doesn't work:

```bash
# Fix ownership of the project folder
sudo chown -R $(whoami) ~/Downloads/"PDL website"

# Fix permissions
chmod -R 755 ~/Downloads/"PDL website"

# Remove problematic files
cd ~/Downloads/"PDL website"
rm -rf node_modules package-lock.json

# Try install again
npm install
```

---

### Option 3: Use the Auto-Fix Script

I created a script that fixes this automatically:

```bash
cd ~/Downloads/"PDL website"
chmod +x fix-permissions.sh
./fix-permissions.sh
```

Then restart Terminal and try:
```bash
npm install
```

---

## 🔍 Common EPERM Scenarios

### Error: "EPERM: operation not permitted, rename"
**Fix:**
```bash
# Close any programs using the folder (VS Code, Finder, etc.)
# Then:
cd ~/Downloads/"PDL website"
rm -rf node_modules
npm cache clean --force
npm install
```

### Error: "EPERM: operation not permitted, unlink"
**Fix:**
```bash
# Fix folder permissions
sudo chown -R $(whoami) ~/Downloads/"PDL website"
chmod -R 755 ~/Downloads/"PDL website"

# Remove and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Error: "EPERM: operation not permitted, mkdir"
**Fix:**
```bash
# Fix npm prefix (see Option 1 above)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
source ~/.zshrc
npm install
```

---

## 🚨 If Nothing Works

### Complete Reset (Last Resort)

```bash
# 1. Close all programs (VS Code, Finder, Terminal windows)

# 2. Delete everything and start fresh
cd ~/Downloads/"PDL website"
rm -rf node_modules package-lock.json

# 3. Fix npm
mkdir -p ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
source ~/.zshrc

# 4. Fix folder
sudo chown -R $(whoami) ~/Downloads/"PDL website"
chmod -R 755 ~/Downloads/"PDL website"

# 5. Clear cache
npm cache clean --force

# 6. Install
npm install
```

---

## ✅ Verify It's Fixed

After running the fix, check:

```bash
# Check npm prefix (should show ~/.npm-global)
npm config get prefix

# Check folder permissions (should show your username)
ls -la ~/Downloads/"PDL website" | head -3
```

---

## 💡 Prevention Tips

1. **Never use `sudo npm install`** - it causes more problems
2. **Keep projects in your home directory** (not system folders)
3. **Close VS Code/Finder** before running npm install
4. **Use the npm prefix fix** (Option 1) to avoid future issues

---

## 📋 Step-by-Step Checklist

- [ ] Close VS Code, Finder windows showing the project
- [ ] Run: `mkdir ~/.npm-global`
- [ ] Run: `npm config set prefix '~/.npm-global'`
- [ ] Run: `echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc`
- [ ] Run: `source ~/.zshrc`
- [ ] Run: `cd ~/Downloads/"PDL website"`
- [ ] Run: `rm -rf node_modules package-lock.json` (if exists)
- [ ] Run: `npm install`

**If still getting EPERM:**
- [ ] Run: `sudo chown -R $(whoami) ~/Downloads/"PDL website"`
- [ ] Run: `chmod -R 755 ~/Downloads/"PDL website"`
- [ ] Run: `npm install` again

---

## 🎯 Most Common Solution

**90% of EPERM errors are fixed by this:**

```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
source ~/.zshrc
cd ~/Downloads/"PDL website"
npm install
```

**That's it!** This prevents npm from trying to write to system directories.

---

## Still Having Issues?

1. **Copy the exact error message** and share it
2. **Check what's using the folder:**
   ```bash
   lsof +D ~/Downloads/"PDL website"
   ```
3. **Try installing in a different location:**
   ```bash
   cp -r ~/Downloads/"PDL website" ~/hotel-kai
   cd ~/hotel-kai
   npm install
   ```

---

**After fixing, you should see:**
```
added 234 packages, and audited 235 packages in 45s
```

✅ No EPERM errors!
✅ Ready to run the website!

