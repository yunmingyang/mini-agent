
async function getURL() {
    const api_prefix = "http://$IP:40000/c/";

    const res = await chrome.runtime.sendMessage({
        action: 'getTabToken'
    });
    console.log("get tabToken:", res.tab_token);

    const URL = api_prefix + res.tab_token;
    console.log("URL:", URL);

    const iframe = document.createElement("iframe");
    iframe.id = "popup-frame";
    iframe.src = URL;
    iframe.style = "border: none; width: 500px; height: 570px;";

    const div = document.getElementById("main")
    div.textContent = ""
    div.appendChild(iframe)

    console.log("finishing")
}

getURL()