# Fix npm Install Permission Errors on MacBook 🍎

## Common Permission Errors

You might see errors like:
- `EACCES: permission denied`
- `Error: EACCES: permission denied, mkdir`
- `npm ERR! code EACCES`
- `Permission denied` when installing packages

---

## Solution 1: Fix npm Permissions (Recommended)

### Step 1: Check Current npm Configuration
```bash
npm config get prefix
```

### Step 2: Create a Directory for Global Packages
```bash
mkdir ~/.npm-global
```

### Step 3: Configure npm to Use This Directory
```bash
npm config set prefix '~/.npm-global'
```

### Step 4: Add to Your Shell Profile
```bash
# For zsh (default on newer Macs)
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
source ~/.zshrc

# For bash (older Macs)
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bash_profile
source ~/.bash_profile
```

### Step 5: Verify
```bash
npm config get prefix
# Should show: /Users/yourusername/.npm-global
```

### Step 6: Try npm install Again
```bash
cd ~/Downloads/"PDL website"
npm install
```

---

## Solution 2: Use sudo (Quick Fix - Not Recommended)

⚠️ **Warning:** Using sudo can cause security issues. Only use if Solution 1 doesn't work.

```bash
sudo npm install
```

**Why not recommended:** This installs packages with root permissions, which can cause issues later.

---

## Solution 3: Fix Project Folder Permissions

If the error is about the project folder:

### Check Current Permissions
```bash
cd ~/Downloads
ls -la "PDL website"
```

### Fix Permissions
```bash
# Give yourself full access to the folder
sudo chown -R $(whoami) ~/Downloads/"PDL website"

# Make sure you can read/write
chmod -R 755 ~/Downloads/"PDL website"
```

### Try npm install Again
```bash
cd ~/Downloads/"PDL website"
npm install
```

---

## Solution 4: Clear npm Cache

Sometimes corrupted cache causes issues:

```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install
```

---

## Solution 5: Use Node Version Manager (nvm) - Best Long-term Solution

This completely avoids permission issues:

### Install nvm
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

### Restart Terminal or Reload
```bash
source ~/.zshrc
# or
source ~/.bash_profile
```

### Install Node.js via nvm
```bash
# Install latest LTS version
nvm install --lts

# Use it
nvm use --lts

# Verify
node --version
npm --version
```

### Now Try npm install
```bash
cd ~/Downloads/"PDL website"
npm install
```

---

## Solution 6: Fix Specific Permission Errors

### Error: "Cannot access /usr/local/lib/node_modules"
```bash
# Fix ownership
sudo chown -R $(whoami) /usr/local/lib/node_modules
sudo chown -R $(whoami) /usr/local/bin
```

### Error: "Permission denied" in project folder
```bash
# Fix project folder
cd ~/Downloads
sudo chown -R $(whoami) "PDL website"
chmod -R 755 "PDL website"
```

### Error: "EACCES: permission denied, open package-lock.json"
```bash
# Remove and recreate
cd ~/Downloads/"PDL website"
rm -f package-lock.json
npm install
```

---

## Quick Diagnostic Commands

Run these to check your setup:

```bash
# Check npm version
npm --version

# Check node version
node --version

# Check npm prefix (where packages install)
npm config get prefix

# Check who owns the project folder
ls -la ~/Downloads/"PDL website" | head -5

# Check npm cache location
npm config get cache
```

---

## Step-by-Step Fix (Try in Order)

### 1. First, try clearing cache:
```bash
npm cache clean --force
npm install
```

### 2. If that doesn't work, fix npm prefix:
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
source ~/.zshrc
npm install
```

### 3. If still failing, fix folder permissions:
```bash
sudo chown -R $(whoami) ~/Downloads/"PDL website"
chmod -R 755 ~/Downloads/"PDL website"
npm install
```

### 4. Last resort - use nvm:
```bash
# Install nvm (see Solution 5 above)
# Then reinstall Node.js via nvm
npm install
```

---

## Common Error Messages & Fixes

| Error Message | Solution |
|--------------|----------|
| `EACCES: permission denied` | Use Solution 1 (fix npm prefix) |
| `Cannot access /usr/local/` | Use Solution 6 (fix ownership) |
| `Permission denied` on project folder | Use Solution 3 (fix folder permissions) |
| `npm ERR! code EACCES` | Use Solution 1 or Solution 5 (nvm) |
| `EACCES: permission denied, mkdir` | Use Solution 1 (fix npm prefix) |

---

## Prevention Tips

1. **Never use sudo with npm install** (except as last resort)
2. **Use nvm** to manage Node.js versions (Solution 5)
3. **Keep project folders in your home directory** (not system directories)
4. **Use npm config set prefix** to avoid system directory issues

---

## Still Having Issues?

1. **Check the exact error message** - copy it and search online
2. **Check npm version**: `npm --version` (should be 8+)
3. **Check Node version**: `node --version` (should be 18+)
4. **Try installing in a different location**:
   ```bash
   # Copy project to home directory
   cp -r ~/Downloads/"PDL website" ~/hotel-kai
   cd ~/hotel-kai
   npm install
   ```

---

## Success Indicators

When npm install works correctly, you should see:
```
added 234 packages, and audited 235 packages in 45s
```

✅ No permission errors
✅ Packages installed successfully
✅ Ready to run the website!

---

**After fixing permissions, try:**
```bash
cd ~/Downloads/"PDL website"
npm install
```

If it works, you'll see packages being installed! 🎉

