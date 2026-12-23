# Tag Manager changes for launch day (container GTM-MRBT8L4W)

Checked on the live site on 23 December 2026, container version 13.

**Works as it is:** WhatsApp, phone and email click events.

**Add**
1. A Custom Event trigger named `generate_lead`. The new forms send this once, when an enquiry is really sent.
2. Fire the GA4 `generate_lead` event and the Meta `Lead` event from that trigger. Mark `generate_lead` as a key event in GA4 and import it into Google Ads.
3. Optional: Custom Event triggers for `form_complete`, `calculator_complete` and `instagram_post`.

**Fix**
1. Meta `Lead` currently fires when someone clicks an Apply link, before they send anything. Move it to the new trigger.
2. The old "application received" page trigger fires a second PageView instead of a lead. Remove it, that page is gone.
3. The `/lp/` thank-you pages send `SubmitApplication` to Meta. Change it to `Lead` so all enquiries count the same way.

**Good news:** the WordPress site loads Google Analytics twice, once through the Site Kit plugin and once through this container, which probably inflates visits. The new site loads it once. Expect visit numbers to look lower after launch, and do not read that as a drop in traffic.

**Test:** open Preview in Tag Manager on the real domain, send one form and tap WhatsApp once. You should see one `generate_lead` and one `click_whatsapp`.
