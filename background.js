chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || msg.source !== "react-state-debugger") return;

  // Relay to the panel
  chrome.runtime.sendMessage(msg);
});
