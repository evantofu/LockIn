# LOCK IN

LOCK IN is a productivity prototype built with Next.js and Firebase that guides users through timed study sessions. A companion Python process uses Gemini to provide experimental posture feedback and distraction alerts.

[Devpost project](https://devpost.com/software/lockin-97l4bf) · [Python backend](https://github.com/evantofu/LockIn-backend)

| Sign-up screen | Session-history showcase |
|---|---|
| ![LOCK IN sign-up screen from the project showcase](https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/003/396/058/datas/original.png) | ![LOCK IN history screen from the project showcase](https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/003/396/059/datas/original.png) |

## LA Hacks 2025

Take a profile photo, choose a task and set a timer. The dashboard exports a text report for that session. History lists saved sessions with the newest first. The screenshots above show the original demo.

The optional [desktop companion](https://github.com/evantofu/LockIn-backend) sends camera frames and screenshots to Gemini. Use a private test workspace and start the companion before starting the timer.

## Prerequisites

- Node.js 20 or later, npm, and Git
- A Firebase test project with Authentication and Firestore
- A browser with camera access
- The [Python companion](https://github.com/evantofu/LockIn-backend) for webcam/screen analysis

## Installation

### 1. Clone and install

```bash
git clone https://github.com/evantofu/LockIn.git
cd LockIn
npm ci
```

### 2. Configure Firebase

Replace the configuration object in `firebase.ts` with your own project's web-app configuration. In Firebase, enable Email/Password authentication and create a Firestore database with rules appropriate to your local test project.

Restrict access to each users/{uid} document to its owner. Firebase Authentication handles passwords. If you used an older build, remove legacy password fields and reset affected credentials. The dashboard, history and companion share the sessions array on that document.

### 3. Start the frontend

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). The authentication route is [localhost:3000/auth](http://localhost:3000/auth), and the session history is at [localhost:3000/history](http://localhost:3000/history).

For a production build:

```bash
npm run build
npm start
```
