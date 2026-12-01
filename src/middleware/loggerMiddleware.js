
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("[ACTION]", action.type, action.payload ?? "");
  const result = next(action);
  console.log("[STATE]", store.getState());
  return result;
};

export default loggerMiddleware;
