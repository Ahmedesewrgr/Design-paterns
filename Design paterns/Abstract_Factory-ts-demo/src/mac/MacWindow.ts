import type { Window } from "../interfaces/Window.js";

export class MacWindow implements Window {
  open(): void {
    console.log(" Opening Mac-style window");
  }
}
