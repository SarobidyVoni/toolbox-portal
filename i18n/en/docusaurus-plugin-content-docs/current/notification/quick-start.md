---
id: quick-start
title: Prise en main rapide
---

# 🚀 Getting Started

This guide walks you through the process from installation to your first notification in just a few minutes.

By the end of this guide, you will have:

✅ integrated Toolbox Notification into a Spring Boot application;

✅ configured an Email provider;

✅ sent your first message;

✅ retrieved the delivery result.

---

## Prerequisites

Before you begin, make sure you have:

- Java 17 or later;
- Spring Boot;
- Maven;
- an SMTP server (Gmail, Microsoft 365, or a corporate SMTP server).

---

## Retrieve and Build Toolbox Notification

Start by cloning the project source code:

```bash
git clone https://repository.pulse.mg/gitlab/toolbox-notification.git
```

Move to the project root directory and run:

```bash
mvn clean install
```

---

## Add Dependencies

Add the Starter and Email modules:

```xml
<dependency>
    <groupId>com.pulse.toolbox.notification</groupId>
    <artifactId>TOOLBOX-NOTIFICATION-STARTER</artifactId>
    <version>1.0.0-SNAPSHOT</version>
</dependency>

<dependency>
    <groupId>com.pulse.toolbox.notification</groupId>
    <artifactId>TOOLBOX-NOTIFICATION-EMAIL</artifactId>
    <version>1.0.0-SNAPSHOT</version>
</dependency>
```

---

## Configure the Email Provider

In `application.yml`:

```yaml
spring:
  mail:
    host: smtp.gmail.com
    port: 587
    username: ${SMTP_USER}
    password: ${SMTP_PASSWORD}
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true

toolbox:
  notification:
    email:
      provider: smtp
      from: ${SMTP_USER}
```

:::tip Tip

For Gmail, use an **Application Password** instead of your account password.

:::

---

## Create a Notification

```java

import com.pulse.toolbox.notification.core.model.Channel;
import com.pulse.toolbox.notification.core.model.Notification;
import com.pulse.toolbox.notification.core.service.NotificationService;
import org.springframework.stereotype.Service;


Notification notification =
        Notification.builder()
                .channel(Channel.EMAIL)
                .recipient("client@example.com")
                .subject("Welcome")
                .content("Hello and welcome to our platform.")
                .build();
```

---

## Send the Notification

Inject `NotificationService`:

```java
@Service
public class WelcomeService {

    private final NotificationService notificationService;

    public WelcomeService(NotificationService notificationService) {
        this.notificationService = notificationService;
    }
}
```

Then send the notification:

```java
List<NotificationResult> results =
        notificationService.send(notification);
```

---

## Verify the Result

```java
for (NotificationResult result : results) {

    switch (result.status()) {

        case SUCCESS ->
                System.out.println("Notification accepted");

        case FAILURE ->
                System.out.println("Error: "
                        + result.errorCode());

        case UNKNOWN ->
                System.out.println("Uncertain result");
    }
}
```

:::info

A `SUCCESS` status indicates that the provider has accepted the delivery request.

It does not guarantee that the message has been delivered or read by the recipient.

:::

---

## 🎉 Congratulations

Your application is now able to send Email notifications using Toolbox Notification.

### Next Steps

- Configure an SMS provider
- Send an SMS
- Use variables and templates
- Add attachments
- Manage multiple recipients

👉 Continue with the **Configuration** or **Sending Notifications** section in the left navigation menu.