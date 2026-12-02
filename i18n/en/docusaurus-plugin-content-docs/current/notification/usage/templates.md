---
id: templates
title: Variables and Templates
---

### Using Variables

The subject and content support variables in the `${name}` format. Their values are provided through `metadata`:

```java
import com.pulse.toolbox.notification.core.model.Channel;
import com.pulse.toolbox.notification.core.model.Notification;


Notification notification = Notification.builder()
        .channel(Channel.EMAIL)
        .recipient("client@example.com")
        .subject("Welcome ${name}")
        .content("""
                Hello ${name},

                Your customer number is ${number}.
                """)
        .metadata("name", "Rakoto")
        .metadata("number", "CLI-2026-001")
        .build();

notificationService.send(notification);
```

The recipient receives:

```text
Subject: Welcome Rakoto

Hello Rakoto,

Your customer number is CLI-2026-001.
```

Variables work in the same way for SMS messages.

:::warning
Every variable used must have a value in `metadata`. Otherwise, a `TemplateException` is thrown **before** sending: no message is sent until the variable is provided.
:::