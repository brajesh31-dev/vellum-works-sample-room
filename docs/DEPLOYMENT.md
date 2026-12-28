# Deployment draft
Update the catalogue base URL to the actual GitHub project prefix with trailing slash. Regenerate and commit source and generated site; do not patch generated files. Pages runs deterministic/static, model, actual-app synthetic DOM, loopback HTTP and installed Chrome verification before artifact upload. Deployment is a separate main-only job with Pages/id-token permissions. CodeQL scans JS, Python and Actions; troubleshoot actual findings rather than weakening gates. The candidate has no release, registry, commerce or licence grant. Owner review/configuration and genuine hosted browser success are required before deployment.

## Verified deployment

[Live preview](https://brajesh31-dev.github.io/vellum-works-sample-room/) is served from main via [successful Pages run 52272225739](https://github.com/brajesh31-dev/vellum-works-sample-room/actions/runs/52272225739), corrected source commit `b222ae6f66556624ebccb88b8678dfc132141dd6`. Nineteen published resources were byte-verified; custom unknown path is HTTP 404. No commercial, registry, licence or release action.
