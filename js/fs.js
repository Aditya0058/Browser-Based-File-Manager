export async function readDirectory(dirHandle){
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
    return entries;
}