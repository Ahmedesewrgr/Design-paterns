import { Notification } from "./Notification";
import { EmailNotification } from "./notification/EmailNotification";
import { PushNotification } from "./notification/PushNotification";
import { SMSNotification } from "./notification/SMSNotification";

export class NotificationFactory {
  static create(type: string): Notification {
    switch (type.toLowerCase()) {
      case "email":
        return new EmailNotification();

      case "sms":
        return new SMSNotification();
      case "push":
        return new PushNotification();
      default:
        throw new Error(`somthing ronge:${type}`);
    }
  }
}
