document.getElementById("save").addEventListener("click", () => {
    const tab_token = document.getElementById("tab_token").value;

    console.log("The tab token is ", tab_token);

    chrome.storage.local.set({ tabToken: tab_token }, () => {
        console.log("Finished.")
    });
});