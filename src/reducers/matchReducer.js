// src/reducers/matchReducer.js
import { seedMatches } from "../data/seed";

const initialState = { matches: seedMatches };

const matchReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_MATCH":
      return { ...state, matches: [...state.matches, action.payload] };
    case "UPDATE_MATCH":
      return { ...state, matches: state.matches.map(m => m.id === action.payload.id ? action.payload : m) };
    case "DELETE_MATCH":
      return { ...state, matches: state.matches.filter(m => m.id !== action.payload) };
    default:
      return state;
  }
};

export default matchReducer;
