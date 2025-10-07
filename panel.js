// // Step 1: Inject a content script into the inspected page
// const port = chrome.runtime.connect({ name: "react-state-debugger" });

// chrome.devtools.inspectedWindow.eval(
//   `(() => {
//       window.addEventListener("message", (event) => {
//         if (event.data.source === "react-state-debugger") {
//           chrome.runtime.sendMessage(event.data);
//         }
//       });
//   })()`,
//   function (result, isException) {
//     if (isException) console.error(isException);
//   }
// );

// // Step 2: Listen for messages from background
// chrome.runtime.onMessage.addListener((msg) => {
//   if (msg.source === "react-state-debugger") {
//     const list = document.getElementById("state-list");

//     let item = document.getElementById(`state-${msg.name}`);
//     if (!item) {
//       item = document.createElement("li");
//       item.id = `state-${msg.name}`;
//       list.appendChild(item);
//     }

//     item.textContent = `${msg.name}: ${JSON.stringify(msg.value)}`;
//   }
// });

// Listen for messages from background
// chrome.runtime.onMessage.addListener((msg) => {
//   if (!msg || msg.source !== "react-state-debugger") return;

//   const container = document.getElementById("stateContainer");

//   // Create or update state element
//   let elem = document.getElementById(`state-${msg.name}`);
//   if (!elem) {
//     elem = document.createElement("p");
//     elem.id = `state-${msg.name}`;
//     container.appendChild(elem);
//   }

//   elem.textContent = `${msg.name}: ${JSON.stringify(msg.value)}`;
// });

// chrome.runtime.onMessage.addListener((msg) => {
//   if (!msg || msg.source !== "react-state-debugger") return;

//   const container = document.getElementById("stateContainer");

//   // ✅ Clear old states – only keep the latest snapshot
//   container.innerHTML = "";

//   // Create a table-like list
//   const table = document.createElement("div");
//   table.style.display = "grid";
//   table.style.gridTemplateColumns = "1fr 2fr";
//   table.style.gap = "6px";
//   table.style.padding = "10px";
//   table.style.fontFamily = "monospace";
//   table.style.fontSize = "14px";

//   // Title Row
//   const headerName = document.createElement("div");
//   headerName.textContent = "State Variable";
//   headerName.style.fontWeight = "bold";
//   headerName.style.borderBottom = "1px solid #ccc";
//   const headerValue = document.createElement("div");
//   headerValue.textContent = "Value";
//   headerValue.style.fontWeight = "bold";
//   headerValue.style.borderBottom = "1px solid #ccc";

//   table.appendChild(headerName);
//   table.appendChild(headerValue);

//   // Add all states
//   const stateObj = msg.payload || { [msg.name]: msg.value }; // support batch updates
//   for (const [key, value] of Object.entries(stateObj)) {
//     const nameCell = document.createElement("div");
//     nameCell.textContent = key;
//     nameCell.style.color = "#4cafef";
//     nameCell.style.fontWeight = "500";

//     const valueCell = document.createElement("div");
//     valueCell.textContent = JSON.stringify(value, null, 2);
//     valueCell.style.whiteSpace = "pre-wrap";
//     valueCell.style.color = "#222";

//     table.appendChild(nameCell);
//     table.appendChild(valueCell);
//   }

//   container.appendChild(table);
// });

// panel.js

// Create container
const container = document.createElement("div");
container.style.padding = "12px";
container.style.fontFamily = "Arial, sans-serif";
container.style.fontSize = "14px";
container.style.color = "#333";
container.style.backgroundColor = "#f9f9f9";
container.style.height = "100vh";
container.style.overflowY = "auto";
document.body.appendChild(container);

// Title
const title = document.createElement("h2");
title.textContent = "React State Debugger";
title.style.fontSize = "18px";
title.style.marginBottom = "12px";
title.style.color = "#007acc";
container.appendChild(title);

// Table container
const table = document.createElement("table");
table.style.width = "100%";
table.style.borderCollapse = "collapse";
container.appendChild(table);

// Table header
const thead = document.createElement("thead");
thead.innerHTML = `
  <tr>
    <th style="text-align:left; padding:6px; border-bottom:1px solid #ccc;">State Name</th>
    <th style="text-align:left; padding:6px; border-bottom:1px solid #ccc;">Value</th>
  </tr>
`;
table.appendChild(thead);

// Table body
const tbody = document.createElement("tbody");
table.appendChild(tbody);

// Render state
function renderState(state) {
  tbody.innerHTML = ""; // clear previous

  if (!state || Object.keys(state).length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 2;
    cell.style.padding = "6px";
    cell.textContent = "⚠️ No React state detected yet.";
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  Object.entries(state).forEach(([key, value]) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.style.padding = "6px";
    nameCell.style.borderBottom = "1px solid #eee";
    nameCell.style.fontWeight = "bold";
    nameCell.textContent = key;

    const valueCell = document.createElement("td");
    valueCell.style.padding = "6px";
    valueCell.style.borderBottom = "1px solid #eee";
    valueCell.style.color = typeof value === "number" ? "#007acc" : "#d14";
    try {
      valueCell.textContent = JSON.stringify(value);
    } catch (err) {
      valueCell.textContent = String(value);
    }

    row.appendChild(nameCell);
    row.appendChild(valueCell);
    tbody.appendChild(row);
  });
}

// Listen for state updates from content script
chrome.runtime.onMessage.addListener((msg) => {
  if (!msg || msg.source !== "react-state-debugger") return;
  renderState(msg.payload);
});
