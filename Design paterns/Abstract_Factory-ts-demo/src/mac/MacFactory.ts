import type{ GUIFactory } from "../interfaces/GUIFactory.js";
import type{ Button } from "../interfaces/Button.js";
import type{ Window } from "../interfaces/Window.js";
import { MacButton } from "./MacButton";
import { MacWindow } from "./MacWindow";

export class MacFactory implements GUIFactory {
  createButton(): Button {
    return new MacButton();
  }

  createWindow(): Window {
    return new MacWindow();
  }
}
