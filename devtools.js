chrome.devtools.panels.create("React State Debugger", "", "panel.html", function (panel) {
  // Inject script into inspected window to forward messages
  panel.onShown.addListener((windowPanel) => {
    chrome.devtools.inspectedWindow.eval(`
        window.addEventListener('message', (event) => {
          if (event.data && event.data.source === 'react-state-debugger') {
            chrome.runtime.sendMessage(event.data);
          }
        });
      `);
  });
});
