# T2 – Onboarding, authentication and role-based user flows

AI-Powered Student Productivity App · App Development internship at Megsyra Solution

**Task:** Onboarding, authentication and role-based user flows  
**Outcome:** Complete user access flow

This repository builds on the previous task: it contains everything from T1–T1 plus the files listed below.

## Files for this task

- index.html + js/auth.js – landing, registration and login with validation, duplicate-email check and role routing
- js/storage.js – Auth object: session, requireStudent/requireMentor role guards
- js/mentor.js + js/mentor-pages.js + mentor-*.html – the mentor role area (students, progress, reviews, goals, reports, chat, settings)
- css/mentor.css – mentor-area styling

## Run

`python3 -m http.server 8000` (or VS Code Live Server) then open http://localhost:8000

Student: register on the landing page, then log in. Mentor: choose the Mentor role (demo mentor login is on the landing page).

## Notes

Sidebar links for tasks, planner, feedback and the assistant belong to later tasks and show a 404 in this repository. With no students registered yet, the mentor screens show empty states.
