
export const register = (user) => ({ type: "REGISTER", payload: user });

export const login = (credentials) => (dispatch, getState) => {
  const users = getState().auth.users;
  const found = users.find(
    (u) => u.username === credentials.username && u.password === credentials.password
  );
  if (found) {
    dispatch({ type: "LOGIN", payload: found });
    return true;
  }
  return false;
};

export const logout = () => ({ type: "LOGOUT" });
