import AppConfigManager from "./src/AppConfigManager";
const config1=AppConfigManager.getInstance();
config1.set("theme","dark");
config1.set("languge","arabic");

const config2=AppConfigManager.getInstance();
console.log(config2.get("theme"));
console.log(config1=== config2);




