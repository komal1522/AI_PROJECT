# 🚀 GitHub Push Guide

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `intelligent-candidate-profiling` (or any name you prefer)
   - **Description**: "AI-powered candidate profiling platform with automated resume parsing and LinkedIn integration"
   - **Visibility**: Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Add Remote and Push

After creating the repository, run these commands:

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/komal1522/intelligent-candidate-profiling.git

# Rename branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

**Note**: Replace `intelligent-candidate-profiling` with your actual repository name if different.

## Alternative: Using SSH (if you have SSH keys set up)

```bash
git remote add origin git@github.com:komal1522/intelligent-candidate-profiling.git
git branch -M main
git push -u origin main
```

## Step 3: Verify

After pushing, visit your repository on GitHub:
`https://github.com/komal1522/intelligent-candidate-profiling`

You should see all your files there!

---

## Troubleshooting

### If you get "repository not found" error:
- Make sure you've created the repository on GitHub first
- Check that the repository name matches exactly
- Verify your GitHub username is correct

### If you get authentication error:
- You may need to use a Personal Access Token instead of password
- Go to GitHub Settings → Developer settings → Personal access tokens → Generate new token
- Use the token as your password when pushing

### If you want to update your git config:
```bash
git config --global user.name "Komal Singh"
git config --global user.email "your-email@example.com"
```

---

## Future Updates

After making changes, use these commands:

```bash
# Check what files changed
git status

# Add all changes
git add .

# Commit changes
git commit -m "Description of your changes"

# Push to GitHub
git push
```

---

**Happy Coding! 🎉**

