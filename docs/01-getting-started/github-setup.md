# GitHub Setup Guide

This guide will help you connect your project to GitHub and set up version control.

## Prerequisites

- A GitHub account ([sign up here](https://github.com/signup) if you don't have one)
- Git installed on your computer ([download here](https://git-scm.com/downloads))

## Step 1: Create a GitHub Repository

1. **Go to GitHub** and sign in to your account
2. **Click the "+" icon** in the top right corner
3. **Select "New repository"**
4. **Fill in the repository details:**
   - Repository name: Your project name (e.g., `my-awesome-app`)
   - Description: Optional description of your project
   - Visibility: Choose **Public** (free) or **Private** (requires GitHub Pro or organization)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. **Click "Create repository"**

## Step 2: Connect Your Local Project to GitHub

### Option A: Using HTTPS (Recommended for beginners)

1. **Copy the repository URL** from GitHub (click the green "Code" button, select HTTPS, copy the URL)

2. **Open terminal in your project directory** and run:

   ```bash
   # Initialize git if not already initialized
   git init

   # Add the remote repository
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

   # Stage all files
   git add .

   # Create your first commit
   git commit -m "Initial commit: Project setup"

   # Push to GitHub
   git push -u origin main
   ```

3. **If prompted for credentials:**
   - Username: Your GitHub username
   - Password: Use a **Personal Access Token** (see Step 3 below)

### Option B: Using SSH (Recommended for advanced users)

1. **Set up SSH keys** (if you haven't already):

   ```bash
   # Generate SSH key
   ssh-keygen -t ed25519 -C "your_email@example.com"

   # Start SSH agent
   eval "$(ssh-agent -s)"

   # Add key to SSH agent
   ssh-add ~/.ssh/id_ed25519
   ```

2. **Add SSH key to GitHub:**
   - Copy your public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to GitHub → Settings → SSH and GPG keys → New SSH key
   - Paste your public key and save

3. **Connect your repository:**
   ```bash
   git init
   git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
   git add .
   git commit -m "Initial commit: Project setup"
   git push -u origin main
   ```

## Step 3: Create a Personal Access Token (for HTTPS)

If using HTTPS, you'll need a Personal Access Token instead of your password:

1. **Go to GitHub** → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. **Click "Generate new token (classic)"**
3. **Configure the token:**
   - Note: "My Project Git Access"
   - Expiration: Choose your preference (90 days recommended)
   - Scopes: Check **`repo`** (full control of private repositories)
4. **Click "Generate token"**
5. **Copy the token immediately** (you won't see it again!)
6. **Use this token as your password** when pushing to GitHub

## Step 4: Verify Your Setup

1. **Check your remote connection:**

   ```bash
   git remote -v
   ```

   You should see your repository URL listed.

2. **Visit your GitHub repository** - You should see all your files there!

3. **Make a test change:**

   ```bash
   # Make a small change to a file
   echo "# Test" >> README.md

   # Commit and push
   git add README.md
   git commit -m "Test: Verify GitHub connection"
   git push
   ```

4. **Refresh your GitHub repository** - You should see the new commit!

## Regular Workflow

After making changes to your code:

```bash
# 1. Check what changed
git status

# 2. Stage your changes
git add .
# Or stage specific files: git add src/app/page.tsx

# 3. Commit with a descriptive message
git commit -m "Add feature: user authentication"

# 4. Push to GitHub
git push
```

## Troubleshooting

### "Repository not found" error

- Check that the repository URL is correct
- Verify you have access to the repository (if it's private)
- Make sure you're authenticated (check with `git config --global user.name` and `git config --global user.email`)

### "Permission denied" error

- For HTTPS: Make sure you're using a Personal Access Token, not your password
- For SSH: Verify your SSH key is added to GitHub and your SSH agent is running

### "Branch 'main' has no upstream branch"

- Run: `git push -u origin main` (the `-u` flag sets the upstream)

### "Updates were rejected"

- Someone else pushed changes to the repository
- Pull first: `git pull origin main`
- Resolve any conflicts, then push again: `git push`

## Best Practices

1. **Commit often** - Small, frequent commits are better than large, infrequent ones
2. **Write clear commit messages** - Describe what changed and why
3. **Don't commit sensitive data** - Never commit `.env.local` or API keys
4. **Use branches for features** - Create feature branches for new work:
   ```bash
   git checkout -b feature/new-feature
   # Make changes
   git commit -m "Add new feature"
   git push -u origin feature/new-feature
   ```
5. **Keep your main branch clean** - Only merge tested, working code to main

## Next Steps

- Set up GitHub Actions for CI/CD (see deployment docs)
- Configure branch protection rules
- Add collaborators to your repository
- Set up GitHub Pages for documentation

For more Git help, see the [official Git documentation](https://git-scm.com/doc).
