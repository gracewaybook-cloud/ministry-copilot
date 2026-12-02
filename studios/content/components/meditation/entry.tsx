import { createRoot } from "react-dom/client";
import MeditationCardMaker from "./page";
import "./globals.css";

createRoot(document.getElementById("meditation-root")!).render(<MeditationCardMaker />);
