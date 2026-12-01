export const addMatch = (m) => ({ type: "ADD_MATCH", payload: { ...m, id: Date.now() } });
export const updateMatch = (m) => ({ type: "UPDATE_MATCH", payload: m });
export const deleteMatch = (id) => ({ type: "DELETE_MATCH", payload: id });
