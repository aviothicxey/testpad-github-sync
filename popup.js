document.addEventListener("DOMContentLoaded", () => {

    chrome.storage.local.get(
        ["username","repo","token"],
        (data)=>{

            username.value=data.username || "";
            repo.value=data.repo || "";
            token.value=data.token || "";

        }
    );

});

save.onclick=()=>{

    chrome.storage.local.set({

        username:username.value,
        repo:repo.value,
        token:token.value

    });

    alert("Saved!");

};