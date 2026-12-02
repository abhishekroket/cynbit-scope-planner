# Cynbit Project Blueprint

A guided project-planning tool for Cynbit Technologies' website. It replaces the blank message box on the Contact page with a short questionnaire that turns a visitor's idea into a clear project brief and an indicative estimate, then sends it to Cynbit as an enquiry.

**Live demo:** https://cynbit-scope-planner.vercel.app
**API health check:** https://cynbit-scope-planner.onrender.com/api/health
**Note:** the backend runs on a free tier and may take up to a minute to wake up on the first request.

## The problem
Cynbit's Contact page asks for name, email, company, industry and one free-text message. Visitors often don't know what to write, so the team must run a back-and-forth to learn the project type, features, budget and timeline.

## The solution
A five-step flow: project type, features, budget, timeline, then a summary with a rule-based estimate and an enquiry form. The full blueprint is saved to MongoDB so the team starts with a qualified lead.

## Features
- Project types: Web App, Mobile App, AI Automation, Cloud Infrastructure, Technical SEO
- Feature list that changes with the project type
- Budget and timeline selection
- Rule-based indicative cost range and duration, with a budget-fit message
- Enquiry form with server-side validation
- Responsive layout in Cynbit's teal and white palette

## Tech stack
React (Vite), CSS, Node.js, Express, MongoDB Atlas (Mongoose), Vercel (client), Render (API).

## How the estimate works
Base cost per project type, plus a cost and time per selected feature, multiplied by a timeline factor (rush work costs more, flexible work slightly less). The range shown is the result minus and plus 15 percent. It is indicative only, not a quotation. The rules live in `client/src/data/blueprint.js`.

## Run locally
```bash
git clone https://github.com/abhishekroket/cynbit-scope-planner.git
cd cynbit-scope-planner

# API
cd server
npm install
cp .env.example .env   # then fill in your values
npm start

# Client (new terminal)
cd client
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

## Environment variables
- `server/.env`: `MONGO_URI`, `CLIENT_URL`, `PORT`
- `client/.env`: `VITE_API_URL`

## API
- `GET /api/health` returns service status
- `POST /api/enquiries` validates and stores an enquiry with its blueprint

There is deliberately no public GET route for enquiries, since there is no authentication and it would expose contact details.

## Future improvements
- Admin login and dashboard to review enquiries
- Email notification to the Cynbit team on each new enquiry
- Move the estimate calculation to the server so it can be validated there
- Rate limiting and spam protection on the form
- Embed the planner in the existing Contact page and "Start discovery" button