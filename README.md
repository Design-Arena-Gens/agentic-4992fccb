# Agentic Support Console

Agentic Support Console is a Next.js application that generates first-response messages for customer support teams. It follows the required empathy, explanation, action, and confirmation structure while enforcing escalation and security rules automatically.

## Key Features
- Instant response generation that mirrors trained human support tone.
- Rule-based detection for account, billing, product, bug, complaint, and sales topics.
- Automatic escalation for payments not reflected, legal or security concerns, and explicit human-agent requests.
- Spanish language support when customers write in Spanish.
- Conversation timeline with customer and agent messages plus a reusable response checklist.

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Visit `http://localhost:3000` to use the console.

## Available Scripts
- `npm run dev` - Start the development server.
- `npm run build` - Create a production build.
- `npm run start` - Serve the production build.
- `npm run lint` - Run ESLint checks.

## Response Rules Encoded
- Every reply includes: empathy or acknowledgment, clear explanation, actionable bullet steps, and a confirmation question.
- Escalation triggers automatically for legal, security, human-agent, data loss, or payments charged but not reflected.
- Sensitive information detection reminds users to remove card numbers or passwords.
- Spanish responses reuse the same structure when customer input is identified as Spanish.

## Deployment
Build the project locally before deploying:
```bash
npm run build
```
Deploy to Vercel with the provided token:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-4992fccb
```

## Tech Stack
- Next.js 14
- React 18
- TypeScript
- ESLint with Next.js defaults

## Notes
- Default styling lives in `app/globals.css`.
- Support logic resides in `lib/responseGenerator.ts`.
- `app/page.tsx` hosts the customer message composer, conversation history, and checklist sidebar.
