const ALIQUOT_HOST = "aliquot.txgmesh.net";
const TOOL_URL = "http://localhost:8080/api/set-token";

function sendToken() {
  chrome.cookies.get(
    { url: "https://aliquot.txgmesh.net", name: "CF_Authorization" },
    (cookie) => {
      if (!cookie) return;
      fetch(TOOL_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: cookie.value })
      }).catch(() => {}); // silent — tool may not be running
    }
  );
}

// Send token on extension startup (covers already-open Aliquot tabs)
sendToken();

// Send token whenever a tab finishes loading on Aliquot
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (
    changeInfo.status === "complete" &&
    tab.url &&
    tab.url.includes(ALIQUOT_HOST)
  ) {
    sendToken();
  }
});

// Send token immediately when CF_Authorization cookie is set (e.g. fresh Okta login)
chrome.cookies.onChanged.addListener((changeInfo) => {
  if (
    !changeInfo.removed &&
    changeInfo.cookie.domain.includes(ALIQUOT_HOST) &&
    changeInfo.cookie.name === "CF_Authorization"
  ) {
    sendToken();
  }
});
