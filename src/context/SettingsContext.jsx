import { createContext, useReducer } from "react";

export const SettingsContext = createContext({
  state: {
    search: "",
    category: "all",
    sort: "none",
  },
  dispatch: () => {},
});

const initialState = {
  search: "",
  category: "all",
  sort: "none",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload };

    case "SET_CATEGORY":
      return { ...state, category: action.payload };

    case "SET_SORT":
      return { ...state, sort: action.payload };

    default:
      return state;
  }
}

export function SettingsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <SettingsContext.Provider value={{ state, dispatch }}>
      {children}
    </SettingsContext.Provider>
  );
}