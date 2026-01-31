chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
    // We don't need to send anything so respond quickly
    sendResponse();

    // Request all bookmarks from chrome and then handle
    // the request
    chrome.bookmarks.getTree().then((allBookmarks) => {
        // allBookmarks is the root of the tree

        // We need to get to the bookmarksbar
        const bookmarksBar = allBookmarks[0].children[0].children;

        // Shift the 0 to the correct position
        const key = req.key === 0 ? 9 : req.key - 1;

        const desiredItem = bookmarksBar[key];
        if (desiredItem && desiredItem.url) {
            const url = desiredItem.url;

            if (url.indexOf("javascript:") === 0) {
                // JavaScript bookmarklets need to be decoded and then
                // executed in the page's main world context
                const code = decodeURIComponent(url.substring("javascript:".length));
                chrome.scripting.executeScript({
                    target: { tabId: sender.tab.id },
                    func: (bookmarkletCode) => {
                        eval(bookmarkletCode);
                    },
                    args: [code],
                    world: "MAIN"
                });
            } else {
                if (req.newTab) {
                    chrome.tabs.create({ url: url, active: true, openerTabId: sender.tab.id });
                } else {
                    chrome.tabs.update(sender.tab.id, { url: url });
                }
            }
        }
    });
});
