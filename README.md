# johnlazzarini.com

The first version of John Lazzarini's personal website: a lightweight, responsive static site
built with plain HTML, CSS, and JavaScript.

## Preview locally

The simplest option is to double-click `index.html`. For a more accurate preview, run the included
dependency-free local server from this folder:

```powershell
node preview.mjs
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`.

## Edit the site

- `index.html` contains all page content and metadata.
- `styles.css` contains the full visual design and responsive layouts.
- `script.js` handles the footer year, header state, and placeholder links.
- `preview.mjs` is a tiny local preview server and is not uploaded to the website.

Search the project for `TODO` to find everything that needs personalization:

- Add John's public email address.
- Add his GitHub profile URL.
- Add a résumé PDF and link.
- Optionally add a headshot (the current design intentionally does not require one).
- Create and add a 1200 × 630 Open Graph image.
- Link project cards and writing titles as their pages are published.

## GitHub setup (when approved)

The local Git repository is initialized, but no remote repository is created or connected.
When John approves publishing:

1. Create an empty repository named `johnlazzarini.com` on GitHub. Do not add a README or
   `.gitignore` there because both already exist locally.
2. In this folder, connect and push it:

   ```powershell
   git remote add origin https://github.com/YOUR-USERNAME/johnlazzarini.com.git
   git branch -M main
   git push -u origin main
   ```

3. Replace `YOUR-USERNAME` with John's GitHub username.

## Deploy to Bluehost

For a static site, Bluehost only needs the site files:

1. In the Bluehost dashboard, connect `johnlazzarini.com` to the hosting account and confirm its
   document root (commonly `public_html`, or a domain-specific folder).
2. Open Bluehost File Manager and navigate to that document root.
3. Upload `index.html`, `styles.css`, `script.js`, and any future `assets` folder. `README.md` and
   `.git` do not need to be uploaded.
4. Ensure `index.html` is directly inside the document root—not nested in another
   `johnlazzarini.com` folder.
5. Enable the free SSL certificate in Bluehost and force HTTPS.
6. Visit both `https://johnlazzarini.com` and `https://www.johnlazzarini.com` and confirm the
   preferred domain redirects correctly.
7. After deployment, test the contact links and use a social-sharing debugger to verify the Open
   Graph preview.

Bluehost's exact dashboard labels can change, so confirm their current documentation before
deployment.
