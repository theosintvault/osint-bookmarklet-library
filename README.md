# OSINT Bookmarklet Library

JavaScript functions that read selected information from the page you are viewing, plus a Python catalog module.

## Included functions

- Page title, URL, description, canonical URL, and language.
- HTTP and HTTPS links.
- Email address strings and common North American phone number strings in visible page text.
- Page headings.
- Image URLs, alternative text, and dimensions.

This repository contains six bookmarklet functions. It is not the source for the larger hosted Bookmarklet Library.

## Install and inspect

1. Clone the repository: `git clone https://github.com/theosintvault/osint-bookmarklet-library.git`.
2. Open `bookmarklets.js` and inspect the function you intend to run.
3. List available IDs with `node --input-type=module -e "import('./bookmarklets.js').then(({listBookmarklets}) => console.log(listBookmarklets()))"`.
4. Generate a bookmark URL with `node --input-type=module -e "import('./bookmarklets.js').then(({createBookmarkletUrl}) => console.log(createBookmarkletUrl('pageMetadata')))"`. Replace `pageMetadata` with the ID you reviewed, then copy the printed URL into a browser bookmark.

Run the source check with:

```sh
npm run check
```

## Source files

- `bookmarklets.js`: JavaScript bookmarklet functions and URL builder.
- `osint_bookmarklet_library.py`: Python catalog metadata.
- `package.json`: JavaScript module and check command.
- `tests/bookmarklets.test.js`: JavaScript tests.

Live library: https://theosintvault.io/osint-bookmarklet-library
