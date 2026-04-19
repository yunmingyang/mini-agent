chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'fetchData') {
        chrome.storage.local.get(['apiEndpoint', 'apiProvider', 'apiKey', 'model', 'prompt'], (settings) => {
            const endpoint = settings.apiEndpoint || '';
            const provider = settings.apiProvider || 'openai';
            const apiKey = settings.apiKey || '';
            const model = settings.model || '';

            let headers, body;

            if (provider === 'openai') {
                headers = {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                };
                body = JSON.stringify({
                    model: model,
                    messages: [
                        {
                            role: 'system',
                            content: "请使用纯文本方式输出, 不要添加样式图标等内容."
                        },
                        {
                            role: 'user',
                            content: request.prompt
                        }
                    ]
                });
            } else {
                console.log("not supported provider")

                return false;
            }

            console.log(
                "current params:",
                { endpoint, provider, apiKey, model, headers, body });

            fetch(
                endpoint,
                {
                    method: 'POST',
                    headers: headers,
                    body: body
                }).then(res => {
                    console.log('background - fetch finished, get response:\n', res);

                    return res.json();
                }).then(data => {
                    console.log('background - data json:\n', data);

                    sendResponse({ data });
                }).catch(error => {
                    console.error('Fetch error:', error);

                    sendResponse({ error: error.message });
                });
        });

        return true;
    }
});
