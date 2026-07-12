# 🕵️ Bureau of Digital Investigations (BDI)

An interactive detective-themed educational game that teaches Media and Information Literacy (MIL) through engaging investigations, fictional cases, and critical thinking.

---

## 👥 Team

- Priyanshi Jain
- Shreya Dwivedi
- Shreyansh Jain
- Shriya Mohan
- Shruti Kumari
- Tiya Singh

---

## 📌 Project Overview

Bureau of Digital Investigations (BDI) is a mobile detective game where players become digital investigators and solve fictional cases involving misinformation, manipulated media, AI-generated content, scams, bias, clickbait, phishing, echo chambers, and other digital literacy challenges.

Instead of simply telling players whether something is true or false, the game encourages them to investigate evidence, analyze clues, think critically, and make informed decisions.

The goal is to improve Media and Information Literacy (MIL) through interactive gameplay.

## 🎯 Features

- Detective-themed gameplay
- Fictional investigation cases
- Interactive clue collection
- Decision-based learning
- Educational feedback
- XP and reward system
- Detective notebook
- Progressive difficulty
- Gamified learning experience

---

## 🛠 Tech Stack

- Unity 6.5
- Universal Render Pipeline (URP)
- C#
- TextMeshPro
- Git & GitHub

---

## 📁 Project Structure

Assets/

    Art/
        Backgrounds/
        Characters/
        Evidence/
        Icons/
        Logos/
        UI/

    Audio/
        Music/
        SFX/

    Fonts/

    Materials/

    Prefabs/

    Resources/

    Scenes/
        Boot
        MainGame
        Graduation

    ScriptableObjects/

    Scripts/
        Managers/
        Gameplay/
        UI/
        Data/
        Utilities/

    Settings/

    UIAssets/

---

## 🎮 Game Flow

Main Menu

↓

Headquarters

↓

Mission Board

↓

Case Briefing

↓

Investigation

↓

Notebook

↓

Decision

↓

Investigation Report

↓

Rewards

↓

Next Mission

---

## 🌿 Git Workflow

Never commit directly to **main**.

Create a branch.

Example:

feature/ui

feature/story

feature/gameplay

feature/audio

feature/firebase

After completing your work:

Commit

↓

Push

↓

Create Pull Request

↓

Merge into main

---

👥 Team Work Distribution

👤 Shriya Mohan — Core Unity & Integration
Role: Integrates everyone's work into one complete game.

Responsibilities
Maintain the GitHub repository
Review and merge Pull Requests
Maintain project structure
Create and manage Unity scenes
Connect all UI screens together
Manage panel navigation
Final project integration before submission
Unity Tasks
Scene setup
Canvas organization
UI navigation flow
Panel switching
Overall project architecture
Scripts
GameManager.cs
UIManager.cs
SceneLoader.cs

👤 Priyanshi Jain — UI Implementation
Role: Converts Figma designs into functional Unity UI.

Responsibilities
Build all game screens in Unity
Design responsive layouts
Create user-friendly interface
Ensure consistent visual design
Screens
Main Menu
Headquarters
Mission Board
Case Brief
Investigation
Notebook
Decision
Report
Rewards
Settings
UI Elements
Buttons
Icons
Scroll Views
Progress Bars
XP Bar
Panels
Layout Groups
Images
Text (TextMesh Pro)
Note

Works only on UI.
No gameplay programming.

👤 Shruti Kumari — Gameplay & Investigation Logic
Role: Develops the game's core mechanics and player interactions.

Responsibilities
Investigation system
Decision-making mechanics
XP system
Progression logic
Game rules
Features
Clue selection
Evidence checking
Suspicion Meter
Decision Buttons
Score Calculation
XP Calculation
Unlock next mission
Scripts
InvestigationSystem.cs
DecisionSystem.cs
XPSystem.cs

👤 Shreya Dwivedi — Detective Cases & Educational Content
Role: Creates all educational and game content.

Responsibilities

Create complete detective cases including:

Fictional Headlines
Articles
Images
Evidence
Clues
Correct Answers
Wrong Options
Explanations
Learning Cards
Quiz Questions
Case Descriptions
XP Rewards
Workflow
Prepare all content in Google Docs or Excel
Organize each detective case separately
Content will later be imported into Unity

👤 Tiya Singh — Art & Game Assets
Role: Creates all visual assets used in the game.

Responsibilities

Design and export:

Game Logo
Backgrounds
Detective Character
Buttons
Icons
Evidence Cards
Badges
Certificates
UI Illustrations
Decorative Graphics
Tools
Figma
Canva
Adobe Illustrator
Photoshop
Output

Export all assets as optimized PNG images for Unity.

👤 Shreyansh Jain — Data Management & Firebase
Role: Handles game data storage and backend integration.

Responsibilities
Save player progress
Store XP
Track completed missions
Load detective cases
Manage local game data
Firebase integration (if required)
Leaderboard (optional)
Scripts
SaveManager.cs
CaseLoader.cs
FirebaseManager.cs
Technologies
Firebase
JSON
ScriptableObjects

## 📂 Naming Convention

Scenes

MainGame

Boot

Graduation

Scripts

GameManager

MissionManager

UIManager

AudioManager

CaseManager

Panels

MainMenuPanel

HQPanel

MissionBoardPanel

InvestigationPanel

ReportPanel

RewardPanel

---

## 🚀 How to Run

1. Clone the repository.
2. Open Unity Hub.
3. Click Add Existing Project.
4. Select the project folder.
5. Open using Unity 6.5.x.
6. Open MainGame scene.
7. Press Play.

---

## 🏆 Goal

To make Media and Information Literacy engaging, interactive, and accessible by allowing players to learn through investigation rather than memorization.

Think like a detective.
Question everything.
Verify before trusting.
