# The Notebook — your blog

## What's in this folder
- `index.html` — the homepage (list of posts)
- `post.html` — the template that displays one post
- `posts.js` — **the only file you normally need to edit.** Your site name, tagline, and every post live here.
- `style.css` — all the visual styling

## How to add a new post
Open `posts.js` and copy one of the entries at the top of the `POSTS` list, then edit it:
```js
{
  id: "my-new-post",        // unique, no spaces
  title: "My New Post",
  date: "2026-07-20",        // YYYY-MM-DD
  tags: ["life"],
  excerpt: "One sentence that shows up on the homepage.",
  body: `<p>Your full post goes here, as HTML.</p>`
}
```
Save the file, re-upload it (see below), and it appears on the homepage automatically — newest first.

## Publishing it for free
The easiest option is **Netlify Drop** — no account required to try it, no command line.

1. Go to https://app.netlify.com/drop
2. Drag the whole `blog` folder onto the page
3. Netlify gives you a live URL in a few seconds (like `random-name-123.netlify.app`)
4. To make future edits live: edit `posts.js` locally, then drag the folder onto https://app.netlify.com/drop again

If you want a permanent free account, custom subdomain, and easier re-deploys:
1. Create a free account at https://app.netlify.com
2. Drag the `blog` folder into your Netlify dashboard the same way
3. You can rename the site (Site settings → change site name) to get a URL like `your-name.netlify.app`

### Alternative: GitHub Pages (if you want version history)
1. Create a free account at https://github.com
2. Create a new repository, upload all the files in this folder to it
3. Go to the repo's Settings → Pages → set source to the main branch
4. GitHub gives you a URL like `your-username.github.io/repo-name`

## Using your own domain later
Both Netlify and GitHub Pages let you connect a custom domain (like `yourname.com`) for free if you buy the domain elsewhere (domains themselves aren't free, hosting is).
