# 🎒 Lost Bag Finder
### Smart Lost Bag Management System for Public Transport

<p align="center">
  <img src="public/logo.png" alt="Lost Bag Finder Logo" width="180"/>
</p>

<p align="center">
  <b>A Smart Web Platform that connects Passengers and Transport Staff to recover lost bags efficiently.</b>
</p>

---

## 📖 About the Project

**Lost Bag Finder** is a modern web-based platform developed to solve one of the most common problems faced during bus travel—**lost luggage**.

Every day, thousands of passengers accidentally leave their bags inside buses. The current recovery process is mostly manual, time-consuming, and unorganized. Passengers often do not know whom to contact, where the bag is stored, or whether it has been found.

Our platform provides a **centralized digital system** where transport staff can upload details of found bags, and passengers can easily search for them using travel details.

This project aims to improve communication between passengers and transport authorities while making the recovery process faster, more transparent, and more efficient.

---

# 🚀 Problem Statement

Current transport systems face several challenges:

- ❌ Manual paper-based records
- ❌ No centralized lost & found database
- ❌ Poor communication between passengers and staff
- ❌ Time-consuming recovery process
- ❌ No digital search platform

---

# 💡 Proposed Solution

Lost Bag Finder provides a digital ecosystem where:

1. Transport staff upload lost bag details.
2. Images are stored securely.
3. Passenger searches using route and date.
4. Passenger submits claim request.
5. Staff verifies ownership.
6. Bag is returned safely.

---

# ✨ Key Features

### 👤 Passenger Module

- User Registration & Login
- Search Lost Bags
- Route-based Search
- Date Filtering
- View Bag Images
- Claim Lost Bag
- Profile Management
- Search History

---

### 🚌 Transport Staff Module

- Secure Login
- Upload Lost Bags
- Add Route Details
- Upload Images
- Update Bag Status
- Manage Lost Bag Records

---

### 🛠 Admin Module

- Dashboard
- Manage Users
- Manage Staff
- Verify Claims
- Monitor Reports
- Database Management

---

### 🔐 Security Features

- Firebase Authentication
- Role-based Access
- Cloud Storage
- Secure Database

---

# ⚙️ Technology Stack

## Frontend

- Next.js
- React.js
- TypeScript
- HTML5
- CSS3
- Tailwind CSS

---

## Backend

- Firebase Authentication
- Firebase Firestore
- Firebase Storage

---

## Tools

- VS Code
- Git
- GitHub
- Figma
- Vercel

---

# 🏗 System Architecture

```text
                +----------------------+
                |      Passenger       |
                +----------+-----------+
                           |
                           |
                    Search Lost Bag
                           |
                           |
                +----------v-----------+
                |    React / Next.js   |
                |      Frontend        |
                +----------+-----------+
                           |
          -----------------|-----------------
          |                |               |
          |                |               |
          v                v               v
 Firebase Auth     Firestore DB    Firebase Storage
          |                |               |
          -----------------|-----------------
                           |
                           |
                +----------v-----------+
                |  Transport Staff     |
                | Upload Lost Bag Info |
                +----------------------+
```

---

# 🔄 System Workflow

```text
Passenger Loses Bag
        │
        ▼
Bus Completes Route
        │
        ▼
Transport Staff Finds Bag
        │
        ▼
Staff Uploads Image + Route + Date
        │
        ▼
Firebase Database Stores Record
        │
        ▼
Passenger Searches
(Route + Date)
        │
        ▼
Bag Found?
   ┌───────────────┐
   │      Yes      │
   └──────┬────────┘
          ▼
Submit Claim
          ▼
Verification
          ▼
Staff Contacts Passenger
          ▼
Bag Returned Successfully
```

---

# 🔍 Search Algorithm

```
Input:
From City
To City
Travel Date

↓

Search Firestore Database

↓

Compare Route

↓

Compare Date

↓

Display Matching Bags

↓

Passenger Selects Bag

↓

Claim Request Generated
```

---

# 📦 Upload Algorithm

```
Start

↓

Staff Login

↓

Click Upload

↓

Upload Bag Image

↓

Enter Route

↓

Enter Date

↓

Enter Description

↓

Save to Firebase

↓

Success Message

↓

End
```

---

# 🧠 Future Enhancements

- 🤖 AI Bag Matching
- 📷 Image Recognition
- 📍 GPS Bus Tracking
- 📱 Android & iOS App
- 🔳 QR Verification
- 🌐 Government Transport Integration
- 🔔 Push Notifications
- 🌍 Multi-language Support

---

# 📈 Advantages

- Faster Recovery
- Reduced Manual Work
- Better Communication
- Secure Database
- User Friendly
- Cloud Storage
- Real-Time Updates
- Scalable Architecture

---

# ⚠ Limitations

- Internet Connection Required
- Depends on Staff Uploading Bags
- Currently Designed for Bus Transport
- Manual Verification Required

---

# 💰 Revenue Model

- ₹50–₹100 Recovery Service Fee
- Transport Department Partnership
- Premium Analytics Dashboard
- SaaS Model for Bus Operators

---

# 📸 Project Screenshots

## 🏠 Home Page

_Add Screenshot Here_

---

## 🔐 Login Page

_Add Screenshot Here_

---

## 🔍 Search Page

_Add Screenshot Here_

---

## 🚌 Staff Dashboard

_Add Screenshot Here_

---

## 👨‍💼 Admin Dashboard

_Add Screenshot Here_

---

# 📂 Project Structure

```text
Lost-Bag-Finder/
│
├── app/
│   ├── dashboard/
│   ├── login/
│   ├── profile/
│   ├── search/
│   ├── signup/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── dashboard/
│   ├── landing/
│   └── ui/
│
├── public/
│
├── firebase/
│
├── package.json
│
└── README.md
```

---

# 🚀 Installation

```bash
git clone https://github.com/yourusername/Lost-Bag-Finder.git

cd Lost-Bag-Finder

npm install

npm run dev
```

Open:

```
http://localhost:3000
```

---

# 👨‍💻 Developers

### 👤 Satyam Joshi

Bachelor of Computer Applications

GEETANJALI COLLEGE OF SCIENCE & COMMERCE

---

### 👤 Ishana Khan Pathan

Bachelor of Computer Applications

GEETANJALI COLLEGE OF SCIENCE & COMMERCE

---

# 🎯 Project Vision

> "Transforming the traditional lost-and-found process into a smart, secure, and centralized digital platform that makes recovering lost bags simple, fast, and accessible for every passenger."

---

# ⭐ If you like this project

Please ⭐ Star this repository and share your feedback!
