# Setup guide (for someone who has never used GitHub)

**Important:** dragging this folder onto Netlify will NOT work. Netlify only turns on the
admin panel's server code (the "function") when the site is imported from GitHub. Follow all steps.

## Part 1 - Put the folder on GitHub
1. Go to **github.com** and click **Sign up** (or **Sign in**).
2. Click the **+** at the top right, then **New repository**.
3. Repository name: `portfolio-site`. Choose **Private**. Click **Create repository**.
4. On the next page click the link **uploading an existing file**.
5. Unzip the zip on your computer. Open the `portfolio-site` folder, press Ctrl+A (Cmd+A on Mac)
   to select everything INSIDE it (not the folder itself) and drag it all into the GitHub page.
   Make sure the `netlify`, `assets`, `admin` and `data` folders are included.
6. Wait for the upload to finish, scroll down and click **Commit changes**.

## Part 2 - Connect Netlify
1. Go to **netlify.com** and sign up with your GitHub account (**Sign up -> GitHub**).
2. Click **Add new site -> Import an existing project -> Deploy with GitHub**.
3. Allow access, pick `portfolio-site`, leave every setting as it is, click **Deploy**.
4. Wait about a minute until it says **Published**. Click the green link to see your site.

## Part 3 - First login
1. Open `your-site-address/admin/`.
2. Sign in with the username and password you chose in our chat.
3. **Straight away** go to **Admin Account** and set a new username and password
   (the first one was typed in a chat, so treat it as used up). You will be signed out and sign in again.

## Part 4 - Check it works (2 minutes)
1. Admin -> Website Settings -> change the browser title -> Save. Open the site on your phone: it should show it.
2. Admin -> Images / Media -> upload a picture.
3. Open the Contact page, send yourself a message, then look in Admin -> Inbox.

## Changing things later
Everything in the Admin Panel saves to the server and shows on every device. You never edit code.

## Notes
- If you change `data/content.json` in GitHub, Netlify rebuilds the pages. Saved admin content always wins over it.
- If login says too many attempts, wait 5 minutes.
- Messages and images live in Netlify Blobs (Site -> Blobs in the Netlify dashboard).
