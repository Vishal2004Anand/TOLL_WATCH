# TollWatch - Toll Plaza Management System

A full stack web app to manage vehicle entries at a toll plaza. Built with Angular 17 for the frontend and Node.js + Express for the backend.

## What it does

- Log vehicles as they pass through the toll
- Auto calculates the fee based on vehicle type
- Government vehicles get free passage
- Update payment status (Paid / Pending / Violation)
- Flag suspicious vehicles
- Filter records by plate number, vehicle type, or status
- Shows total revenue collected

## Tech used

- **Frontend:** Angular 17 (standalone components), TypeScript, RxJS
- **Backend:** Node.js, Express
- **Storage:** In-memory (no database needed for this version)

## How to run

Make sure you have Node.js installed.

**Backend**
```bash
cd backend
npm install
npm start
```
Runs on http://localhost:3000

**Frontend**
```bash
cd frontend
npm install
npm start
```
Runs on http://localhost:4200

Open http://localhost:4200 in the browser. Keep both terminals running.

## API endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| GET | /logs | get all records |
| POST | /logs | add new vehicle entry |
| PUT | /logs/:id | update status or flag |
| DELETE | /logs/:id | remove a record |

## Fee structure

| Vehicle | Fee |
|---------|-----|
| Car | $5 |
| Motorcycle | $2 |
| Truck | $10 |
| Govt vehicle | Free |

## Project structure

```
toll-plaza/
├── backend/
│   └── src/server.js        
└── frontend/
    └── src/app/
        ├── models/           
        ├── services/         
        └── components/
            ├── dashboard/
            ├── vehicle-form/
            └── vehicle-table/
```
