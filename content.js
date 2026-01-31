(() => {
    // Map digit keys "0"-"9" to their numeric values
    const digitKeys = {
        "0": 0, "1": 1, "2": 2, "3": 3, "4": 4,
        "5": 5, "6": 6, "7": 7, "8": 8, "9": 9
    };

    /**
     * Key event handler. If a digit key is pressed with Ctrl held
     * (and Alt/Meta not held), message the background service worker
     * to trigger the correct bookmark.
     * @param {KeyboardEvent} event the keyboard event
     */
    const keyHandler = (event) => {
        if (event.key in digitKeys && event.ctrlKey && !event.altKey && !event.metaKey) {
            chrome.runtime.sendMessage({
                key: digitKeys[event.key],
                newTab: event.shiftKey
            });
        }
    };

    document.addEventListener("keydown", keyHandler, false);
})();
