# Auth Portal

Responsive email/password authentication powered by Supabase Auth. The browser uses only the public publishable key. No service role key is included. Sign in, register, email confirmation, session restoration and sign out are implemented. The account view validates the user with Supabase; future private data must be protected server-side with RLS.

## Required configuration

In Supabase Authentication → URL Configuration, set Site URL and add a Redirect URL of https://auth-portal-beryl.vercel.app/ . Keep email confirmation enabled. Configure custom SMTP for registrations outside the project team; the default Supabase email service is restricted. Do not commit SMTP credentials.

## Run

Serve the files over HTTP with `python -m http.server 8000` or deploy as static files on Vercel. The email confirmation redirect uses the deployed site. The browser loads the pinned Supabase JavaScript SDK from jsDelivr.
