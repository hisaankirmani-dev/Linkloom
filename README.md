# Linkloom

Build UTM campaign links locally in a browser. No installation, account, analytics scripts or external dependencies.

## Try it

Open index.html in a browser and choose **Try an example**. Replace the example URL with a site you manage. Use the same campaign name for related posts and change Content for each version, such as reel_a and reel_b. Build and copy each link before editing the next one.

A UTM tag is a label in a web address. Your site's analytics software must already support these tags to report visits. Linkloom itself records no clicks. Anyone seeing the link can read the labels.

## Check a change

- Start with https://example.com/?item=2&utm_source=old#shop and enter instagram, social and winter_sale. Check that item=2 and #shop survive and only one utm_source remains.
- Enter A & B as content. Check that the ampersand becomes %26.
- Clear the form and check that Copy is disabled.
- Try a mailto: link and check that there is no output.

Avoid signed URLs as changing query encoding may invalidate signatures. Only the five lowercase UTM fields shown are replaced.

## Contribute

Open an issue with your browser, steps, expected result and actual result. Use example.com instead of sharing private links. Pull requests should include a test example. Please keep the app usable offline.

Initial implementation created with ChatGPT assistance.
