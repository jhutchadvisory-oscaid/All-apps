# All apps

One page with four apps on it: Squad-up, Jeels, Kindra and Deskmate. Each panel opens that app's website, and each website leads to a working demo.

## Put it on Netlify

Import this repo in Netlify and deploy. `netlify.toml` already sets the publish folder to `public`, with no build command. Every push to `main` updates the site.

The site asks search engines not to list it. To change that, remove `X-Robots-Tag` from `netlify.toml` and the `robots` tags from the `index.html` files.

## What is here

| Folder | What it is | Where its demo lives |
| --- | --- | --- |
| `public/index.html` | The page with all four | |
| `public/jeels/` | The Jeels website and app. The app fills the window on a computer, with a small "Phone view" button | `/jeels/app/` |
| `public/deskmate/` | A copy of the Deskmate repo's website and app, so it works before that repo has its own Netlify site. Make changes in the Deskmate repo and copy them here | `/deskmate/app/` |

Squad-up and Kindra are linked to their own live sites.
