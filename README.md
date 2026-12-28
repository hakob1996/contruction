# Tamarack & Finch Builders

A made-up construction and remodeling company, built as a test website. Nothing on it is real: no work is offered,
no booking is sent anywhere, and every price, project, person and review is invented.

Live at https://hakob1996.github.io/contruction/

## What is on it

- Eleven services with price lists, what is and is not included, time, permits and warranty
- A price calculator (kind of work, size, finish)
- A ZIP code check for the area the company works in
- Finished jobs that open in a panel, loaded from `public/data/projects.json`
- Booking a free estimate visit in five steps, with a calendar of free times
- Questions and answers, reviews, payment plans, a contact form

## How it is built

React 18, React Router and Vite. It is one page that draws all the others itself: moving between pages never
reloads the browser.

```
src/
  data/         the company, its services and prices
  components/   header, footer, the house drawing, the dropdown, the panel
  pages/        one file for each page
  styles.css
public/data/    finished jobs and reviews, fetched when a page needs them
scripts/        after-build.mjs makes every address answer on GitHub Pages
```

## Run it

```
npm install
npm run dev      # on your own computer
npm run build    # writes dist/, which is what the gh-pages branch holds
```
