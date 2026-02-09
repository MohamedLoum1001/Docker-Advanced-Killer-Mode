import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    fetch("/api/hello")
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  return (
    <div>
      <h1>Frontend React + Vite</h1>
      <p>API message: {message}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
