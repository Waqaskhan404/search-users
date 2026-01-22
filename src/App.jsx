import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // Fetch users
  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("API Error");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching data");
        setLoading(false);
      });
  }, []);

  // Debounce search (500ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Filter users
  const filteredUsers = users
    .filter((user) =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "asc") return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });

  // Highlight matched text
  const highlightText = (text) => {
    if (!debouncedSearch) return text;

    const parts = text.split(new RegExp(`(${debouncedSearch})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === debouncedSearch.toLowerCase() ? (
        <strong key={i}>{part}</strong>
      ) : (
        part
      )
    );
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>User Search</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />

      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setSortOrder("asc")}>Sort A–Z</button>
        <button onClick={() => setSortOrder("desc")} style={{ marginLeft: "5px" }}>
          Sort Z–A
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {filteredUsers.map((user) => (
        <div key={user.id} style={{ borderBottom: "1px solid #ccc", padding: "5px" }}>
          <p>{highlightText(user.name)}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
