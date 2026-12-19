# OSINT Bookmarklet Library

Browser-native JavaScript bookmarklets for collecting page metadata and identifying useful on-page pivots.

## Available bookmarklets

- Page metadata
- Page links
- Email addresses
- Phone numbers
- Page headings
- Page images

## Use

```js
import { listBookmarklets, runBookmarklet, createBookmarkletUrl } from "./bookmarklets.js";

console.table(listBookmarklets());
const metadata = runBookmarklet("pageMetadata");
const url = createBookmarkletUrl("pageLinks");
```

Copy a generated URL into a browser bookmark's URL field to run it on the active page. Review the source before using bookmarklets on sensitive pages. Results remain in the browser session and are not sent to a remote service by this library.
