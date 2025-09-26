import type {GUIFactory} from "../interfaces/GUIFactory.js"
import type {Button} from "../interfaces/Button.js"
import type {Window} from "../interfaces/Window.js"
import {WindowsButton} from "./WindowsButton"
import  {WindowsWindow} from "./WindowsWindow"


export class WindowsFactory implements GUIFactory {
  createButton(): Button {
    return new WindowsButton();
  }

  createWindow(): Window {
    return new WindowsWindow();
  }
}

