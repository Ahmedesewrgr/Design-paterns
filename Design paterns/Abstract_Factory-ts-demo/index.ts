import type { GUIFactory } from "./src/interfaces/GUIFactory";
import  { WindowsFactory } from "./src/windows/WindowsFactory";
import { MacFactory } from "./src/mac/MacFactory";

function runApp(factory: GUIFactory) {
  const button = factory.createButton();
  const window = factory.createWindow();

  button.render();
  window.open();
}

const os = "mac";
const factory: GUIFactory =
  os === "mac" ? new MacFactory() : new WindowsFactory();

runApp(factory);
