console.log("🚀 Inject script loaded");

function sendCode() {

    try {

        const editors = document.querySelectorAll(".CodeMirror");

        if (editors.length === 0) {
            console.log("❌ No CodeMirror editors found");
            return;
        }

        let finalCode = "";

        editors.forEach((cm) => {

            if (!cm.CodeMirror) return;

            const code = cm.CodeMirror.getValue().trim();

            if (code.length === 0) return;

            finalCode += code + "\n\n";

        });

        window.postMessage({
            type: "CODE_FOUND",
            code: finalCode
        }, "*");

        console.log(`✅ Merged ${editors.length} editor(s)`);

    } catch (e) {

        console.error(e);

    }

}

const observer = new MutationObserver(() => {

    const result = document.querySelector("#totalTestCaseResultContainer p");

    if (!result) return;

    console.log("📢 Result Changed:", result.innerText);

    sendCode();

});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

setTimeout(sendCode, 2000);