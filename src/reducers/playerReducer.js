// src/reducers/playerReducer.js
import { seedPlayers } from "../data/seed";

const initialState = { players: seedPlayers };

const playerReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_PLAYER":
      return { ...state, players: [...state.players, action.payload] };
    case "UPDATE_PLAYER":
      return { ...state, players: state.players.map(p => p.id === action.payload.id ? action.payload : p) };
    case "DELETE_PLAYER":
      return { ...state, players: state.players.filter(p => p.id !== action.payload) };
    default:
      return state;
  }
};

export default playerReducer;
