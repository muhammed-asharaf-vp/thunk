
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "./userREducer";


function App() {
  const { loading, data, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Redux Thunk API Example</h1>

      <button onClick={() => dispatch(fetchUsers)}>Fetch Users</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {data.map((user) => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
