---
id: email
title: Mail 
---

### Sending an Email
```java

import com.pulse.toolbox.notification.core.model.Channel;
import com.pulse.toolbox.notification.core.model.Notification;


Notification notification = Notification.builder()
        .channel(Channel.EMAIL)
        .recipient("customer@example.com")
        .subject("Welcome")
        .content("Good morning and welcome to our platform.")
        .build();

List<NotificationResult> results = notificationService.send(notification);
```

This scenario was validated using a Gmail SMTP server.

