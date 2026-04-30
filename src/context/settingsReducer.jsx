export const initialState = {
  search: "",
  category: "all",
  sort: "none",
};

export function settingsReducer(state, action) {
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