(() => {
    // Change these two values to customize message text.
    const FONT_SIZE = '16px';
    const LINE_HEIGHT = '1.45';

    // These selectors are the ones used by the working DevTools snippet.
    const ROOT_SELECTOR = [
        '[data-testid^="conv-msg-"] .focusable-list-item',
        '[data-testid="msg-container"]'
    ].join(',');

    const styled = new WeakSet();

    function applyTextStyles(container) {
        const walker = document.createTreeWalker(
            container,
            NodeFilter.SHOW_TEXT
        );

        let node;
        while ((node = walker.nextNode())) {
            const element = node.parentElement;
            if (!element || styled.has(element)) continue;

            if (element.closest(
                'svg, [data-icon], .emoji, img, video, canvas'
            )) continue;

            styled.add(element);
            element.style.setProperty('font-size', FONT_SIZE, 'important');
            element.style.setProperty('line-height', LINE_HEIGHT, 'important');
        }
    }

    function scan(node) {
        const element = node instanceof Element
            ? node
            : node?.parentElement;

        if (!element) return;

        const messageRoot = element.closest(ROOT_SELECTOR);
        if (messageRoot) {
            applyTextStyles(element);
            return;
        }

        element.querySelectorAll(ROOT_SELECTOR).forEach(applyTextStyles);
    }

    // Style messages already present when the extension loads.
    scan(document.documentElement);

    // Also style messages rendered later by WhatsApp's dynamic interface.
    const observer = new MutationObserver(records => {
        for (const record of records) {
            if (record.type === 'characterData') {
                scan(record.target);
            }
            record.addedNodes.forEach(scan);
        }
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true
    });
})();
