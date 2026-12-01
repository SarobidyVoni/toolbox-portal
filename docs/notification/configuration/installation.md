---
id: installation
title: Installation & Configuration
---

## Prerequisites

Before you begin, make sure you have:

- Java 17 or later;
- Spring Boot (regardless of the version used);
- Maven;
- for Email delivery: an SMTP server (for example, Gmail);
- for SMS delivery: an Africa's Talking account and API key.

:::info

The examples used throughout this documentation rely on Gmail SMTP and Africa's Talking Sandbox to simplify testing and understanding.

Actual configuration depends on your environment and the providers used. For example:

- Gmail SMTP;
- Microsoft 365;
- a corporate SMTP server;
- Africa's Talking Sandbox;
- Africa's Talking Production.

Always adapt the configuration to your target environment.

:::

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

This command:

- compiles all modules;
- generates the JAR files;
- installs the artifacts into the local Maven repository (`~/.m2/repository`).

Once completed, the Toolbox modules can be used as dependencies in other applications.

---

## Integrating with a Spring Boot Application

Create or use an existing Spring Boot application and add the required dependencies.

---

## Maven Dependencies

Add the Starter module first, then the channel-specific modules required by your application.

:::note

The coordinates below (`groupId`, version) are provided as examples. Replace them with the values used by your internal Maven repository.

:::

```xml
<!-- Spring Boot Starter -->

<dependency>
    <groupId>com.pulse.toolbox.notification</groupId>
    <artifactId>TOOLBOX-NOTIFICATION-STARTER</artifactId>
    <version>1.0.0-SNAPSHOT</version>
</dependency>

<!-- Email Channel -->

<dependency>
    <groupId>com.pulse.toolbox.notification</groupId>
    <artifactId>TOOLBOX-NOTIFICATION-EMAIL</artifactId>
    <version>1.0.0-SNAPSHOT</version>
</dependency>

<!-- SMS Channel -->

<dependency>
    <groupId>com.pulse.toolbox.notification</groupId>
    <artifactId>TOOLBOX-NOTIFICATION-SMS</artifactId>
    <version>1.0.0-SNAPSHOT</version>
</dependency>
```

Only keep the modules you actually need. If a channel module is missing and you send a notification on that channel, no provider will be found and the delivery will fail.

---

## Spring Boot Integration

The Starter module provides auto-configuration. No additional annotations are required.

Once the dependencies are available and the configuration has been provided, `NotificationService` can be injected directly:

```java
import com.pulse.toolbox.notification.core.service.NotificationService;

import org.springframework.stereotype.Service;

@Service
public class WelcomeService {

    private final NotificationService notificationService;

    public WelcomeService(NotificationService notificationService) {
        this.notificationService = notificationService;
    }
}
```

---

## Secret Management

Never store passwords or API keys directly in your repository.

The examples above rely on environment variables (`${SMTP_USER}`, `${SMTP_PASSWORD}`, `${SMS_API_KEY}`) that Spring resolves at startup:

```bash
export SMTP_USER=notifications@example.com

export SMTP_PASSWORD=application-password

export SMS_API_KEY=your-api-key
```

In production environments, prefer the secret management capabilities provided by your platform (Kubernetes Secrets, Vault, CI/CD pipeline variables, etc.).

:::warning

Never commit files containing real credentials. Make sure they are excluded through `.gitignore`.

:::