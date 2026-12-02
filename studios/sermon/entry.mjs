import { createElement } from "react";
import { createRoot } from "react-dom/client";
import SermonStudio from "./application.mjs";

createRoot(document.getElementById("sermon-root")).render(createElement(SermonStudio));
