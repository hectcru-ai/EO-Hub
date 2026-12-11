export const CHEQROOM_SECTIONS = [
  {
    id: 10,
    title: "The Full Order Lifecycle: Building → Checkout → Check-In → Approvals",
    officialLink: null,
    updated: "Staff Manual",
    body: `
  <p>This is the same real workflow new hires get trained on, start to finish. Each stage has its own detailed click-by-click steps further down this list — this section is the big picture tying them together, not a replacement for those.</p>
  <ol>
    <li><strong>Checking Professor Approval emails</strong> — this often has to happen before an order can move forward. (An email template for missing paperwork is included in that section below.) Check the Equipment Office inbox's Professor Approvals folder, print the approval as a PDF, attach it to the matching Cheqroom order, and flip the status from Pending Professor Approval to Approved. Also check for a COI/Production Permit while you're in there, and attach those too. If a request is denied, change the status accordingly and let the student know to follow up with their professor — that's on them to resolve, not EO staff.</li>
    <li><strong>Building the order</strong> — pull items in priority order: Professor/Special Project orders first, then the soonest student order. Build the combined checklist in the EO Hub app (Check Out-In → New Checkout), pull everything onto a cart, and stage it in the Check-Out Area. If your shift ends before it's done, log an update in the weekly order dashboard so the next shift knows exactly where things stand — don't leave it half-built with no explanation.</li>
    <li><strong>Checkout</strong> — the student physically verifies items against the checklist in the EO Hub app, staff adds any last essentials in Cheqroom (never extras), and the Checkout Agreement gets printed and wet-signed.</li>
    <li><strong>Check-in</strong> — check items in manually, verify function item by item, and flag anything missing or damaged — that becomes a follow-up email, not an on-the-spot argument with the student.</li>
  </ol>
  <div class="callout">If any of these four detailed steps looks different from what you were actually trained on, that's worth flagging to the Manager — the detailed sections are meant to be the single source of truth, so a real mismatch needs fixing there, not just remembered as "how we actually do it."</div>
`,
  },
  {
    id: 100,
    title: "Cheqroom Log-In",
    officialLink: null,
    updated: "Staff Manual",
    body: `
  <ol>
    <li>Go to login.cheqroom.com.</li>
    <li>Click Login (top right).</li>
    <li>Enter your <strong>@regent.edu</strong> work email (not @mail.regent.edu) and click <strong>Log in with SSO</strong>.</li>
  </ol>
`,
  },
  {
    id: 101,
    title: "Making a Reservation",
    officialLink: "https://help.cheqroom.com/en/articles/2286337-creating-a-reservation",
    updated: "New",
    body: `
  <p>Cheqroom's own help article covers the mechanics well (linked above, includes a short video). The short version:</p>
  <ol>
    <li>Reservations → New Reservation. Give it a name — usually the project or the student's name.</li>
    <li>Set the location, and the From/To dates (when the gear is needed vs. due back).</li>
    <li>Add items or kits — search by name or browse by category. Add the Approving Professor and Course.</li>
    <li>Click Reserve.</li>
  </ol>
  <div class="callout">Reservations you haven't finished yet auto-save as Drafts. Careful though — items sitting in a Draft are still available for anyone else to grab. Don't assume a draft has anything locked in.</div>
`,
  },
  {
    id: 102,
    title: "Reservation Statuses",
    officialLink: "https://help.cheqroom.com/cheqroom-s-key-features-explained/reservations-check-outs-and-custody/reservation-overview",
    updated: "New",
    body: `
  <p>Worth knowing these at a glance:</p>
  <ul>
    <li><strong>Draft</strong> — not finalized yet. Equipment is NOT locked in — anyone else can still take it.</li>
    <li><strong>Reserved/Booked</strong> — locked in for that date range. No one else can book it during that window.</li>
    <li><strong>Overdue</strong> — should have already converted to a check-out by now.</li>
    <li><strong>Converted</strong> — became a real check-out; equipment has left the building (or already come back).</li>
    <li><strong>Closed</strong> — completed without ever converting to a check-out.</li>
    <li><strong>Cancelled</strong> — no longer valid; equipment calendar clears back up.</li>
  </ul>
`,
  },
  {
    id: 103,
    title: "Editing a Reservation — Why Timing Matters",
    officialLink: "https://knowledge.cheqroom.com/helpcenter/how-do-i-change-a-reservation",
    updated: "New",
    body: `
  <p>The mechanics: Reservations → open the one you want to change → Actions → Edit → make your changes → click Reserve again to re-book it.</p>
  <div class="callout"><strong>⚠ This is the one that catches people off guard.</strong> Clicking Edit doesn't just let you tweak a reservation in place — it puts the <em>entire</em> reservation back into Draft status first. And while it's in Draft, every item in it becomes available for anyone else to grab, even though you thought it was already locked in for your student.</div>
  <p>In practice: if you're editing an already-booked reservation just to swap one item, everything else in it is briefly up for grabs too — not just the one thing you're changing. On a busy day, especially with popular gear, someone else can genuinely take something out from under you in that window. Re-save (click Reserve) as soon as you're done editing — don't leave it sitting in Draft.</p>
`,
  },
  {
    id: 104,
    title: "Canceling a Reservation",
    officialLink: "https://help.cheqroom.com/cheqroom-s-key-features-explained/reservations-check-outs-and-custody/reservation-overview",
    updated: "New",
    body: `
  <p>Open the reservation → Actions → Cancel. This clears the equipment's calendar for that date range, so it becomes bookable by someone else right away. Lower-risk than editing — nothing lingers in a Draft state first.</p>
`,
  },
  {
    id: 105,
    title: "Checking EO Email & Attaching Approvals",
    officialLink: null,
    updated: "Staff Manual",
    body: `
  <ol>
    <li>Open the Equipment Office inbox (outlook.office.com/mail/equipment@regent.edu) → Professor Approvals folder.</li>
    <li>Print the approval email as a PDF.</li>
    <li>Open Cheqroom (login.cheqroom.com) and find the matching order.</li>
    <li>Open the reservation → Attachments tab → drag the approval PDF in.</li>
    <li>Change the order's status from Pending Professor Approval → <strong>Approved</strong>.</li>
    <li>Go back to the EO email, check for a COI and/or Production Permit, and download any permits.</li>
    <li>Return to Cheqroom and attach that paperwork to the corresponding order too.</li>
  </ol>
  <div class="callout">If a request is denied: change the status accordingly and email the student to let them know they need to follow up with their professor.</div>

  <div style="margin-top:18px; border-top:1px solid var(--line-soft); padding-top:16px;">
    <div style="font-weight:700; font-size:13px; margin-bottom:6px;">📧 Email Template — Missing Paperwork (Reservation Approaching)</div>
    <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:10px;">Use this when a student's pickup date is coming up and we still haven't received the required approval or permits. Copy the text below and paste it into a new email.</div>
    <div style="background:var(--bg); border:1px solid var(--line); border-left:4px solid var(--amber); border-radius:6px; padding:12px 14px; font-size:13px; font-family:monospace; white-space:pre-wrap; line-height:1.6; user-select:all;">Subject: Action Required — Missing Paperwork for Equipment Reservation #[RESERVATION #]

Dear [Student Name],

Your equipment reservation (#[RESERVATION #]) is scheduled for pickup on [DATE]. As we begin preparing your order, we noticed that we have not yet received the required documentation to process it.

To avoid any delay or cancellation of your reservation, please contact Admin Services as soon as possible to ensure all necessary forms and approvals are submitted prior to your pickup date:

    Ryland Murphy
    Logistics Manager, Administrative Services
    ADM 116 — 1000 Regent University Drive, Virginia Beach, VA 23464
    757.352.4034 | rylamur@regent.edu

If you have any questions or believe this message was sent in error, please don't hesitate to reach out to us directly at equipment@regent.edu.

Thank you,
Equipment Office
Regent University</div>
  </div>
`,
  },
  {
    id: 106,
    title: "Building an Order (Staff)",
    officialLink: null,
    updated: "Staff Manual",
    body: `
  <ol>
    <li>In Cheqroom, prioritize <strong>Professor orders and Special Projects</strong> first, then the <strong>soonest student order</strong> (anything due within the next 2 days).</li>
    <li>Open the order → Actions (top right) → <strong>Generate PDF</strong> → select Reserve Item List → Generate.</li>
    <li>Open Attachments → open the reservation-item-list → Print.</li>
    <li>Review the order in Cheqroom before pulling anything: check for missing essentials (C-Fast cards, batteries). Note anything missing in the Cheqroom order comments so whoever checks the student out knows to add it.</li>
    <li>Pull all listed items. Small orders → gray carts; larger orders → the 3-shelf equipment cart.</li>
    <li>Note any unavailable items (most often: something still checked out that's due back later).</li>
    <li>Repeat for all Professor/Special Project orders, then move to student orders the same way.</li>
    <li>The checkout checklist is now built in the EO Hub app — staff builds it under <strong>Check Out-In → New Checkout</strong> before the student's pickup date. Place the printed Cheqroom liability form on the cart with the order.</li>
    <li>Stage the finished cart in the Check-Out Area with the Cheqroom liability form.</li>
  </ol>
  <div class="callout">Only build 1–2 days out. Never build an order 3+ days ahead. <strong>If you can't finish building an order during your shift, log an update in the weekly order dashboard</strong> so the next shift knows exactly where things stand — don't leave it half-done with no explanation.</div>
`,
  },
  {
    id: 107,
    title: "Creating a Check-out in Cheqroom & Adding Items",
    officialLink: "https://help.cheqroom.com/en/articles/2352210-creating-a-check-out",
    updated: "New",
    body: `
  <p>Converting a reservation, or starting a check-out fresh: open it → Proceed to Checkout (or Check-outs → New Check-out). Add items or kits by searching the name or browsing by category.</p>
  <div class="callout">Adding an essential item (a battery, a C-Fast card) at checkout is normal and expected. Adding an extra camera, light, or anything not already approved is not — that needs to go back through Reservation/approval first.</div>
`,
  },
  {
    id: 108,
    title: "Order Checkout (Staff Process)",
    officialLink: null,
    updated: "Staff Manual",
    body: `
  <ol>
    <li>Locate the student's built order on its cart.</li>
    <li>Have the student verify the checklist — nothing missing, add anything flagged at the bottom.</li>
    <li>In Cheqroom, open the student's order → Proceed to Checkout. Add any essential items needed (batteries, C-Fast cards) — <strong>not</strong> extra cameras/lights/unapproved gear.</li>
    <li>Pull anything that couldn't be pulled earlier.</li>
    <li>Once the student's completed and signed every checklist/item form (any unchecked item must be verified missing and initialed as such), click <strong>Check Out</strong> in Cheqroom.</li>
    <li>Actions → Generate PDF → Generate → Attachments → open <code>eo-check-out-agreement-wsignature</code> → Print.</li>
    <li>Review the agreement with the student and have them sign the final page.</li>
    <li>Staple all paperwork together and place it in the active order bin below the counter.</li>
  </ol>
  <div class="callout">Priority goes to senior &amp; thesis projects with chair/professor approval.</div>
`,
  },
  {
    id: 109,
    title: "Check-In in Cheqroom",
    officialLink: "https://help.cheqroom.com/en/articles/2740749-how-to-complete-a-check-in",
    updated: "New",
    body: `
  <p>Find the open check-out (Check-outs → filter Open, or from the student's Contact page), open it, and select the items being returned — checking the box next to each one. Click Check-in (top right) to complete it.</p>
  <ul>
    <li>Checking in only some items? That's fine — it's a partial check-in. The check-out stays open until everything's back, or someone manually closes it.</li>
    <li>Anything not selected stays showing as checked out — that's expected if it's genuinely not back yet.</li>
  </ul>
`,
  },
  {
    id: 110,
    title: "Order Check-In (Staff Process)",
    officialLink: null,
    updated: "Staff Manual",
    body: `
  <ol>
    <li>Provide a cart for the student's return. Let them know you'll check gear in and go over each item individually — any issues found get emailed after.</li>
    <li>In Cheqroom, check items in manually (select the checkbox next to each item on the check-out's detail page). Anything still showing "checked out" afterward must be manually counted and verified present before check-in.</li>
    <li>Note any missing items — they don't get checked in.</li>
    <li>Pull the student's paperwork from the active bin and manually verify function and completeness — <strong>cameras are one line item in Cheqroom but multiple physical parts</strong>; confirm everything that went out came back, and that every electronic item powers on, records, etc.</li>
    <li>Repeat for every item with its own checklist.</li>
    <li>In Cheqroom, check whether each issue was already noted at checkout. If not, add it to the item's description (with date) or as a comment. If it <em>was</em> pre-existing, drop it from your issues list.</li>
    <li>If anything's missing or damaged, email the student directly, <strong>CC the EO Manager and CTV Chair</strong>, with the full list of issues.</li>
  </ol>
`,
  },
  {
    id: 111,
    title: "Pulling an Item From an Order Already Sitting in the Office",
    officialLink: null,
    updated: "Needs a recorded walkthrough",
    body: `
  <p>The scenario: a student's order is already built and sitting in the office, not yet checked in (or checked out but not returned) — and something in it is needed elsewhere. No official Cheqroom article covers this exact situation; it's genuinely an EO workflow, not a documented Cheqroom feature.</p>
  <div class="callout">📹 This is the one that most needs a real recorded walkthrough on this exact screen, showing a real example as it happens — not a written summary. Use the Manage Video button below once one's been recorded.</div>
`,
  },
  {
    id: 112,
    title: "Daily Procedures & Spot Checks",
    officialLink: null,
    updated: "Staff Manual",
    body: `
  <h4>Start of Shift</h4>
  <ol>
    <li>Personal items go below the counter.</li>
    <li>Battery Station: move fully-charged batteries into their bin; place "to-be-charged" batteries on chargers. <strong>V-Mount and Gold Mount batteries must be checked daily so they never drop below 90%</strong> while in EO custody. Repeat as needed through the shift.</li>
    <li>Check the EO email: print approval emails as PDF and attach to the matching order; download and attach any permits.</li>
    <li>In Cheqroom: handle Professor class orders first (build no later than 12 hrs before class — no approvals/permits needed, but accuracy matters since it directly affects the class). Then work student orders in pickup order. Print checkout paperwork only once an order is fully built. Check in returns as they arrive.</li>
  </ol>
  <div class="callout">If you start an order but can't finish before your shift ends, leave a checklist showing exactly what's been pulled so the next person can finish it.</div>
  <h4>Daily Spot-Check Schedule</h4>
  <ul>
    <li><strong>Monday</strong> — Cameras</li>
    <li><strong>Tuesday</strong> — Lenses</li>
    <li><strong>Wednesday</strong> — Dollies &amp; Batteries</li>
    <li><strong>Thursday</strong> — Cables</li>
    <li><strong>Friday</strong> — Sound</li>
  </ul>
  <p>Handle any first-thing-in-the-morning checkout/return before other tasks. Early checkouts/returns are only done if you're actually available — don't worry about reminding students of their pickup/return times.</p>
`,
  },
  {
    id: 113,
    title: "Reporting & Invoicing Equipment Issues (Check-In)",
    officialLink: null,
    updated: "New",
    body: `
  <p>What happens from the moment staff notice a problem with returned gear, through pricing, invoicing, and account holds. There are two ways an issue gets reported, and they converge into the same review/invoice/follow-up pipeline once they land in the <strong>To Review</strong> tab.</p>

  <h4>Path A — Issue on a kit's checklist (at check-in)</h4>
  <ol>
    <li>While checking in an order, set an item's issue dropdown instead of checking it off: <strong>Missing</strong>, <strong>Damaged (repairable in-house)</strong> — flat $30, <strong>Damaged (not repairable in-house)</strong> — needs a real cost, <strong>Dirty</strong> — flat $10, <strong>Scratched Lens</strong> — needs a real cost, or <strong>Wet/Waterlogged</strong> — needs a real cost.</li>
    <li>For anything needing a real cost, a <code>$</code> field appears next to it — fill it in now or price it later (see Pricing below).</li>
    <li>Click <strong>"Generate Draft for Review"</strong> any time — produces the warm heads-up note. <strong>Copy Text only</strong>, nothing sends automatically.</li>
    <li>Click <strong>Complete Check-In</strong>. Anything flagged (or a late order) now appears in <strong>To Review</strong>.</li>
  </ol>

  <h4>Path B — Loose item issue (not on any kit checklist)</h4>
  <p>Cables, batteries, individual accessories — anything reported outside a kit's checklist.</p>
  <ol>
    <li>Report it either right inside the check-in screen ("Report a Loose Item Issue," saves silently) or through the same form in To Review. Shows up as a card under <strong>Manually Reported Item Issues</strong>.</li>
    <li>Click <strong>"📧 View Draft (heads-up note to student)"</strong> for the same kind of warm note Path A gets — Copy Text only.</li>
    <li>Click <strong>"📧 Email Draft"</strong> to generate the separate internal notification email (to hectcru@regent.edu) summarizing what was reported.</li>
  </ol>

  <div class="callout">From here, both paths work the same way in To Review.</div>

  <h4>Pricing anything that needs a real cost</h4>
  <p>Each unpriced line shows a <strong>🔎 B&amp;H Search</strong>, an <strong>✉️ Request Quote</strong> (pre-filled email to ITPurchasing with the B&amp;H link), and a <strong>$ quoted cost</strong> field. The status badge updates itself: <em>Not yet requested</em> → <em>Waiting on quote</em> → <em>✅ Ready to invoice</em> once a cost is entered.</p>

  <h4>Pre-Invoice Verification</h4>
  <p>Before Send Invoice becomes clickable, an assistant manager must check two boxes <strong>per flagged item</strong>: "Confirmed not already noted in Cheqroom" and "Confirmed not already noted in the EO app." Until every item on that order or report is checked, Send Invoice stays disabled with a warning in its place — Copy Text still works regardless, so the draft can always be reviewed or copied by hand.</p>

  <h4>Send the formal invoice</h4>
  <p>Once there's a confirmed dollar amount and the verification checklist is complete, send the itemized invoice — either from the <strong>"🧾 Invoice Follow-Up — Quick Send"</strong> box at the top of the page (look up by reservation #) or from the <strong>"🧾 View Invoice Email"</strong> button on the specific card. Type the student's email in; it's CC'd to <strong>busoff@regent.edu</strong> automatically.</p>
  <div class="callout">Clicking Send Invoice does <em>not</em> automatically check "Email sent" below — that's a manual step by design, so staff only start the 7-day clock once they're sure the email actually went out.</div>

  <h4>"Found After All" — item turns up after being marked Confirmed Lost</h4>
  <p>If a missing item is later found or returned, click <strong>"↩ Found After All"</strong> next to it. Enter how many days late it came back — the replacement-cost charge is replaced entirely with a late fee ($5/item/day, capped at $50/day), and that item's verification checkboxes reset since it's now a different charge needing fresh sign-off. Currently scoped to kit-checklist items only, not loose item reports.</p>

  <h4>Follow-Up Tracking (check these off as they happen)</h4>
  <p>On every order and loose item report card: Email sent to student <em>(stamps the time — starts the 7-day clock)</em>, Cheqroom hold placed, Registration hold placed, Invoice paid, Access restored, Replacement item received, Replacement item entered into inventory.</p>

  <h4>Action Items (automatic reminders)</h4>
  <p>A card at the top of To Review watches the Follow-Up Tracking boxes and surfaces two things automatically: <strong>Suspend Cheqroom access</strong> (7+ days after "Email sent," no payment/hold yet) and <strong>Place registration hold</strong> (once the semester end date has passed with no payment/hold yet). Each has a "✅ Mark [Hold] Placed" button that clears it and checks the matching Follow-Up box.</p>

  <div style="margin-top:18px; border-top:1px solid var(--line-soft); padding-top:16px;">
    <div style="font-weight:700; font-size:13px; margin-bottom:6px;">Quick reference — who gets which email</div>
    <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
      <tr style="border-bottom:1px solid var(--line-soft);"><th style="text-align:left;padding:4px;">Email</th><th style="text-align:left;padding:4px;">Trigger</th><th style="text-align:left;padding:4px;">Recipient</th><th style="text-align:left;padding:4px;">Sent via</th></tr>
      <tr><td style="padding:4px;">Heads-up note</td><td style="padding:4px;">"View/Generate Draft" (either path)</td><td style="padding:4px;">Student</td><td style="padding:4px;">Copy Text only</td></tr>
      <tr><td style="padding:4px;">Internal notification</td><td style="padding:4px;">"Email Draft" (loose items only)</td><td style="padding:4px;">hectcru@regent.edu</td><td style="padding:4px;">Copy Text only</td></tr>
      <tr><td style="padding:4px;">Formal invoice</td><td style="padding:4px;">"Send Invoice" / "Quick Send"</td><td style="padding:4px;">Student, CC busoff@regent.edu</td><td style="padding:4px;">One-click mailto: link</td></tr>
    </table>
  </div>
  <div class="callout">⚠ The "Email sent" checkbox is what starts the Action Items clock — it isn't tied to the Send Invoice button. If a reminder isn't showing up when expected, check whether that box actually got checked.</div>
`,
  },
];
