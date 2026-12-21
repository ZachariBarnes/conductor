import { createStore, applyMiddleware, compose } from "redux";
import thunk from "redux-thunk";
import { persistStore, persistReducer, createMigrate } from "redux-persist";
import storage from "redux-persist/lib/storage";
import reducers from "./reducers";
import questionBank from "../data/content.json";

// Add the new defaults once without clearing saved notes or custom sections.
const playwrightTitle = "Playwright & Test Automation";
const migrations = {
  1: (state) => {
    const saved = state && state.data;
    if (!Array.isArray(saved) || !saved.length || saved.some((section) => section.section === playwrightTitle)) {
      return state;
    }
    const section = questionBank.data.content.find((item) => item.section === playwrightTitle);
    return section ? { ...state, data: [...saved, section] } : state;
  }
};

// persist config
const persistConfig = {
  key: "app",
  version: 1,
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
