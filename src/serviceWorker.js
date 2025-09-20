function injectContentScript(tabId) {
    chrome.scripting.registerContentScripts([
        {
            id: "inject-script",
            matches: ["<all_urls>"],
            js: ["./src/content.js"],
            runAt: "document_idle"
        }
    ]);
}

// Allows users to open the side panel by clicking on the action toolbar icon
function setSidePanelAction(){
    chrome.sidePanel
        .setPanelBehavior({ openPanelOnActionClick: true })
        .catch((error) => console.error(error));
}

chrome.runtime.onInstalled.addListener(injectContentScript);

setSidePanelAction()