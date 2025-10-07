// contentScript.js
window.addEventListener("message", (event) => {
  if (event.source !== window) return;
  if (event.data?.source !== "react-state-debugger") return;

  // Send to background script
  chrome.runtime.sendMessage({
    source: "react-state-debugger",
    payload: event.data.payload,
  });
});
