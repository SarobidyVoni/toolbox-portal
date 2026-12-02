---
id: sms
title: Sms
---



### Sending SMS

```java
import com.pulse.toolbox.notification.core.model.Channel;
import com.pulse.toolbox.notification.core.model.Notification;


Notification notification = Notification.builder()
        .channel(Channel.SMS)
        .recipient("+261340000000")
        .content("Hello from Toolbox Notification.")
        .build();

List<NotificationResult> results = notificationService.send(notification);
```