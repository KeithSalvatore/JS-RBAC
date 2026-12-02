RBAC DARK THEME PROJECT

Folder structure:
rbac_dark_theme/
  index.html
  css/
    style.css
  js/
    auth.js
  dashboard/
    admin-dashboard.html
    staff-dashboard.html
    user-dashboard.html

HOW TO RUN
1. Extract the ZIP file.
2. Keep the folder structure unchanged.
3. Open index.html in a browser.
4. Sign in using one of the demo accounts below.

DEMO ACCOUNTS
Admin: admin / admin123
Staff: staff / staff123
User: user / user123

TESTING
- Sign in with each account and confirm it opens the matching dashboard.
- While signed in, manually try opening a different role's dashboard URL.
  The system should redirect you to your own role's dashboard.
- Click Log out and confirm you return to index.html.

IMPORTANT
This is a classroom front-end demonstration. The sample credentials are stored
in JavaScript and sessionStorage is controlled by the browser. This is not
production-grade security. Real RBAC must validate identity and permissions
on a server, not only in client-side JavaScript.
