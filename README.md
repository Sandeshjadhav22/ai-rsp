
# AI RFP Manager 🚀

AI-powered system to create, send, receive, and evaluate Requests for Proposal (RFPs) with real email integration and LLMs. 

---



# Deployment (AWS EC2) 🚀

This project is fully deployed on an AWS EC2 Ubuntu server with both:
- Backend (Node.js + Express + MongoDB) running on PM2
- Frontend (Next.js) running on PM2


## 🖥️ Live Deployment Environment

- Backend: http://3.111.57.159:4000/api/health
- Frontend: http:/3.111.57.159:3000


---


## Features

- Generate structured RFPs from plain English
- Manage a directory of vendors
- Send RFPs directly via email (Gmail + Nodemailer)
- Fetch vendor replies from a Gmail inbox and turn them into structured proposals Using AI
- Compare proposals and get an AI recommendation for the best vendor with Score

---
## 📁 Project Structure

```bash
ai-rfp-manager/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── models/
│   │   │   ├── Rfp.js
│   │   │   ├── Vendor.js
│   │   │   └── Proposal.js
│   │   ├── controllers/       
│   │   ├── routes/
│   │   │   ├── rfpRoutes.js
│   │   │   ├── vendorRoutes.js
│   │   │   ├── proposalRoutes.js
│   │   │   └── emailRoutes.js
│   │   ├── services/
│   │   │   ├── aiRfpService.js
│   │   │   ├── aiRecommendationService.js
│   │   │   ├── emailService.js
│   │   │   └── emailFetchService.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   ├── package.json
│   └── README.md
│
└── frontend/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── rfps/
    │   │   ├── page.tsx
    │   │   └── [id]/page.tsx
    │   ├── vendors/page.tsx
    │   └── new/page.tsx
    ├── lib/api.ts
    ├── public/
    │   └── favicon.ico
    ├── styles/globals.css
    └── package.json

```

---

## ⚙️ Technologies Used
**Frontend**

- **Next.js (App Router)**
- **React + TypeScript**
- **Tailwind CSS**
- **API Client Wrapper**

**Backend**

- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **Nodemailer (Gmail)**
- **Google Gemini API**
- **IMAP Email Fetching**
- **Layered Architecture (Routes → Controllers → Services → Models)**



---

## 🧩 API Endpoints

### 🔐 RFP Endpoints 

| Method | Endpoint           | Description                        | 
|--------|--------------------|------------------------------------|
| POST    | `/api/rfps/from-text`  | Generate structured RFP using AI      |   
| POST    | `/api/rfps/:id/send`  | Send RFP email to selected vendors      |   
| POST    | `/api/rfps/:id/recommendation`  | AI vendor scoring and recommendation       |   
| GET    | `/api/rfps`  | Get all RFPs       |   
| GET    | `/api/rfps/:id`  | Get RFP + proposals     |   

---


### 🔐 Vendor Endpoints 

| Method | Endpoint           | Description                        | 
|--------|--------------------|------------------------------------|
| GET    | `/api/vendors`  | List all vendors      |   
| POST    | `/api/vendors`  | Create vendor     |   
| PUT    | `/api/vendors/:id`  | Update vendor       |   
| DELETE    | `/api/vendors/:id`  | Delete vendor      |   

---


### 🔐 Proposal Endpoints

| Method | Endpoint           | Description                        | 
|--------|--------------------|------------------------------------|
| POST    | `/api/proposals`  | Create a proposal (internal use)      |   

---


### 🔐 Proposal Endpoints

| Method | Endpoint           | Description                        | 
|--------|--------------------|------------------------------------|
| POST    | `/api/emails/fetch-latest`  | Fetch unread emails and parse proposals  |   

 
 



## 🚀 How to Run

1. **Clone the Repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-rfp-manager.git
   
   cd ai-rfp-manager

2. **Backend Setup**
   ```bash
   cd backend
   
   npm install

   npm run dev 

1. **Frontend Setup**
   ```bash
   cd frontend
   
   npm install

2. **Backend Setup**
   ```bash
   cd backend
   
   npm install

   npm run dev 



### Sample RFP Request Body (AI Conversion):
 ```bash
{
  "text": "We need 50 office chairs with ergonomic support, delivery within 10 days, budget 80,000 INR."
}
unt": "0"
}
```

### Sample Email Parsed Into Proposal:
   ```bash
   {
  "totalPrice": 78000,
  "currency": "INR",
  "deliveryDays": 7,
  "paymentTerms": "Net 15",
  "warranty": "1 year"
}

```

---
## Environment Variables

**Backend**


`PORT`

`MONGODB_URI=`

`GMAIL_USER=`

`GMAIL_APP_PASSWORD=`

`GEMINI_API_KEY=`



---
 
**Frontend**


`NEXT_PUBLIC_API_BASE_URL=`

