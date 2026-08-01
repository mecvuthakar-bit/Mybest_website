import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Girlfriend Day website crashed:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="error-screen">
          <div className="error-card">
            <span>💔</span>
            <h1>Website load nahi hui</h1>
            <p>{this.state.error.message || "Unknown frontend error"}</p>
            <button type="button" onClick={() => window.location.reload()}>Reload website</button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Missing <div id="root"></div> in index.html');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
