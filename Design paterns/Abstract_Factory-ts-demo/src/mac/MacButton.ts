import type { Button } from "../interfaces/Button";

export class MacButton implements Button {
  render(): void {
    console.log(" Rendering Mac-style button");
  }
}
