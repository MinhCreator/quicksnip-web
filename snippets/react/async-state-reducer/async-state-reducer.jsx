import { useReducer } from "react";

const initialState = {
  data: null,
  loading: false,
  error: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "fetch":
      return { ...state, loading: true, error: null };
    case "success":
      return { loading: false, data: action.payload, error: null };
    case "error":
      return { loading: false, data: null, error: action.payload };
    default:
      return state;
  }
};

export default function UserProfile({ userId }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const loadUser = async () => {
    dispatch({ type: "fetch" });
    try {
      const res = await fetch(`/api/users/${userId}`);
      if (!res.ok) throw new Error("Not found");
      const data = await res.json();
      dispatch({ type: "success", payload: data });
    } catch (err) {
      dispatch({ type: "error", payload: err.message });
    }
  };

  // ...
}
