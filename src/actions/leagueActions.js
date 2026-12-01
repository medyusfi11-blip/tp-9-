import { seedLeagues } from "../data/seedLeagues";

export const fetchLeagues = () => async (dispatch) => {
  dispatch({ type: "LEAGUES_LOADING" });
  try {
    const res = await fetch("https://worldcup26.ir/get/soccer/leagues");
    const data = await res.json();
    const leagues = (data.leagues || []).slice(0, 12).map((l) => ({
      id: l.id,
      name: l.name,
      country: l.country,
      season: l.season?.display_name || "",
      year: l.season?.year || 2026,
      statistics: { matchs: l.coverage?.matches || 0, clubs: l.coverage?.clubs || 0 },
      status: l.active ? "active" : "suspendu",
    }));
    dispatch({ type: "SET_LEAGUES", payload: leagues.length ? leagues : seedLeagues });
  } catch (e) {
    dispatch({ type: "SET_LEAGUES", payload: seedLeagues });
  }
};

export const addLeague = (league) => ({ type: "ADD_LEAGUE", payload: { ...league, id: Date.now() } });
export const updateLeague = (league) => ({ type: "UPDATE_LEAGUE", payload: league });
export const deleteLeague = (id) => ({ type: "DELETE_LEAGUE", payload: id });
