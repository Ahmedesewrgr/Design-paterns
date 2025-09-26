import type { Button } from "../interfaces/Button.js";

export  class WindowsButton implements Button {
  render(): void {
    console.log("🪟 Rendering Windows-style button");
  }
}


