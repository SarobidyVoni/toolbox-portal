---
id: email-config
title: Email Configuration
---

## Email Provider Configuration

Toolbox Notification uses an SMTP provider for email delivery.

The exact configuration depends on the SMTP server used in your environment (Gmail, Microsoft 365, corporate SMTP server, etc.).

:::info Configuration Example

The examples provided in this documentation use Gmail SMTP for demonstration and testing purposes.

In a real-world environment, the configuration depends on the email provider used by your organization. You may use:

- Gmail SMTP;
- Microsoft 365;
- a corporate SMTP server;
- any SMTP-compatible provider.

Always adapt the configuration to your target environment.

:::

Example configuration in `application.yml`:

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
      host: smtp.gmail.com
      port: 587
      username: ${SMTP_USER}
      password: ${SMTP_PASSWORD}
```

:::tip Tip

When using Gmail, use an **Application Password** instead of your account password.

:::