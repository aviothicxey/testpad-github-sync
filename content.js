// Inject script into page
const script = document.createElement("script");
script.src = chrome.runtime.getURL("inject.js");

(document.head || document.documentElement).appendChild(script);

script.onload = () => script.remove();

// Receive code from inject.js
window.addEventListener("message", (event) => {

    if (event.source !== window) return;

    if (event.data.type !== "CODE_FOUND") return;

    const code = event.data.code;

    // Get Question Title
    let title = "Untitled";

    const titleElement = document.querySelector("#question-title");

    if (titleElement) {
        title = titleElement.innerText.trim();
    }

    console.log("📄 Question Title:", title);

    // Check Result
    const resultElement = document.querySelector("#totalTestCaseResultContainer p");

    if (!resultElement) {
        console.log("❌ Result not found");
        return;
    }

    const result = resultElement.innerText.trim();

    console.log("📋 Result:", result);

    if (!result.toLowerCase().includes("passed")) {
        console.log("❌ Tests not passed");
        return;
    }

    chrome.runtime.sendMessage({
        type: "UPLOAD",
        title: title,
        code: code
    });

    console.log("🚀 Sent to Background");

});