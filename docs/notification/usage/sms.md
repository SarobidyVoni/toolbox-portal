---
id: sms
title: Sms
---



### Envoi d'un SMS

```java

import com.pulse.toolbox.notification.core.model.Channel;
import com.pulse.toolbox.notification.core.model.Notification;


Notification notification = Notification.builder()
        .channel(Channel.SMS)
        .recipient("+261340000000")
        .content("Bonjour depuis Toolbox Notification.")
        .build();

List<NotificationResult> results = notificationService.send(notification);
```