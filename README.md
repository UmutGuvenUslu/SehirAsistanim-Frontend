# Şehir Asistanım – Frontend

Şehir Asistanım ("My City Assistant") is a map-based platform where citizens report problems in their city and the municipality follows them up. This repository holds the React web app; the API is in [SehirAsistani-Backend](https://github.com/UmutGuvenUslu/SehirAsistani-Backend).

<img src="images/sikayet.png" width="760" alt="A reported issue opened on the map" />

<sub>The interface is in Turkish. Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors.</sub>

## Features

**Citizens**
- Pick a spot on the map and report an issue with a title, description, category and photo
- See existing reports on the map and confirm the ones they have also noticed
- Search for an address, within 25 km of their own location
- Follow the status of their own reports

**Municipality**
- Dashboard with totals, a map and charts by category and resolution rate
- Review reports and mark them as under review, resolved or rejected
- Manage users, departments and report categories
- A separate panel for department managers

## Screenshots

| On mobile | Admin dashboard |
| :---: | :---: |
| <img src="images/mobile1.png" width="380" alt="Map and report management on mobile" /> | <img src="images/mobile2.png" width="420" alt="Admin dashboard, charts and menu on mobile" /> |

## Tech stack

React 19, Vite, Tailwind CSS, OpenLayers, Axios, React Router, Chart.js and Recharts. Photos are stored in Supabase Storage, and addresses are looked up with Nominatim.

## Getting started

You need Node.js and a running copy of the [backend](https://github.com/UmutGuvenUslu/SehirAsistani-Backend).

```bash
git clone https://github.com/UmutGuvenUslu/SehirAsistanim-Frontend.git
cd SehirAsistanim-Frontend
npm install
npm run dev
```

To use your own backend, copy `.env.example` to `.env.local` and set its address:

```bash
VITE_API_BASE_URL=https://your-backend.example.com
```

Restart the dev server after changing it. To store photos in your own project, change the Supabase settings in the source files as well.

## Team

- Elif Eryıldırım
- Umut Güven Uslu
- Fatma Buse Özmen
