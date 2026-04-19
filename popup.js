async function loadSettings() {
    const settings = await chrome.storage.local.get([
        'apiEndpoint',
        'apiProvider',
        'apiKey',
        'model',
        'prompt'
    ]);

    if (settings.apiEndpoint) {
        document.getElementById('api_endpoint').value = settings.apiEndpoint;
    }
    if (settings.apiProvider) {
        document.getElementById('api_provider').value = settings.apiProvider;
    }
    if (settings.apiKey) {
        document.getElementById('api_key').value = settings.apiKey;
    }
    if (settings.model) {
        document.getElementById('model').value = settings.model;
    }
    if (settings.prompt) {
        document.getElementById('prompt').value = settings.prompt;
    }
}

function saveSettings() {
    const apiProvider = document.getElementById('api_provider').value;
    const apiEndpoint = document.getElementById('api_endpoint').value.trim();
    const apiKey = document.getElementById('api_key').value.trim();
    const model = document.getElementById('model').value.trim();
    const prompt = document.getElementById('prompt').value.trim();

    console.log(
        'popup - params:\n',
        { apiEndpoint, apiProvider, apiKey, model, prompt });

    chrome.storage.local.set({
        apiProvider: apiProvider,
        apiEndpoint: apiEndpoint,
        apiKey: apiKey,
        model: model,
        prompt: prompt
    }, () => {
        const messageEl = document.getElementById('message');

        messageEl.classList.add('success');
        setTimeout(() => {
            messageEl.classList.remove('success');
        }, 1000);
    });
}

// init
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    document.getElementById('save').addEventListener('click', saveSettings);
});
