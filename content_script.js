window.onmouseup = async function (e) {
    // Do not handle as not the left button of the mouse
    if (e.button != 0) {
        return;
    }

    let text = window.getSelection().toString().trim();

    // Do not handle as no text selected
    if (!text) {
        return;
    }

    // Do not handle as no ctrl pressed
    if (!e.ctrlKey) {
        return;
    }

    let container;
    const { x, y } = calcXY(e);
    console.log("content_script - x:", x, "y:", y);

    if (x > 0 && y > 0) {
        // show the translation
        container = show(x, y, text);
    } else {
        alert("No enough space, F12 to check the WEB console");
        return;
    }

    let data = await getData(text);
    container.querySelector("main div.dest div.content").textContent = data;
}

function calcXY(e) {
    let x = e.pageX;
    let y = e.pageY;
    const mouseToPDX = window.innerWidth - e.pageX;
    const mouseToPDY = window.innerHeight - e.pageY;

    // Print location details to the WEB console
    console.log("content_script - current location x:", e.pageX);
    console.log("content_script - current location y:", e.pageY);
    console.log("content_script - window x:", window.innerWidth);
    console.log("content_script - window y:", window.innerHeight);
    console.log("content_script - The distance between mouse and viewport x:", mouseToPDX);
    console.log("content_script - The distance between mouse and viewport y:", mouseToPDY);
    console.log("content_script - Enough x?", window.innerWidth - e.pageX > 500);
    console.log("content_script - Enough y?", window.innerHeight - e.pageY > 500);

    if (!(mouseToPDX > 500)) {
        x = e.pageX - 500 - 1;
    }
    if (!(mouseToPDY > 500)) {
        y = e.pageY - 500 - 1;
    }

    return { x, y };
}

async function getData(text) {
    console.log("content_script - content_script - start sending...");

    const prompt = (await chrome.storage.local.get('prompt'))?.prompt?.replace('{text}', text);
    if (!prompt) {
        return "get prompt failed";
    }
    console.log("content_script - the prompt is: ", prompt);

    const res = await chrome.runtime.sendMessage({
        action: 'fetchData',
        prompt: prompt
    });

    if (res && res.data) {
        console.log("content_script - get data:\n", res.data);

        // 尝试解析响应
        try {
            // OpenAI 格式响应
            if (res.data.choices && res.data.choices[0] && res.data.choices[0].message) {
                return res.data.choices[0].message.content;
            }
        } catch (e) {
            console.error('content_script - Parse error: ', e);
        }
    }

    return 'getData failed';
}

function show(x, y, text) {
    let container = document.createElement('div');
    container.innerHTML = `
    <header>
        mini-agent
        <span class="close">X</span>
    </header>
    <main>
      <div class="source">
        <div class="title">原文</div>
        <div class="content">${text}</div>
      </div>
      <div class="dest">
        <div class="title">回答</div>
        <div class="content">waiting...</div>
      </div>
    </main>
    `;
    container.classList.add('data-panel');
    container.classList.add('show');
    container.style.left = x + 'px';
    container.style.top = y + 'px';
    document.body.appendChild(container);

    let close = container.querySelector('.close');
    close.onclick = () => {
        container.classList.remove('show');
    };

    return container
}
