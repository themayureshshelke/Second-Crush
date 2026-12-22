# Location Content Specification — The Second Crush

This specification defines the location content strategy, verified city data audit, business model verification requirements, duplicate-content protection rules, and SEO metadata plan for **The Second Crush** location pages (`/mumbai-catering/`, `/nagpur-catering/`, `/akola-catering/`).

---

## 1. Audit of Existing Location Data

| City | Verified Information | Unverified Information |
| :--- | :--- | :--- |
| **Mumbai** | • Listed in `business.serviceCities` as an active service city<br>• Phone: `+91 8421430738`<br>• Email: `events@thesecondcrush.com`<br>• Form option present in catering quote form | • Physical kitchen or preparation hub address in Mumbai<br>• Specific Mumbai areas/suburbs served<br>• Local office address or business hours<br>• Local staff/team structure<br>• Venue partnerships in Mumbai<br>• Mumbai-specific event photos & customer testimonials |
| **Nagpur** | • Listed in `business.serviceCities` as an active service city<br>• Phone: `+91 8421430738`<br>• Email: `events@thesecondcrush.com`<br>• Form option present in catering quote form | • Physical kitchen or preparation hub address in Nagpur<br>• Specific Nagpur localities/suburbs served<br>• Local office address or business hours<br>• Local staff/team structure<br>• Venue partnerships in Nagpur<br>• Nagpur-specific event photos & customer testimonials |
| **Akola** | • Listed in `business.serviceCities` as an active service city<br>• Phone: `+91 8421430738`<br>• Email: `events@thesecondcrush.com`<br>• Form option present in catering quote form | • Physical kitchen or preparation hub address in Akola<br>• Specific Akola localities/areas served<br>• Local office address or business hours<br>• Local staff/team structure<br>• Venue partnerships in Akola<br>• Akola-specific event photos & customer testimonials |

> [!IMPORTANT]
> No unverified locations, addresses, or service radii have been assumed or manufactured.

---

## 2. Business Model Determination per City

For all three cities (**Mumbai**, **Nagpur**, **Akola**):
- **Service Area Type**: Event-only catering service area.
- **Physical Infrastructure**: The repository currently does **not** confirm whether there are physical commercial kitchens, localized preparation hubs, or customer-facing offices in each city versus a mobile catering execution model.
- **Status**: `TODO — BUSINESS OWNER VERIFICATION REQUIRED` for all three cities.

---

## 3. Verified City Information & Exclusions

### Verified Capabilities Across All Service Cities
- **Services Available**: Pure vegetarian catering for weddings, corporate events, birthday parties, house functions, and Jain events.
- **Dietary Options**: Dedicated Jain catering options prepared without onion, garlic, or root vegetables.
- **Service Deliverables**: Catering setup, buffet presentation, live food counters, serving staff, and post-event cleanup.
- **Guest Range**: Minimum 20 guests (enforced by form validation `min="20"`).

### Explicit Exclusions (Not Inferred / Not Invented)
- Specific neighbourhoods or suburb lists
- Street addresses or Google Business Profile map pins
- Local landmarks or venue recommendations
- Travel radius restrictions or delivery fee tiers
- City-specific operational hours
- Invented local testimonials or fake customer reviews

---

## 4. SEO Search Intent Plan

| City | Primary Search Intent | Secondary Search Intent |
| :--- | :--- | :--- |
| **Mumbai** | `Pure veg catering in Mumbai` | • `Wedding catering in Mumbai`<br>• `Corporate catering in Mumbai`<br>• `Jain catering in Mumbai`<br>• `Party catering in Mumbai` |
| **Nagpur** | `Pure veg catering in Nagpur` | • `Wedding catering in Nagpur`<br>• `Corporate catering in Nagpur`<br>• `Jain catering in Nagpur`<br>• `Party catering in Nagpur` |
| **Akola** | `Pure veg catering in Akola` | • `Wedding catering in Akola`<br>• `Jain catering in Akola`<br>• `House function catering in Akola` |

> [!NOTE]
> All search intents focus directly on pure vegetarian and Jain catering terms without keyword stuffing.

---

## 5. Location Page Content Structure

Proposed 11-section modular blueprint for each city page:

```text
1. Breadcrumb (Home > Locations > Catering in [City])
2. Location Hero (H1, city value proposition badge, phone & WhatsApp CTAs)
3. What We Cater in [City] (Overview of pure veg offering)
4. City-Specific Service & Preparation Information (Kitchen/hub model once verified)
5. Relevant Event Types (Weddings, Corporate, Parties, House Functions)
6. Dedicated Jain Catering Options in [City]
7. Catering Service & Setup Details (Buffet setup, serving staff, cleanup)
8. Verified Local Proof (Real photos & real testimonials once provided by owner)
9. Relevant Service & Menu Links (Internal linking to service pages & menu)
10. Frequently Asked Questions (City-tailored FAQs)
11. Quote CTA Section (Link to inquiry form & WhatsApp)
```

---

## 6. Duplicate-Content Protection Rules

To prevent location pages from becoming duplicate doorway pages:

1. **No Keyword Swap Templates**: A location page must NOT be built by simply taking the homepage or another city page and swapping the city name.
2. **Minimum Unique Data Requirement**: Each location page must contain at least 3 verified, city-specific operational facts (e.g. verified neighbourhood service coverage, local kitchen setup, real local event photos, or authentic customer feedback).
3. **Draft / Noindex Guardrail**: If a city lacks verified unique operational information, it will **NOT** be marked as production-ready. It will remain in draft state (`noindex, follow` and excluded from `sitemap.xml`) with the status:
   > *"Insufficient verified unique content for independent location landing page."*

---

## 7. SEO Metadata Plan

| City | Title | Meta Description | H1 | Canonical | Indexability |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mumbai** | `Pure Veg Catering Services in Mumbai \| The Second Crush` | Pure veg catering services in Mumbai for weddings, corporate events, and family functions with customizable menus and Jain options. | Pure Veg Catering Services in Mumbai | `https://www.thesecondcrush.com/mumbai-catering/` | `noindex, follow` (Draft) |
| **Nagpur** | `Pure Veg Catering Services in Nagpur \| The Second Crush` | Pure veg catering services in Nagpur for celebrations, receptions, and gatherings with customizable menus and Jain options. | Pure Veg Catering Services in Nagpur | `https://www.thesecondcrush.com/nagpur-catering/` | `noindex, follow` (Draft) |
| **Akola** | `Pure Veg Catering Services in Akola \| The Second Crush` | Pure veg catering services in Akola for family functions, weddings, and special events with Jain options. | Pure Veg Catering Services in Akola | `https://www.thesecondcrush.com/akola-catering/` | `noindex, follow` (Draft) |

> [!WARNING]
> All location pages remain `noindex, follow` and are excluded from `sitemap.xml` until verified city content is provided by the business owner.

---

## 8. Service-Page Claim Verification Report

Audit of claims across the 5 completed service pages (`wedding`, `corporate`, `birthday`, `house`, `jain`):

| Claim / Term | Status | Verification Context |
| :--- | :--- | :--- |
| **Dedicated Jain Catering** | `VERIFIED` | Offered as pure vegetarian menu options prepared without onion, garlic, or root vegetables. |
| **Onion / Garlic / Root Vegetables** | `VERIFIED` | Accurately described as standard Jain dietary preparation rules; no unverified claims of "certified laboratory root-free" ingredients. |
| **Live Food Stations** | `VERIFIED` | Refers to interactive food counters (chaats, rotis, starters) managed by catering staff. |
| **Banquet Setup** | `VERIFIED` | Refers to physical buffet table arrangement, chafing dishes, and dining layout at events. |
| **Counter Equipment** | `VERIFIED` | Standard food warming and presentation serving dishes provided by the caterer. |
| **Post-Event Cleanup** | `VERIFIED` | Standard catering service inclusion for clearing buffet lines and serving stations. |
| **Corporate Meetings & Events** | `VERIFIED` | Standard corporate event types supported by pure veg buffet catering. |
| **Welcome Drinks** | `VERIFIED` | Non-alcoholic fruit mocktails, coolers, and traditional Indian sharbats. |

---

## 9. Images Policy

- **Images Status**: Completely **OUT OF SCOPE**.
- No image files, variants, dimensions, or scripts were modified in Phase 4.

---

## 10. Questions Requiring Business-Owner Answers

1. **Operation Model**: Do you operate a physical commercial kitchen or prep hub in Mumbai, Nagpur, and Akola, or do you deploy mobile catering teams from a central hub?
2. **Service Areas**: What specific neighbourhoods or regions do you cover in Mumbai (e.g. South Mumbai, Western Suburbs, Navi Mumbai), Nagpur (e.g. Central Nagpur, Dharampeth, Wardha Road), and Akola?
3. **Physical Addresses**: Are there local office or kitchen addresses in any of the three cities that can be listed on location pages?
4. **Capacity Limits**: What is the maximum guest count you can cater for a single event in Mumbai, Nagpur, and Akola?
5. **Local Proof**: Can you provide authentic photography and client testimonials from previous catering events in Mumbai, Nagpur, and Akola?
