
import { seedClubs } from "../data/seed";

const initialState = { clubs: seedClubs };

const clubReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_CLUB":
      return { ...state, clubs: [...state.clubs, action.payload] };
    case "UPDATE_CLUB":
      return { ...state, clubs: state.clubs.map(c => c.id === action.payload.id ? action.payload : c) };
    case "DELETE_CLUB":
      return { ...state, clubs: state.clubs.filter(c => c.id !== action.payload) };
    default:
      return state;
  }
};

export default clubReducer;
