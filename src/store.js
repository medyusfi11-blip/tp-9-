// src/store.js
import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import rootReducer from "./reducers";
import loggerMiddleware from "./middleware/loggerMiddleware";

const store = createStore(rootReducer, applyMiddleware(thunk, loggerMiddleware));

export default store;
