#!/bin/bash
# 📤 PUSH TO GITHUB - QUICK COMMANDS

# This file contains all the commands needed to push your project to GitHub
# Just replace YOUR_USERNAME with your actual GitHub username

# ============================================
# STEP 1: Create Repository on GitHub
# ============================================
# Go to: https://github.com/new
# Fill in:
#   - Repository name: secure-card-encryption
#   - Description: Client-side encryption implementation for sensitive financial data protection
#   - Visibility: Public (or Private if you prefer)
# Click: Create repository

# ============================================
# STEP 2: Copy your repository URL
# ============================================
# After creating, you'll see your repository URL
# It will look like one of these:
#   HTTPS: https://github.com/YOUR_USERNAME/secure-card-encryption.git
#   SSH:   git@github.com:YOUR_USERNAME/secure-card-encryption.git

# ============================================
# STEP 3: Run these commands in PowerShell
# ============================================

# Navigate to project folder
cd "c:\Users\DELL\OneDrive\Desktop\New folder (2)"

# Add remote repository (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/secure-card-encryption.git

# Rename branch to main (GitHub's default)
git branch -M main

# Push to GitHub
git push -u origin main

# ============================================
# THAT'S IT! Your code is now on GitHub!
# ============================================

# View your repository at:
# https://github.com/YOUR_USERNAME/secure-card-encryption

# ============================================
# VERIFY EVERYTHING WORKED
# ============================================

# Check your remotes
git remote -v

# Check your branches
git branch -a

# View commits
git log --oneline

# ============================================
# NEXT TIME YOU WANT TO PUSH
# ============================================

# After making changes:
git add .
git commit -m "Your message describing the changes"
git push origin main

# ============================================
# USEFUL COMMANDS
# ============================================

# View git status
git status

# See what changed in last commit
git log -p -n 1

# Create a new feature branch
git checkout -b feature/your-feature-name

# Switch back to main
git checkout main

# ============================================
# IF YOU NEED HELP
# ============================================

# Get current remote URL
git remote get-url origin

# Change remote URL
git remote set-url origin https://github.com/YOUR_USERNAME/secure-card-encryption.git

# Remove remote (if needed)
git remote remove origin

# Reset git if something goes wrong
git reset --hard HEAD

# ============================================
# HAPPY PUSHING! 🚀
# ============================================
