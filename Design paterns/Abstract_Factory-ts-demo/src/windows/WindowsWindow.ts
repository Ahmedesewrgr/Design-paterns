import type { Window } from "../interfaces/Window.js";

export class WindowsWindow implements Window {
  open(): void {
    console.log("🪟 Opening Windows-style window");
  }
}
