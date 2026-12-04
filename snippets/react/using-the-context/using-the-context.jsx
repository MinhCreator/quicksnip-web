import { useAuth, useAuthDispatch } from "./AuthProvider";

export default function LoginButton() {
  const { user } = useAuth();
  const dispatch = useAuthDispatch();

  if (user) {
    return (
      <div>
        Welcome, {user.name}
        <button onClick={() => dispatch({ type: "logout" })}>Logout</button>
      </div>
    );
  }

  const login = () => {
    dispatch({ type: "login", payload: { name: "Alice" } });
  };

  return <button onClick={login}>Login</button>;
}
