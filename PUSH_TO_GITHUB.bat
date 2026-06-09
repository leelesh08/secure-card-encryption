@echo off
REM 📤 PUSH TO GITHUB - WINDOWS BATCH COMMANDS
REM Copy and paste these commands into PowerShell one by one

REM ============================================
REM STEP 1: REPLACE YOUR_USERNAME
REM ============================================
REM Edit this line with your GitHub username:
SET GITHUB_USERNAME=YOUR_USERNAME

REM ============================================
REM STEP 2: RUN THESE COMMANDS IN POWERSHELL
REM ============================================
REM Copy everything below and paste into PowerShell

REM Navigate to project directory
cd "c:\Users\DELL\OneDrive\Desktop\New folder (2)"

REM Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/secure-card-encryption.git

REM Rename branch to main
git branch -M main

REM Push to GitHub (will ask for credentials)
git push -u origin main

REM ============================================
REM THAT'S IT!
REM ============================================
REM Your project is now on GitHub!
REM View it at: https://github.com/YOUR_USERNAME/secure-card-encryption

REM ============================================
REM USEFUL COMMANDS
REM ============================================
REM
REM Check git status:
REM   git status
REM
REM View commits:
REM   git log --oneline
REM
REM See what changed:
REM   git diff
REM
REM Add and commit changes:
REM   git add .
REM   git commit -m "Your message"
REM   git push origin main
REM
REM Create new feature branch:
REM   git checkout -b feature/name
REM
REM List all branches:
REM   git branch -a
REM
REM ============================================
REM HAPPY CODING! 🚀
REM ============================================

PAUSE
