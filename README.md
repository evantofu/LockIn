# LOCK IN

LOCK IN is a productivity prototype built with Next.js and Firebase that guides users through timed study sessions. A companion Python process uses Gemini to provide experimental posture feedback and distraction alerts.

[Devpost project](https://devpost.com/software/lockin-97l4bf) · [Python backend](https://github.com/evantofu/LockIn-backend)

| Sign-up screen | Session-history showcase |
|---|---|
| ![LOCK IN sign-up screen from the project showcase](https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/003/396/058/datas/original.png) | ![LOCK IN history screen from the project showcase](https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/003/396/059/datas/original.png) |

## How to use

The [Devpost page](https://devpost.com/software/lockin-97l4bf) presents the hackathon demonstration. For local development, configure your own Firebase test project and follow the installation steps below.

### 1. Sign in and take a profile photo

Open the authentication screen and sign in with a disposable test account. Allow camera access and take a profile photo when the setup screen prompts you. Use localhost or HTTPS so browser camera access is available.

### 2. Set a timer and choose a task

Choose the duration of your focus session and enter what you plan to work on. The setup flow saves a session record to Firestore and opens the dashboard.

### 3. Follow the session dashboard

Watch the countdown and view the activity panel. The companion Python process must run separately on the local computer to analyze webcam frames and screenshots. The current repositories need their session-data layouts aligned before its feedback reliably appears in this dashboard.

### 4. Download the session report

Use the dashboard's download control to export its session summary and activity notes as a **text file**. The current code does not generate a PDF. The separate **History** screen displays sample sessions rather than a complete personal-history integration.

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

The authentication flow creates a `users/{uid}` document. Session setup writes a `sessions` array on that document. The dashboard currently reads a `sessions` subcollection instead; see the prototype notes below before expecting an end-to-end activity feed.

### 3. Start the frontend

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). The authentication route is [localhost:3000/auth](http://localhost:3000/auth), and the history showcase is at [localhost:3000/history](http://localhost:3000/history).

For a production build:

```bash
npm run build
npm start
```

### 4. Set up the Python companion

Follow the [backend setup instructions](https://github.com/evantofu/LockIn-backend#installation). Use the same Firebase project in both repositories. The Python process runs on the user's computer and communicates through Firestore; this frontend does not start it automatically.

## Project structure

| Path | Purpose |
|---|---|
| `app/` | Next.js home, authentication, and history routes |
| `components/setup-process.tsx` | Photo, timer, task, and session creation flow |
| `components/dashboard.tsx` | Countdown, activity display, and text report download |
| `components/session-history.tsx` | Sample session-history screen |
| `components/ui/` | Shared interface components |
| `firebase.ts` | Firebase web-app configuration |

## Prototype status

This repository preserves the LA Hacks 2025 prototype. Its session setup/backend use a `sessions` array while the dashboard expects a subcollection, so the shared data model still needs consolidation. The history screen contains mock data.

The legacy sign-up flow also writes the entered password into Firestore, and the companion process reads that field. Remove that storage and replace the companion login with verified Firebase authentication before using anything beyond disposable test accounts. Model-generated posture or expression feedback has not been validated as a health assessment.

## Troubleshooting

- **Authentication fails:** confirm your Firebase project settings and enabled sign-in provider.
- **Camera access is denied:** allow permission and use localhost or HTTPS.
- **Activity notes do not appear:** check the companion process and the array/subcollection mismatch described above.
- **The report is empty:** the download reflects the dashboard's loaded activity, not an independent backend history query.

## Built with

Next.js, React, TypeScript, Tailwind CSS, Radix UI, Firebase Authentication, and Firestore. The companion process uses Python, OpenCV, Gemini, and desktop text-to-speech.
