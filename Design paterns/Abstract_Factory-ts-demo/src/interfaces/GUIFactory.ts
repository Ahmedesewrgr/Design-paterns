import type { Button } from "./Button.js";
import type { Window } from "./Window.js";

export interface GUIFactory {


    createButton(): Button;
    createWindow(): Window;
}

