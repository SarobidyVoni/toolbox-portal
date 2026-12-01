---
id: installation
title: Installation & Configuration
---

### 1. Prerequisites

- Java 17 or higher;
- Spring Boot (regardless of version);
- Maven;
- For email: an SMTP server (Gmail, for example);
- For SMS: an Africa's Talking account and an API key.

:::info

The examples presented in this documentation use Gmail SMTP and Africa's Talking Sandbox to facilitate testing and understanding.

The actual configuration depends on your environment and the providers used. For example, you can use:

- Gmail SMTP;
- Microsoft 365;
- A corporate SMTP server;
- Africa's Talking Sandbox;
- Africa's Talking Production.

Always adapt the settings to your target environment.

:::

## 2. Retrieving and Building the Toolbox

Start by retrieving the project's source code:

```bash
git clone https://repository.pulse.mg/gitlab/toolbox-notification.git
```

Navigate to the project root directory and execute:

```bash
mvn clean install
```

This command:

- Compiles all modules;
- Generates the JAR files;
- Installs the artifacts in the local Maven repository (`~/.m2/repository`).

Once this step is complete, the Toolbox modules can be used as dependencies in another application.

---

## 3. Integration into a Spring Boot Application

Create or use a Spring Boot application, then add the required dependencies.

## 4. Maven Dependencies

Add the Starter, followed by the modules corresponding to the channels you use.

:::note
The coordinates below (`groupId`, version) are indicative. Replace them with those of your internal Maven repository.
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

Keep only the modules you need. If a channel's module is missing and you send a notification through that channel, no provider will be found and the sending operation will fail.

## 5. Spring Boot Integration

The Starter provides auto-configuration: no additional annotation is required. Once the dependencies are included and the configuration is provided, `NotificationService` is available for dependency injection:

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

## 6. Secrets Management

Never store passwords or API keys in plain text in the repository. The examples above use environment variables (`${SMTP_USER}`, `${SMTP_PASSWORD}`, `${SMS_API_KEY}`), which Spring resolves at startup:

```bash
export SMTP_USER=notifications@example.com
export SMTP_PASSWORD=application-password
export SMS_API_KEY=your-api-key
```

In production, prefer your platform's secrets management mechanism (Kubernetes Secrets, a secrets vault, or CI/CD pipeline variables).

:::warning
Never commit a file containing actual credentials. Add it to your `.gitignore`.
:::