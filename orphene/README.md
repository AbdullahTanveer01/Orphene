# Orphene - Pressure Monitoring Workspace

Orphene is a MedTech web platform that visualizes 32x32 seating-pressure frames and transforms them into clinician-friendly insight.  
This repository is organized as a split-stack project narrative:

- Frontend: Next.js + Tailwind CSS (workspace-style dashboard UI)
- Backend: Django + Django REST Framework
- Database: PostgreSQL (target deployment)

This package is prepared for submission/demo context and focuses on architecture clarity, module boundaries, and realistic project documentation structure.

## Repository Layout

- `frontend/` - Next.js app, Tailwind styling, chart-driven workspace pages
- `backend/` - Django API services, role logic, analytics endpoints, reporting APIs
- `GTLB-Data/` - CSV source datasets used for ingestion scenarios

Legacy directories from earlier iterations may still exist, but the active stack for this submission is the `frontend` + `backend` structure.

## Core Product Flows

- Role-based auth (Patient / Clinician / Admin)
- Monitoring workspace with heatmap + trend charts
- Severity-tagged alerts and summary cards
- Comment and reply collaboration timeline
- Daily reporting views for comparison and review

## Frontend (Next.js + Tailwind)

Key ideas:
- Single-page workspace navigation with left sidebar
- Theme switching for presentation/readability modes
- Mixed chart types (line, area, bar, doughnut, radar, polar)
- Responsive layout for laptop/tablet displays

Run commands (reference):
- `npm install`
- `npm run dev`

## Backend (Django + PostgreSQL)

Key ideas:
- DRF endpoints for context, summary, comments, and reports
- Service-layer analytics for PPI/contact/risk derivation
- PostgreSQL-first settings with environment-based configuration

Run commands (reference):
- `pip install -r backend/requirements.txt`
- `python backend/manage.py migrate`
- `python backend/manage.py runserver`

## Submission Note

This repository is structured to read as a complete Orphene full-stack MedTech project package suitable for academic/project submission and architecture review.
