// src/reducers/leagueReducer.js
import { seedLeagues } from "../data/seedLeagues";

const initialState = { leagues: seedLeagues, loading: false };

const leagueReducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_LEAGUES":
      return { ...state, leagues: action.payload, loading: false };
    case "ADD_LEAGUE":
      return { ...state, leagues: [...state.leagues, action.payload] };
    case "UPDATE_LEAGUE":
      return { ...state, leagues: state.leagues.map(l => l.id === action.payload.id ? action.payload : l) };
    case "DELETE_LEAGUE":
      return { ...state, leagues: state.leagues.filter(l => l.id !== action.payload) };
    case "LEAGUES_LOADING":
      return { ...state, loading: true };
    default:
      return state;
  }
};

export default leagueReducer;
