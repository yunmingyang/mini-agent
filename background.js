chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'fetchData') {
        fetch(
            "http://$IP/api/generate",
            {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "model": "qwen2.5:3b-instruct-q8_0",
                    "prompt": request.prompt,
                    "format": "json",
                    "stream": false,
                })
            }
        ).then(res => {
            console.log("fetch finished, get response...", res);
            return res.json();
        }).then(data => {
            console.log("convert to json...", data);
            sendResponse({ data });
        });
    } else if (request.action === 'getTabToken') {
        chrome.storage.local.get("tabToken", (res) => {
            const tab_token = res.tabToken;

            console.log("tabToken: ", tab_token);
            sendResponse({ tab_token });
        });
    };

    // always finished
    return true;
});



