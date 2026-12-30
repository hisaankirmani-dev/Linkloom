# Contributing to Linkloom

Start with an issue describing the campaign task and an example using example.com. Do not share private campaign URLs or customer data.

1. Fork the repository and make a branch for one change.
2. Open index.html in a browser. Keep the core app self-contained, keyboard accessible and usable offline. Guides and social preview files are separate.
3. Add a regression case for changes to parsing, scoring or exports. Run `node --test tests/campaign.test.cjs` with Node 22 or newer. There are no dependencies to install. The tests use a lightweight DOM stub. They do not check rendering or downloads.
4. Try the single example, compare two links, edit a reviewed CSV row and scan a downloaded QR on a phone. Check dark mode and a narrow screen. Mention any checks you skipped.
5. Open a pull request explaining what changed and how you tested it. Include before and after screenshots for visual changes.

Keep existing licence notices and keep analytics limited to the published site. Do not add campaign data or user identifiers to analytics. Use synthetic data in examples and screenshots.
