import { element } from "./dom.js";
import { state, currentDir } from "./state.js";
// import { selectDirectory } from "./fs.js";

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
    
    element.output.innerHTML = "<ul class='list-of-content'>" + entries.map(({name, handle}) => `
        <li class="${handle.kind}">
            <button class="entry-btn" data-kind="${handle.kind}">
                ${handle.kind === "directory" ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 6H19C20.10457 6 21 6.89543 21 8V18C21 19.10457 20.10457 20 19 20H5C3.89543 20 3 19.10457 3 18V6C3 4.89543 3.89543 4 5 4H10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 3H7C5.89543 3 5 3.89543 5 5V19C5 20.10457 5.89543 21 7 21H17C18.10457 21 19 20.10457 19 19V9M13 3L19 9M13 3V7C13 8.10457 13.89543 9 15 9H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'} ${name}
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