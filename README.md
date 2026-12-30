# Linkloom 3.0

[Open the campaign builder](https://hisaankirmani-dev.github.io/Linkloom/) · [Report or track a problem](https://hisaankirmani-dev.github.io/Linkloom/support.html) · [Support guide](SUPPORT.md)

Linkloom adds UTM tags to web addresses so you can compare traffic from different campaigns in your analytics platform. Build one link or tag up to 100 destinations at once. Download a QR code for print or export a CSV for your team.

![Compare two campaign links](docs/Linkloom-compare.jpg)

## Check an existing campaign

[Compare two examples](https://hisaankirmani-dev.github.io/Linkloom/#compare) or paste up to five links into **Check & clean**. Inspect decoded fields and highlighted differences. Copy an address without UTM tags or download a plain-text report. Cleaning keeps other parameters, including click IDs. Avoid private or signed links.

The score starts at 100. Missing source, medium or campaign costs 20 points each. A repeated UTM key costs 10. Each tag using uppercase letters or spaces costs 5. The score measures naming conventions only. It cannot verify a destination or predict traffic. Review any suggested fixes before using them. The first nonempty value is kept for each standard field.

## Try a campaign

1. Choose **Single link** and **Try an example**.
2. Replace the sample destination with a page you manage. Choose Instagram and enter a campaign name such as winter_collection.
3. Enter reel_a in Content, choose **Build link**, then **Copy link**. Repeat with reel_b to distinguish the posts.
4. For multiple destinations, choose **Bulk links**. Paste one address per line and use **Export CSV** after building.

| Field | Purpose | Example |
| --- | --- | --- |
| Source | Where the visitor came from | instagram |
| Medium | The marketing channel | social |
| Campaign | Shared name for a promotion | winter_collection |
| Content | Optional creative label | reel_a |
| Term | Optional search keyword | walnut_carving |

Presets fill source and medium. Edit them to match your team's naming conventions. The Google Ads preset is for manual tagging. Check your existing ad tagging setup before using it.

## More workflows

For per-row tags, choose **Bulk links**, download the CSV template, fill it in, and select the file before choosing **Review CSV**, checking row errors and duplicates, then choosing **Build reviewed CSV**. Each row can have its own destination and UTM values.

In **History**, search by campaign or source and choose **Edit / reuse** to load a saved link. Export and clear apply to all history.

To reuse a channel, fill in Source and Medium, open **Custom channel presets**, name it and save it. Custom presets are stored in this browser and can be removed there.

Linkloom also highlights potential UTM naming inconsistencies for review before sharing.

### Templates and print

In Single link, open **Campaign templates** to save a complete destination and five tags locally. Up to 20 templates can be saved. Delete templates separately from history. On a generated link, open **QR code** and choose a dark colour. A PNG, JPEG or WebP logo up to 2 MB goes below the code.

<details><summary>Preview the QR code controls</summary>

![QR colour and logo controls](docs/Linkloom-QR.jpg)

</details>

## Privacy and limits

- The hosted site uses [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) for page visits and performance. Linkloom processes form values, CSV files and QR images in your browser and does not pass them to analytics. Opening the downloaded index.html locally skips analytics. Your destination needs analytics to report visits. Hosting providers may log page requests.
- The browser stores your theme and up to 50 unique generated URLs. Use **History → Clear history** on a shared device. A downloaded CSV or QR image stays on your device until you delete it.
- Only use public HTTP(S) addresses. Never include personal data or access tokens. All five listed lowercase UTM fields are replaced, including blank optional fields. Other parameters and fragments are retained, but URL encoding can change. Avoid signed links.
- Generated URLs are limited to 8,192 characters and QR codes to 2,000. Test QR images on your phone before printing. Shorter links scan more easily.

## Run and contribute

Download index.html and open it in a modern browser. No build step or server is needed. If the browser blocks clipboard access, copy the selected text manually. Storage for local files depends on the browser.

For a bug report, include your browser, steps and expected result using sample URLs. Contributions should keep offline use working. Before submitting a change, check the following.

- Build https://example.com/?item=2&utm_source=old#shop with the Instagram preset. Confirm item=2 and #shop remain and only one utm_source appears.
- Build a batch with an invalid second line. Check the line number. Correct the address and verify both CSV rows.
- Scan a downloaded QR code and compare the decoded URL with the original.
- Switch themes, test narrow screens and clear history.

## Development

Run `node --test tests/campaign.test.cjs` with Node 22 or newer. See the [contribution guide](CONTRIBUTING.md) and [changelog](CHANGELOG.md).

## Credits

Linkloom is MIT licensed. The QR encoder is Kazuhiko Arase's QRCode for JavaScript, bundled from the qrcode-terminal adaptation. Its notices and license terms are embedded in index.html. Developed with ChatGPT assistance.
