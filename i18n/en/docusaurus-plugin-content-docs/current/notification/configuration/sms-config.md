---
id: sms-config
title: SMS Configuration
---

## SMS Provider Configuration

```yaml
toolbox:
  notification:
    sms:
      provider: africastalking
      url: https://api.sandbox.africastalking.com/version1/messaging
      api-key: ${SMS_API_KEY}
      username: sandbox
      default-country-code: "+261"
```

:::info Configuration Example

The example above uses the **Africa's Talking Sandbox** environment, which is useful for development and integration testing.

In a production environment, replace the URL, username, and API key with the credentials associated with your live Africa's Talking account.

:::

The Sandbox environment allows you to validate your application's integration without affecting a production SMS platform.

:::tip

Always verify that the correct endpoint and credentials are configured before deploying to production.

:::