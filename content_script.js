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
    console.log("x:", x, "y:", y);

    if (x > 0 && y > 0) {
        // show the translation
        container = show(x, y, text);
    } else {
        console.log("No enough space, check the WEB console")
    }

    // Translate
    let translateText = await translate(text);
    container.querySelector("main div.dest div.content").textContent = translateText;
}

function calcXY(e) {
    // Print location details in the WEB console
    console.log("current location x:", e.pageX);
    console.log("current location y:", e.pageY);
    console.log("window x:", window.innerWidth);
    console.log("window y:", window.innerHeight);
    console.log("The distance between mouse and viewport x:", window.innerWidth - e.pageX);
    console.log("The distance between mouse and viewport y:", window.innerHeight - e.pageY);
    console.log("Enough x?", window.innerWidth - e.pageX > 500);
    console.log("Enough y?", window.innerHeight - e.pageY > 500);

    const mouseToVPDX = window.innerWidth - e.pageX;
    const mouseToVPDY = window.innerHeight - e.pageY;
    let x = e.pageX;
    let y = e.pageY;

    if (!(mouseToVPDX > 500)) {
        x = e.pageX - 500 - 1;
    }
    if (!(mouseToVPDY > 500)) {
        y = e.pageY - 500 - 1;
    }

    return { x, y };
}

async function translate(text) {
    console.log("start sending...");

    const prompt = `请将"${text}"翻译成中文, 并输出为一个json, 其格式应该为{"origin": "${text}", trans: 翻译后内容}.`;
    console.log("the prompt is: ", prompt);

    const res = await chrome.runtime.sendMessage({
        action: 'fetchData',
        prompt: prompt
    });

    if (res) {
        console.log("get data: ", res["data"]["response"]);

        return JSON.parse(res["data"]["response"]).trans;
    }

    return false
}

function show(x, y, text) {
    let container = document.createElement('div');
    container.innerHTML = `
    <header>翻译<span class="close">X</span></header>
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
    container.classList.add('translate-panel');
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

