# estate-test-site

`estate-test-site-dev` serves the public proof-site stamp for the SemanticGate test estate. `GET /stamp` returns `estate`, `project`, `tier`, and `source_sha` as JSON. The SHA identifies the Git commit used to build the Worker.

Packet 000762 checkpoint K6 deploys the Worker with `npm run deploy`, which reads the SHA from the checked-out commit and passes it to Wrangler at build time.

Run `npm ci` and `npm run dev` to serve the stamp locally.
