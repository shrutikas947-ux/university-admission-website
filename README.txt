KNOWLEDGE IRA UNIVERSITY WEBSITE
================================

WHAT IS INCLUDED
- index.html: public university website
- style.css: responsive design and layout
- script.js: mobile navigation, event display and enquiry form
- admin.html + admin.js: secure sign-in page for event updates
- config.js: Supabase connection settings (placeholders)
- schema.sql: database table and access policies

IMPORTANT: PUBLIC WEBSITE + SHARED EVENT UPDATES
The website files alone cannot create a live public URL or a shared event database.
To make event updates visible to everyone, connect a free Supabase project and publish
the site on a static host such as GitHub Pages or Netlify.

A. CONNECT EVENT DATABASE (one time)
1. Create a Supabase project at https://supabase.com/
2. Open SQL Editor in your Supabase dashboard.
3. Copy all text from schema.sql, paste it in SQL Editor and run it.
4. Open Project Settings > API (or Data API / API Keys, depending on dashboard layout).
5. Copy the Project URL and the publishable/anon public key.
6. Open config.js and replace the two PASTE... values.
   Do not use a secret key or service_role key in config.js.
7. In Supabase Dashboard > Authentication > Users, create an administrator user
   with an email and password. Do not make a public sign-up form.
8. Open admin.html after deployment, sign in with that admin account and add an event.
9. Keep "Publish this event" checked to show it on the public home page.
   Draft events are visible only after an administrator signs in.

B. PUBLISH THE WEBSITE
Option 1 - GitHub Pages:
1. Create/sign in to GitHub and create a new repository, e.g. knowledge-ira-university.
2. Upload all website files and folders from this package to the repository root.
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for deployment. GitHub will show the public website URL.
7. Open that URL and test the Home, Programmes, Admissions, Events and Contact sections.
8. Your admin page will be the same website URL followed by /admin.html.

Option 2 - Netlify:
1. Sign in to Netlify and choose Add new site / Deploy manually.
2. Drag the extracted website folder into the deploy area.
3. Netlify will generate a public URL. You can change the site name in settings.
4. Admin page is the public URL followed by /admin.html.

C. EVENT UPDATES
1. Visit your website URL + /admin.html.
2. Sign in using the administrator email/password created in Supabase.
3. Add title, date, category, location and description.
4. Tick publish and click Publish event.
5. The public Events section will load the published event from Supabase.
6. Use Edit or Delete to manage an existing event.

D. IMPORTANT NOTES / PROJECT LIMITATIONS
- Only the public anon/publishable key belongs in config.js. Never upload a service_role/secret key.
- The SQL policies let anyone read published events; only authenticated users can manage events.
  For a real production university site, restrict admin access to named staff and review policies.
- The enquiry form opens the visitor's email application; it does not save enquiries in a database.
  A real admissions form needs a backend and privacy/security review.
- Programme names, fees, contact details, photos and university identity in this student project
  are illustrative. Replace with approved, accurate information before presenting it as official.
- The website uses online Google Fonts and Unsplash image URLs, so those visuals need internet access.
- Do not publish personal student data or real applicant information in this demo project.

HOW TO TEST LOCALLY
Open index.html in a browser for a basic preview. For best results, use VS Code with the
Live Server extension and open the folder through Live Server.
