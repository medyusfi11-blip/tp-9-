
const initialState = {
  isAuthenticated: false,
  user: null,
  users: [{ nom: "Admin", prenom: "Demo", username: "admin", email: "admin@fifa.com", password: "admin" }],
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "REGISTER":
      return { ...state, users: [...state.users, action.payload] };
    case "LOGIN":
      return { ...state, isAuthenticated: true, user: action.payload };
    case "LOGOUT":
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
};

export default authReducer;
