# Evolve

Evolve is my final project for the Web Development course.
It's a web app where you can keep track of your workouts and of what you eat during the day.

I built it only with HTML, CSS and JavaScript, without using any library or framework.
The login is fake and the data is saved only in the browser with localStorage, so nothing is sent anywhere.

## How to open it

- Download the project folder
- Open `login.html` in the browser (I used Live Server in VS Code)
- Log in with any name, an email and a password of at least 6 characters

You need an internet connection because the Poppins font comes from Google Fonts and the exercises are downloaded from an API.

## Pages

**Login** (`login.html`)
You enter your name, email and password. If a field is wrong a red message appears under it.
If you are already logged in you get sent straight to the dashboard.

**Dashboard** (`index.html`)
It shows a summary of the day: how many workouts you did this week, today's calories, your workout plan and your meals.
With one button you mark a workout as done and with another one you reset the workouts when a new week starts.

**Workout** (`allenamento.html`)
You can search for exercises and add them to your plan. The exercises come from the free wger API (https://wger.de).
The exercise names are in english, so you have to search for words like "squat" or "bench press".

**Nutrition** (`alimentazione.html`)
You add a meal with it's name, the calories and the time of the day (breakfast, lunch, dinner or snack).
Meals can be deleted and filtered, and at the top you can see the total calories with a progress bar.
Every new day the meals start again from zero.

**Profile** (`profilo.html`)
You can change your name, email, daily calorie goal and number of workouts per week. There is also a button to delete all the saved data.

## What I used

- Semantic HTML (header, nav, main, section, article, footer)
- CSS with Flexbox for the layout and a media query under 900px, where the sidebar moves to the top
- JavaScript to create and change the page elements with the DOM and events
- Form validation made with JavaScript, the submitted informations are printed in the console
- Fetch with async and await to download the exercises, with a loading message and an error message if something goes wrong
- localStorage to save the user, meals, workout plan and workouts
- A CSS animation for the confirmation messages and meta tags for search engines

## Folders

```
evolve/
  index.html
  login.html
  allenamento.html
  alimentazione.html
  profilo.html
  favicon.svg
  README.md
  css/
    reset.css
    style.css
  js/
    auth.js
    login.js
    dashboard.js
    allenamento.js
    alimentazione.js
    profilo.js
```

The file `auth.js` is linked to every page except the login: it checks if the user is logged in, makes the Logout button work and contains the functions that show the errors in the forms.

The website itself is in italian, the file names are in italian too.

Lorenzo Mattioli
