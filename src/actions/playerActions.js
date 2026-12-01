export const addPlayer = (player) => ({ type: "ADD_PLAYER", payload: { ...player, id: Date.now() } });
export const updatePlayer = (player) => ({ type: "UPDATE_PLAYER", payload: player });
export const deletePlayer = (id) => ({ type: "DELETE_PLAYER", payload: id });
