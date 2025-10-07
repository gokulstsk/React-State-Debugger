// (function () {
//   const react = window.React;
//   if (!react || react.__STATE_PATCHED__) return;

//   const originalUseState = react.useState;

//   react.useState = function patchedUseState(initialValue, nameHint) {
//     const [value, setValue] = originalUseState(initialValue);

//     const setter = (newValue) => {
//       const resolvedValue = typeof newValue === "function" ? newValue(value) : newValue;

//       window.postMessage(
//         {
//           source: "react-state-debugger",
//           name: nameHint || "state",
//           value: resolvedValue,
//         },
//         "*"
//       );

//       return setValue(resolvedValue);
//     };

//     return [value, setter];
//   };

//   react.__STATE_PATCHED__ = true;
// })();

// Injected into page
window.addEventListener("message", (event) => {
  if (event.source !== window) return;
  if (!event.data || event.data.source !== "react-state-debugger") return;

  // Forward to extension background
  chrome.runtime.sendMessage(event.data);
});
