const output = document.getElementById('output');

function fmt(bytes){
    if(bytes<1024) return bytes + ' B';
    if(bytes<1024 ** 2) return (bytes/1024).tofixed(1) + ' KB';
    if(bytes<1024 ** 3) return bytes/(1024 ** 2).tofixed(1) + ' B';
    return (bytes / 1024 ** 3).toFixed(1) +   ' GB';
}

document.getElementById('pickModern').addEventListener('click', async ()=>{

    if(!window.showDirectoryPicker){
        alert ("Your browser doesn't support the modern API. Use the fallback button")
        return;
    }

    try{
        const dirHandle = await window.showDirectoryPicker();
        output.innerHTML = `<strong>${dirHandle.name}</strong>`;
        await walk(dirHandle,  0);
    }catch (err){
        console.log(err);
    }
});

async function walk(dirHandle, depth){
    const indent = '    '.repeat(depth);
    const entries = [];
    // dirHandle.entries provides and iterator so we can iterate over it
    const it = dirHandle.entries(); 
    // here 'it' is iterable 

    for await (const [name, handle] of it) {
        entries.push({ name, handle });
    }
    console.log(entries);

    const arr = [3, 1, 2];
    const result = arr.sort;
    console.log(arr);
    
    
    
    
}