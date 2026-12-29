# MandateOS

MandateOS helps private fund managers compare their fundraising plans with investor mandates. Managers can review potential matches and prepare materials. Allocators can set investment preferences, review opportunities and manage disclosure requests.

![Fund manager demo showing the allocator queue and next actions](docs/workspace.jpg)

*Manager workspace with sample records. The names, commitments and activity shown are illustrative.*

## How a match earns 73 points

Consider a European buyout fund that invests in software and health and accepts $2–8 million commitments. A European buyout investor covers software and writes checks of $2–14 million.

| Criterion | Calculation | Points |
| --- | --- | ---: |
| Strategy | Buyout matches | 30 / 30 |
| Sectors | One of two fund sectors | 15 / 30 |
| Check size | $6M overlap across a $12M investor range | 12.5 / 25 |
| Geography | Europe matches | 15 / 15 |

The [scoring engine](src/lib/fitEngine.js) rounds the total once, from 72.5 to **73**. The denominator for check size is the investor’s range, with a floor of $1M. A shared endpoint alone contributes zero. Check ranges narrower than $1M can earn less than full credit even when covered in full.

The score measures preference overlap. It cannot predict a commitment. The demo also includes illustrative rankings and activity. [Regression tests](src/lib/fitEngine.test.js) cover the example, boundaries, ranking and readiness.

## Run locally

Use Node.js 22 or 24 and npm. For the application, configure a Supabase project you control. You can run the unit tests without credentials.

~~~sh
npm ci
npm test -- --watchAll=false --runInBand
~~~

Copy .env.example to .env.local and supply REACT_APP_SUPABASE_URL and one public client key. REACT_APP_SUPABASE_ANON_KEY takes precedence over REACT_APP_SUPABASE_PUBLISHABLE_KEY. Keep service-role credentials out of the frontend.

~~~sh
npm start
~~~

Open [the homepage](http://localhost:3000/) or jump to the [manager](http://localhost:3000/?demo=gp), [allocator](http://localhost:3000/?demo=lp) or [diligence](http://localhost:3000/?demo=diligence) demo. The client initializes even on demo routes. Live accounts and records require the corresponding Supabase tables, authentication and access policies. This repository contains the frontend and does not provision that backend.

## Code map

| Area | Entry point |
| --- | --- |
| Session, route selection and profile mapping | [App.js](src/App.js) |
| Demo workflows | [Marketplace.jsx](src/components/workspace/Marketplace.jsx) |
| Scoring, readiness and explanations | [fitEngine.js](src/lib/fitEngine.js) |
| Shared controls and forms | [ui.jsx](src/components/ui.jsx) |
| Supabase client | [supabase.js](src/lib/supabase.js) |

## Production build

Run **npm run build** and serve **build/** from a static host such as Vercel, Netlify or Render. Set the public variables at build time and route application paths to index.html. Verify authentication and database policies in a separate test project before connecting real investor records.
