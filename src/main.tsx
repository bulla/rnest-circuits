import { render } from "@solidjs/web";
import { App } from "./App";
import { createTheme } from "./ui/theme";

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root");

const appearance = createTheme();
render(() => <App appearance={appearance} />, root);
