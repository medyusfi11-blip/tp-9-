
import { combineReducers } from "redux";
import authReducer from "./authReducer";
import leagueReducer from "./leagueReducer";
import clubReducer from "./clubReducer";
import playerReducer from "./playerReducer";
import matchReducer from "./matchReducer";

export default combineReducers({
  auth: authReducer,
  leagues: leagueReducer,
  clubs: clubReducer,
  players: playerReducer,
  matches: matchReducer,
});
