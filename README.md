# Auth Portal

A responsive, dependency-free login and registration UI built with HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the directory with `python -m http.server 8000` and visit `http://localhost:8000`.

- Sign in: `index.html#login`
- Register: `index.html#register`

Includes email validation, minimum registration password length, password confirmation, password visibility controls and mobile layouts.

## Authentication status

This is a frontend prototype. It does not create accounts, authenticate users, send credentials or persist passwords. Form submission only validates inputs. Connect a real authentication provider (for example, Supabase Auth) before using this in production. Add server-side authorization to all protected resources. Never commit private API keys or passwords.

## Hosting

The static files can be deployed to a static host such as Vercel without a build step. A repository can be initialized with `git init -b main`, then `git add .` and `git commit -m "Create login and registration pages"`.
