# estate-test-site

`estate-test-site-dev` serves the public proof-site stamp for the SemanticGate test estate. `GET /stamp` answers JSON with `estate`, `project`, `tier`, and `source_sha`. The SHA identifies the Git commit used to build the Worker.

`npm run deploy` deploys the Free default `estate-test-site-dev`. `npm run deploy -- --env corner` deploys `estate-test-site-corner` to the company account with workers.dev and preview URLs off. Packet 000762 checkpoint K6 runs the corner deploy, and K7 attaches the hostname.

Run `npm ci` and `npm run dev` to serve the stamp locally.
