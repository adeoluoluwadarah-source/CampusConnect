# CampusConnect — TRU Student Events and Activities Website

COMP 2680 Web Site Design & Development — Team 3 (Fall 2026)

Team members: darah Adeolu (T00780425), Abdul Ahad, seyi Bankole, Jakob Schulte, Yafet Wondimu.

## Project description

CampusConnect is a website for Thompson Rivers University (TRU) students in
Kamloops, BC. It brings campus event, club and recreational activity
information together in one place so students can find out what is happening
on campus without checking bulletin boards, social media pages and email
lists. Students can browse events with dates, times, locations and short
descriptions, explore clubs and activities by category, and get in touch
through the contact form.

Pages:
- `index.html` — Home, with welcome banner and upcoming event highlights
- `events.html` — Event listings with names, dates, times, locations and descriptions
- `clubs.html` — Clubs & Activities, four categories: academic clubs, sports and recreation, arts and culture, volunteering
- `contact.html` — Contact form (name, TRU email, subject, message) with in-browser checks, plus a campus map
- `images/` — Photos used across the pages (campus aerial, Back-to-School BBQ, Clubs Day, campus parking map)

Built with HTML5, CSS (including CSS Grid and `@media` responsive rules) and
a small amount of JavaScript (`showMessage` / `clearMessage` on the Contact
page).

## How to run the website locally

1. Download or clone this repository and keep all files together in one folder.
2. Double-click `index.html` to open it in a web browser, or serve the folder
   with any static web server.
3. Use the top navigation to visit all four pages.

No build step, database or back-end service is needed.

## Known limitations

- All event dates are the November 2026 examples from the project synopsis
  and are past dates, not live events.
- Clubs shown are example activity categories, not a verified live directory.
- The contact form is demonstration-only: no message is sent or stored.
- There is no user account registration, online event registration,
  personalized recommendations or database integration.
- Event and club information is static and must be updated manually; the site
  does not sync with official TRU event systems.
- CampusConnect is a student course project, not an official TRU website.
