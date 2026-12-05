# The Mind Mainframe

A clean, simple practice website for 3rd graders, hosted on GitHub Pages.

## How the site is organized

```
index.html          ← Home page (choose Math or Reading)
css/style.css       ← Colors, fonts, and layout for every page
math/index.html     ← Math menu
reading/index.html  ← Reading menu
```

Each new activity gets its own folder inside `math/` or `reading/`,
for example `math/multiplication/index.html`, plus a card on that subject's menu page.

## Word Study (changes every week)

```
reading/word-study/week.js   ← the ONLY file to change each week
reading/word-study/          ← Word Study page + 5 activities that read week.js
```

To start a new week:
1. On github.com, open `reading/word-study/week.js` and click the pencil (Edit) icon.
2. Replace everything with the new week's file and click **Commit changes**.
3. Make sure `id` is new, so every student starts fresh.

The activities (Word Sort, Spell It, Word Chains, Vocab Match, Example or Not?)
update themselves from that file. Progress saves only for the current browser tab.
