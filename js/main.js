import { element } from "./dom.js";
import { state, currentDir } from "./state.js";

element.pickmodern.addEventListener('click', async ()=>{

    if(!window.showDirectoryPicker){
        alert ("Your browser doesn't support the modern API. Use the fallback button")
        return;
    }

    try{
        const dirHandle = await window.showDirectoryPicker();
        element.output.innerHTML = `<strong>${dirHandle.name}</strong>`;
        state.history.length = 0;
        await showContent(dirHandle);
    }catch (err){
        console.log(err);
    }
});

async function showContent(dirHandle){
    
    // cdn.innerHTML = `${dirHandle.name}`
    state.history.push(dirHandle);
    const escapeHtml = s => s.replace(/[&<>"']/g, c => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }[c]));
    element.cdn.innerHTML = state.history
      .map((h, i) => `<button class='nav-directory-btn' data-index="${i}" data-handle="${h}">${escapeHtml(h.name)}</button>`)
      .join('/');
    element.cdn.addEventListener("click", (e)=>{
        const btn = e.target.closest('.nav-directory-btn');
        if(!btn) return;

        const index = Number(btn.dataset.index);
        const handle = state.history[index];
        if(!handle) return;
 
        state.history.length = index;
        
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
    
    element.output.innerHTML = "<ul>" + entries.map(({name, handle}) => `
        <li class="${handle.kind}">
            <button class="entry-btn" data-kind="${handle.kind}">
                ${handle.kind === "directory" ? 'FOLDER ' : 'FILE '} ${name}
            </button>
        </li>
    `).join('') + `</ul>`; 

    const buttons = element.output.querySelectorAll(".entry-btn");
    buttons.forEach((btn, i) => {
        btn.addEventListener("dblclick", ()=>{
            const { handle } = entries[i];
            if(handle.kind === 'directory'){
                showContent(handle);
            }
        });
    });
}

element.goback.addEventListener("click", ()=>{
    let temp = state.history.at(-2);
    state.history.pop();
    state.history.pop();
    showContent(temp);
})