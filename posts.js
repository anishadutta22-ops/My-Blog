// ============================================================
// SITE CONFIG — edit these to make the blog yours
// ============================================================
const SITE = {
  title: "The Notebook",
  tagline: "Notes, half-finished thoughts, and things worth remembering.",
  author: "Your Name",
  accent: "teal" // cosmetic label only, colors live in style.css
};

// ============================================================
// POSTS — newest first. Copy the block below to add a new post.
// "id" must be unique and URL-safe (no spaces).
// "body" can contain simple HTML: <p>, <b>, <i>, <a>, <blockquote>, <h3>
// ============================================================
const POSTS = [
  {
    id: "starting-a-notebook",
    title: "Starting a notebook in public",
    date: "2026-07-17",
    tags: ["meta"],
    excerpt: "Why I'm keeping this out in the open instead of a private notes app.",
    body: `
      <p>Most of what I write down never leaves a drawer. This is an experiment in doing the opposite: keeping a running notebook where the entries are visible from the start, unfinished edges included.</p>
      <p>There's no editorial calendar here. Some entries will be a paragraph, some will be a list, some will just be a question I haven't answered yet.</p>
      <blockquote>The point of a notebook is that it doesn't have to be finished to be useful.</blockquote>
    `
  },
  {
    id: "on-slow-mornings",
    title: "On slow mornings",
    date: "2026-07-10",
    tags: ["life"],
    excerpt: "A short case for doing the first hour of the day badly on purpose.",
    body: `
      <p>I used to treat the first hour of the day as a problem to solve efficiently. Lately I've been doing the opposite — coffee, no phone, no plan — and the rest of the day seems to go better for it.</p>
      <p>Nothing scientific about this. Just an observation worth writing down before I forget it.</p>
    `
  },
  {
    id: "a-reading-list",
    title: "A short reading list",
    date: "2026-06-28",
    tags: ["reading"],
    excerpt: "Three things I read this month that changed how I think about attention.",
    body: `
      <p>Three short pieces, in the order I read them, with one line each on why they stuck:</p>
      <p><b>1.</b> An essay on how craftspeople think about tools as an extension of judgment, not just efficiency.</p>
      <p><b>2.</b> A long interview with an editor about what it means to cut a piece of writing in half.</p>
      <p><b>3.</b> A short note on why deadlines change the shape of thought, not just the pace of it.</p>
    `
  }
];
