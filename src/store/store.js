import { createStore, applyMiddleware, compose } from "redux";
import thunk from "redux-thunk";
import { persistStore, persistReducer, createMigrate } from "redux-persist";
import storage from "redux-persist/lib/storage";
import reducers from "./reducers";
import questionBank from "../data/content.json";

// Add the new defaults once without clearing saved notes or custom sections.
const addSections = (titles) => (state) => {
  const saved = state && state.data;
  if (!Array.isArray(saved) || !saved.length) {
    return state;
  }
  const missing = questionBank.data.content.filter(
    (item) => titles.includes(item.section) && !saved.some((section) => section.section === item.section)
  );
  return missing.length ? { ...state, data: [...saved, ...missing] } : state;
};
const migrations = {
  1: addSections(["Playwright & Test Automation"]),
  2: addSections(["Playwright Fundamentals", "QA Fundamentals"])
};

// persist config
const persistConfig = {
  key: "app",
  version: 2,
  migrate: createMigrate(migrations),
  storage
};

// redux devtool integration
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const configureStore = () => {
  return createStore(
    persistReducer(persistConfig, reducers),
    composeEnhancers(applyMiddleware(thunk))
  );
};

// store is exported and is accessible for ad-hoc require
export const store = configureStore();

// persistor is exported and is accessible for persist gate functions
export const persistor = persistStore(store);
