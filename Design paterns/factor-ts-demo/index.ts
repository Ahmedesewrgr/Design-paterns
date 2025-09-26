
import { NotificationFactory } from "./src/NotificationFactory";

const email = NotificationFactory.create("email");
email.send("new email");

const sms = NotificationFactory.create("sms");
sms.send("code 123");

const push = NotificationFactory.create("push");
push.send("new push");
