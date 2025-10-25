# GitHub Setup Guide

This guide will help you install Git and upload your project to GitHub.

---

## Step 1: Install Git

### For Windows:

1. Download Git from: https://git-scm.com/download/win
2. Run the installer
3. Follow the installation wizard (use default settings)
4. After installation, restart your terminal/command prompt

### Verify Installation:

Open a new Command Prompt and run:

```bash
git --version
```

You should see something like: `git version 2.x.x`

---

## Step 2: Configure Git (First Time Only)

Open Command Prompt and run these commands (replace with your info):

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## Step 3: Create a GitHub Account

1. Go to: https://github.com
2. Click "Sign up"
3. Fill in your details
4. Verify your email

---

## Step 4: Create a New Repository on GitHub

1. Log in to GitHub
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Repository name: `expense-tracker` (or any name you like)
5. Description: "Personal Expense Tracker Application"
6. Choose **Public** or **Private**
7. **DON'T** check "Initialize with README"
8. Click **"Create repository"**

---

## Step 5: Initialize Git in Your Project

Open Command Prompt and navigate to your project folder:

```bash
cd "C:\Users\ASUS\OneDrive\ドキュメント\AAKASHAPP"
```

Then run these commands:

### 5.1 Initialize Git Repository

```bash
git init
```

### 5.2 Add All Files

```bash
git add .
```

### 5.3 Make Your First Commit

```bash
git commit -m "Initial commit: Expense Tracker Application"
```

---

## Step 6: Connect to GitHub and Push

### 6.1 Add Remote Repository

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/expense-tracker.git
```

### 6.2 Rename Branch to Main

```bash
git branch -M main
```

### 6.3 Push to GitHub

```bash
git push -u origin main
```

Enter your GitHub username and password when prompted.

**Note:** If you use 2FA, you'll need a Personal Access Token instead of your password.

---

## Step 7: Creating a Personal Access Token (if needed)

If Git asks for authentication:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name like "Expense Tracker"
4. Check the "repo" scope
5. Click "Generate token"
6. Copy the token (you won't see it again!)
7. Use this token instead of your password

---

## Your Project Files to Commit

The `.gitignore` file will automatically exclude:
- `node_modules/` folder (dependencies)
- Logs and temporary files
- Environment variables
- Database files (except database.sql)

This means you're sharing only the source code, not downloaded packages.

---

## Update Your Repository (After Changes)

When you make changes to your code:

```bash
git add .
git commit -m "Description of changes"
git push
```

---

## View Your Project on GitHub

After pushing, visit:

```
https://github.com/YOUR_USERNAME/expense-tracker
```

---

## Troubleshooting

### "git is not recognized"

- Make sure Git is installed
- Restart your command prompt
- Check if Git is in your PATH

### "Permission denied (publickey)"

- You're using SSH instead of HTTPS
- Use HTTPS URL for remote origin

### "Authentication failed"

- Use a Personal Access Token instead of password
- Make sure 2FA is enabled on GitHub

### "Connection refused"

- Check your internet connection
- Try again in a few minutes

---

## Quick Reference

| Command | Description |
|---------|-------------|
| `git init` | Initialize repository |
| `git add .` | Stage all files |
| `git commit -m "message"` | Commit changes |
| `git push` | Upload to GitHub |
| `git status` | Check repository status |
| `git log` | View commit history |

---

## What Gets Uploaded

✅ **Uploaded:**
- All `.js`, `.html`, `.css` files
- `package.json`
- `README.md`
- `database.sql`
- Documentation files

❌ **NOT Uploaded:**
- `node_modules/` (dependencies)
- `.env` files (passwords)
- Logs and temporary files

---

## Security Note

⚠️ **Important:** Your `server.js` file contains database passwords.

**Before pushing to a PUBLIC repository:**

1. Consider making the repository **PRIVATE**
2. Or create a `.env` file for sensitive data
3. Update `.gitignore` to exclude credentials

---

**Need Help?** Check out [GitHub Docs](https://docs.github.com) or [Git Documentation](https://git-scm.com/doc)
