const bookmarklets = {
  pageMetadata: {
    title: "Page metadata",
    description: "Copy the page title, URL, description, canonical URL, and language.",
    code: () => ({
      title: document.title,
      url: location.href,
      description: document.querySelector('meta[name="description"]')?.content ?? "",
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      language: document.documentElement.lang || ""
    })
  },
  pageLinks: {
    title: "Page links",
    description: "Collect unique HTTP and HTTPS links visible in the document.",
    code: () => [...new Set([...document.querySelectorAll("a[href]")].map(link => link.href).filter(url => /^https?:/i.test(url)))]
  },
  emailAddresses: {
    title: "Email addresses",
    description: "Find email address strings in visible page text.",
    code: () => [...new Set(document.body.innerText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [])]
  },
  phoneNumbers: {
    title: "Phone numbers",
    description: "Find common North American phone number strings in visible page text.",
    code: () => [...new Set(document.body.innerText.match(/(?:\+?1[ .-]?)?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}/g) ?? [])]
  },
  headings: {
    title: "Page headings",
    description: "Collect heading text in document order.",
    code: () => [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(node => ({ level: node.tagName, text: node.innerText.trim() })).filter(item => item.text)
  },
  images: {
    title: "Page images",
    description: "Collect image URLs and available alternative text.",
    code: () => [...document.images].map(image => ({ src: image.currentSrc || image.src, alt: image.alt || "", width: image.naturalWidth, height: image.naturalHeight }))
  }
};

export function listBookmarklets() {
  return Object.entries(bookmarklets).map(([id, item]) => ({ id, title: item.title, description: item.description }));
}

export function runBookmarklet(id) {
  const item = bookmarklets[id];
  if (!item) throw new Error("Unknown bookmarklet: " + id);
  return item.code();
}

export function createBookmarkletUrl(id) {
  const item = bookmarklets[id];
  if (!item) throw new Error("Unknown bookmarklet: " + id);
  const source = "(" + item.code.toString() + ")()";
  return "javascript:(()=>{const result=" + source + ";prompt('OSINT Bookmarklet result',JSON.stringify(result,null,2));})()";
}

export { bookmarklets };
