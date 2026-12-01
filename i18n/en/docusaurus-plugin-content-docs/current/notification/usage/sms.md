---
id: sms
title: Sms
---



### Sending SMS

```java
Notification notification = Notification.builder()
        .channel(Channel.SMS)
        .recipient("+261340000000")
        .content("Hello from Toolbox Notification.")
        .build();

List<NotificationResult> results = notificationService.send(notification);
```