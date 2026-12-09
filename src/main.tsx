import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { listenForContactClicks } from "./lib/tracking";

listenForContactClicks();

createRoot(document.getElementById("root")!).render(<App />);
