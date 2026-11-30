# Freight Slovenia design review

Reviewed 30 November 2026. This release renames the public brand across all seven editions and refines the existing charcoal and yellow identity.

## Findings and changes

| Area | Observed issue | Resulting design |
| --- | --- | --- |
| Desktop navigation | The company-listing action wrapped to two lines; long German labels exceeded the intended header height. | A three-column header keeps navigation, language and listing controls aligned. Labels stay on one line; tablet navigation moves into a menu below 1200px. |
| Mobile navigation | The listing action disappeared, and the menu covered the introduction. | The expanded menu uses normal layout flow, includes the listing action, and provides five links with 48px target heights. Escape closes the menu and restores focus; navigation, outside clicks, leaving the header and desktop resizing close it too. |
| Identity | The old name appeared in navigation, metadata, dictionaries, article authorship and structured data. | Freight Slovenia has one consistent wordmark and matching favicon. Titles, authors and Organization/WebSite metadata use the new name across the translated editions. |
| Search and filters | Search relied on its placeholder; filter styling differed from the other controls. | A visible label, clear focus treatment, consistent control sizes and service chips make the directory easier to scan and operate. |
| Content styling | Text sizes, card borders and spacing differed between page types. | Shared neutral colours, readable body text, rounded controls, contained logos and consistent spacing connect directory cards, profiles, service pages, articles and forms. |
| Footer | Small links and a single undifferentiated row offered little navigation. | Grouped directory and guide links, a clear brand statement and all seven language links provide a useful second navigation. |
| Tablet spacing | A final browser pass found inherited padding making the closed tablet header 100px tall. | Use one grid row when the tablet menu is closed, reset the inherited row gap, and add a second row only while the menu is open. |

## Validation

- TypeScript and all 53 unit tests passed.
- All 60 PostgreSQL publication, search and access-control assertions passed.
- All 41 rendered-route checks passed.
- All 315 public pages passed against both the Node build and the production Worker artifact, including translated content, proper branding, canonicals, reciprocal language links, sitemap metadata, photographs and preview noindex rules.
- Emulated sign-in, private overview and editions, editor/nonmember access, publication, conflicts, CSRF, archival, revocation and logout passed through 255 service requests.
- Build and deployment dry run passed. All 60 packaged assets preserved their bytes, MIME types, HEAD and cache responses.
- Browser checks covered all seven languages at 320, 1200 and 1440px. The navigation did not wrap or overflow horizontally.
- Browser checks covered 12 page types at 320, 768 and 1280px, with no horizontal page overflow or root error boundary. Additional visual and interaction checks covered 375px phones and a 1024px German tablet layout.
- Verified the expanded mobile listing action, initial menu focus, Escape focus restoration, closing after page navigation and closing at the desktop breakpoint. Search for Koper rendered 17 companies; advanced filters opened and closed correctly.
- Primary measured colour pairs: white on charcoal 14.75:1, charcoal on yellow 9.15:1, and muted body text on white 6.01:1.

Browser review used the in-app Chromium browser and an isolated Cloudflare Worker with sourced catalog fixtures, no production domains or database bindings, separate referral analytics, and indexing disabled. The preview-only locale selector was injected during its build; it is not part of production source. No customer enquiry or company submission was sent. Hosted authenticated administration was not signed into; its protected workflows were checked using the emulated database boundary. This is not a cross-browser certification or a full accessibility audit.

Production readback confirmed Freight Slovenia branding on all seven domains, a 77px closed tablet header, and working public submission and protected sign-in forms with no horizontal overflow at 320px. The form notice was increased to the shared 16px body size after this final review. No form was submitted.

The final German submission-page check found a 3px overflow at 320px caused by the long submission-button label setting the grid column's intrinsic minimum width. Grid children can now shrink and the translated action can wrap. Footer links also wrap long compound words inside their columns.
