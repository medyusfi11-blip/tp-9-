
export const addClub = (club) => ({ type: "ADD_CLUB", payload: { ...club, id: Date.now() } });
export const updateClub = (club) => ({ type: "UPDATE_CLUB", payload: club });
export const deleteClub = (id) => ({ type: "DELETE_CLUB", payload: id });

export const addPlayer = (player) => ({ type: "ADD_PLAYER", payload: { ...player, id: Date.now() } });
export const updatePlayer = (player) => ({ type: "UPDATE_PLAYER", payload: player });
export const deletePlayer = (id) => ({ type: "DELETE_PLAYER", payload: id });

export const addMatch = (m) => ({ type: "ADD_MATCH", payload: { ...m, id: Date.now() } });
export const updateMatch = (m) => ({ type: "UPDATE_MATCH", payload: m });
export const deleteMatch = (id) => ({ type: "DELETE_MATCH", payload: id });
