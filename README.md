# CarePulse — Hospital Management Dashboard

A responsive, single-page hospital management dashboard built with vanilla JavaScript and Tailwind CSS. It features a warm Bento-grid layout and lets staff manage patients, doctors, and appointments directly in the browser, with all changes persisted in `localStorage`.

## Features

- **Overview dashboard**
  - Live KPI cards for total patients, critical/urgent cases, and bed occupancy.
  - Patient admissions bar chart (Chart.js).
  - Daily alerts summary highlighting critical patients, with **Review All →** filtering the Patients tab to critical cases.
  - Today's appointments list with a completed-appointments progress ring.
  - Quick filter pills that jump to the Patients tab with the selected status filter.
- **Patient management**
  - Add patients through a validated modal form.
  - Live search across name, diagnosis, ward, bed, status, and ID.
  - Filter by status: Admitted, Critical, or Discharged.
  - Per-row actions: **View Details**, **Edit Status**, and **Delete** (with confirmation).
- **Doctor management**
  - Doctor cards with specialty, department, and a toggleable availability status (Available / In Surgery / Off Duty).
- **Appointment management**
  - Book appointments by selecting an existing patient, doctor, date/time, and status.
  - Change appointment status inline: Scheduled, Pending, Completed, or Cancelled.
- **Persistence & demo data**
  - All patients, doctors, appointments, and ID counters are saved to `localStorage`.
  - **Reset Data** button in the header restores the default demo records.
- **UI/UX**
  - Smooth modal fade/scale transitions, subtle card hover elevation, and toast notifications.
  - Clean empty states for searches and filters with one-click clear actions.
  - Fully responsive layout with a mobile navigation bar and horizontally scrollable tables.

## Tech Stack

- **HTML5** — semantic single-page structure
- **CSS3** — custom styling, animations, and components in `style.css`
- **Vanilla JavaScript** — application state, rendering, persistence, and events in `app.js`
- **Tailwind CSS** (CDN) — layout and utility classes
- **Lucide Icons** (CDN) — icon set
- **Chart.js** (CDN) — admissions chart
- **Google Fonts** — Inter and Plus Jakarta Sans

## Getting Started

No build step or installation is required.

### Option 1: Open directly

Open `index.html` in a modern web browser.

### Option 2: Serve locally

```bash
# Using Python
python -m http.server 8000

# Or using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000`.

> An internet connection is recommended so the CDN-hosted Tailwind CSS, Lucide, Chart.js, and font assets can load. If a CDN script is unavailable, the app still runs, but the corresponding visual layer (styling, icons, or chart) may be unavailable.

## Project Structure

```
hospital-management/
├── index.html   # Dashboard markup, modals, and layout
├── style.css    # Custom styles, animations, components, responsive tweaks
├── app.js       # State management, rendering, CRUD, search, persistence, toasts
└── README.md
```

## Usage

1. **Add a patient** — Click **+ Add Patient**, complete the form, and save. KPIs and bed occupancy update automatically.
2. **Search** — Type in the top search bar to filter the active Patients or Appointments table in real time. Searching from the Overview tab opens the Patients tab with the query applied.
3. **View / Edit / Delete patients** — In the Patients tab, use the action buttons on each row. Editing opens a status modal; deleting asks for confirmation.
4. **Book an appointment** — Go to the Appointments tab, click **Book Appointment**, choose a patient, doctor, and date/time, then submit.
5. **Update appointment status** — Use the status dropdown on each appointment row.
6. **Reset demo data** — Click **Reset Data** in the header to restore the original mock records.

## Data Storage

Data is stored in the browser's `localStorage` under the key:

```
carepulse.hospital.v1
```

Clearing your browser's site data or using **Reset Data** will restore the default demo dataset.

## Responsive Design

- Desktop: bento-grid layout with a centered pill navigation bar.
- Tablet/mobile: compact header, mobile pill navigation, stacked cards, and horizontally scrollable tables.
- Reduced-motion preferences are respected for animations and hover effects.

## License

This project is provided for demonstration and educational purposes. Feel free to adapt it for your own needs.
