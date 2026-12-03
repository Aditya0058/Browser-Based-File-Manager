export const state = {
    history: [],
    entries: [],

}

export const currentDir = () => state.history.at(-1) ?? null;