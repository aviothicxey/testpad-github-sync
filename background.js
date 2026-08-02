console.log("✅ Background Ready");

chrome.runtime.onMessage.addListener(async (message) => {

    if (message.type !== "UPLOAD") return;

    try {

        const data = await chrome.storage.local.get([
            "username",
            "repo",
            "token"
        ]);

        console.log("🚀 Upload Started");

        // Safe filename
        const safeName = message.title
            .replace(/[<>:"/\\|?*]+/g, "")
            .replace(/\s+/g, "_");

        const path = `Java/${safeName}.java`;

        // UTF-8 safe Base64
        const content = btoa(
            unescape(
                encodeURIComponent(message.code)
            )
        );

        //--------------------------------------------------
        // Check if file already exists
        //--------------------------------------------------

        let sha = null;

        const checkResponse = await fetch(
            `https://api.github.com/repos/${data.username}/${data.repo}/contents/${path}`,
            {
                headers: {
                    "Authorization": `Bearer ${data.token}`,
                    "Accept": "application/vnd.github+json"
                }
            }
        );

        if (checkResponse.ok) {
            const existingFile = await checkResponse.json();
            sha = existingFile.sha;
            console.log("📄 Existing file found. Updating...");
        } else {
            console.log("📄 New file. Creating...");
        }

        //--------------------------------------------------
        // Upload / Update
        //--------------------------------------------------

        const uploadResponse = await fetch(
            `https://api.github.com/repos/${data.username}/${data.repo}/contents/${path}`,
            {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${data.token}`,
                    "Accept": "application/vnd.github+json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: `Add solution: ${message.title}`,
                    content: content,
                    sha: sha || undefined
                })
            }
        );

        const result = await uploadResponse.json();

        if (uploadResponse.ok) {

            console.log("🎉 SUCCESS!");
            console.log("Uploaded:", path);

        } else {

            console.error("❌ Upload Failed");
            console.error(result);

        }

    }
    catch (err) {

        console.error(err);

    }

});