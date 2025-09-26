class AppConfigManager {
  private static instance: AppConfigManager;
  private config: { [key: string]: any } = {};
  private constructor() {
    console.log("done");
  }
  public static getInstance(): AppConfigManager {
    if (!AppConfigManager.instance) {
      AppConfigManager.instance = new AppConfigManager();
    }
    return AppConfigManager.instance;
  }
  public set(key: string, value: any): void {
    this.config[key] = value;
  }
  public get(key: string): any {
    return this.config[key];
  }
  public getAll(): { [key: string]: any } {
    return { ...this.config };
  }
}
export default AppConfigManager;
