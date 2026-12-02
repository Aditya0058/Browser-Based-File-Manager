const output = document.getElementById('output');
let history = [];

function fmt(bytes){
    if(bytes<1024) return bytes + ' B';
    if(bytes<1024 ** 2) return (bytes/1024).tofixed(1) + ' KB';
    if(bytes<1024 ** 3) return bytes/(1024 ** 2).tofixed(1) + ' B';
    return (bytes / 1024 ** 3).tofixed(1) +   ' GB';
}

document.getElementById('pickModern').addEventListener('click', async ()=>{

    if(!window.showDirectoryPicker){
        alert ("Your browser doesn't support the modern API. Use the fallback button")
        return;
    }

    try{
        const dirHandle = await window.showDirectoryPicker();
        output.innerHTML = `<strong>${dirHandle.name}</strong>`;
        history.length = 0;
        await showContent(dirHandle);
    }catch (err){
        console.log(err);
    }
});

async function showContent(dirHandle){
    
    const cdn = document.getElementById("current-directory-name");
    // cdn.innerHTML = `${dirHandle.name}`
    history.push(dirHandle);
    const escapeHtml = s => s.replace(/[&<>"']/g, c => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }[c]));
    cdn.innerHTML = history
      .map((h, i) => `<button class='nav-directory-btn' data-index="${i}" data-handle="${h}">${escapeHtml(h.name)}</button>`)
      .join('/');
    cdn.addEventListener("click", (e)=>{
        const btn = e.target.closest('.nav-directory-btn');
        if(!btn) return;

        const index = Number(btn.dataset.index);
        const handle = history[index];
        if(!handle) return;

        history.length = index;
        
        showContent(handle);

    })
    const entries = [];
    // dirHandle.entries provides and iterator so we can iterate over it
    const it = dirHandle.entries(); 
    // here 'it' is iterable 

    for await (const [name, handle] of it) {
        entries.push({ name, handle });
    }
    entries.sort((a, b) => { 
        if(a.handle.kind !== b.handle.kind){
            return a.handle.kind === 'directory' ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
    })
    
    output.innerHTML = "<ul>" + entries.map(({name, handle}) => `
        <li class="${handle.kind}">
            <button class="entry-btn" data-kind="${handle.kind}">
                ${handle.kind === "directory" ? 'FOLDER ' : 'FILE '} ${name}
            </button>
        </li>
    `).join('') + `</ul>`; 

    const buttons = output.querySelectorAll(".entry-btn");
    buttons.forEach((btn, i) => {
        btn.addEventListener("click", ()=>{
            const { handle } = entries[i];
            if(handle.kind === 'directory'){
                showContent(handle);
            }
        });
    });
}

const goback = document.getElementById("goBack-btn");
goback.addEventListener("click", ()=>{
    let temp = history.at(-2);
    history.pop();
    history.pop();
    showContent(temp);
})