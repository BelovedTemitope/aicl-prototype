# Putting the Avail website live

The folder `ready-to-upload` is the finished website. It is plain files: no database, no PHP, no Node on the server.

## Before you start
1. Take a full backup of the current WordPress site (files and database).
2. Copy the folder `/lp/` out of the current site. It is the Google Ads landing page and must go back in the same place. Adverts are pointing at it.
3. Leave the domain's email (MX) records alone.

## Upload
1. Move the old WordPress files out of `public_html` into a backup folder outside it. This includes the old `.htaccess`.
2. Upload everything inside `ready-to-upload` to `public_html`, including the hidden file `.htaccess`. In cPanel File Manager, turn on "Show hidden files".
3. Put `/lp/` back.
4. Clear any LiteSpeed or Cloudflare cache.

`.htaccess` already handles https, the no-www address, old page addresses, compression, caching and the 404 page. On Netlify or Cloudflare Pages, `_redirects` and `_headers` do that job instead.

## Check
- The home page, one country page, `/expo-2027/`, `/lp/` and a made-up address (should show the 404 page) all open.
- `/blog/`, `/aicl-application/` and `/study-in-the-uk-from-nigeria-2027/` forward to new pages.
- `/robots.txt` says `Allow: /`. If it says `Disallow`, the preview build was uploaded by mistake.
- Submit `/sitemap.xml` in Google Search Console.

## Tracking
Google Tag Manager (GTM-MRBT8L4W) and Search Console verification are already in the pages. They switch on only on availinternationalconsult.com. Do not add Google Analytics, Google Ads or Meta code by hand, or visits will be counted twice.
`tracking-changes.md` lists the changes needed inside Tag Manager on launch day.

## Saving enquiries (recommended)
Without this step, forms open WhatsApp with the visitor's details filled in and nothing is stored.
1. Follow the steps at the top of `lead-form-google-sheet.gs` to get a web address.
2. In the source folder, create a file called `.env.production.local` with one line: `NEXT_PUBLIC_FORM_ENDPOINT=https://script.google.com/macros/s/XXXX/exec`
3. Run the build below and upload the new `out` folder. Forms then ask for a WhatsApp number, save the enquiry and email the team. If saving ever fails, the visitor is sent to WhatsApp as before.

## Building it again after an edit
Needs Node 20.9 or newer.
```
npm install
npm run build:live
```
The new website is in `out`. Upload its contents. Photos are resized for phones automatically during the build.
Use `build:live` for the real site. Plain `npm run build` makes a preview that asks Google not to list it.
