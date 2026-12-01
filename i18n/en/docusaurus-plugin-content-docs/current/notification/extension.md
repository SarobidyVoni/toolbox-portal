---
id: extension
title: Extension
---

In most cases, the providers supplied by the library cover common use cases. However, if you need to integrate a specific gateway or an internal system, you can implement your own provider.

---

## Custom Provider

A provider is the component responsible for delivering notifications for a specific channel.

To create a custom provider, implement the `NotificationProvider` interface:

```java
@Component
public class CustomSmsProvider implements NotificationProvider {

    @Override
    public String getName() {
        return "custom-sms";
    }

    @Override
    public Channel getChannel() {
        return Channel.SMS;
    }

    @Override
    public List<NotificationResult> send(Notification notification) {

        // Custom delivery logic

        return List.of();
    }
}
```

Your provider must follow the following rules:

- handle only one channel;
- return one result per recipient, in the same order as the recipients;
- never return `null`;
- use only the `SUCCESS`, `FAILURE`, or `UNKNOWN` statuses.

---

## Provider Selection

Provider selection is handled automatically by Toolbox Notification.

An Email notification uses the Email provider, while an SMS notification uses the SMS provider.

If your application declares its own provider for a channel, that provider is used **instead of** the default Toolbox implementation.

For example, a `CustomEmailProvider` declared in your application replaces the default SMTP provider.

Only one provider can be active per channel:

```text
EMAIL -> CustomEmailProvider (valid)

SMS -> SmsProvider (valid)


EMAIL -> ProviderA (invalid)

EMAIL -> ProviderB
```

If multiple providers are declared for the same channel, Toolbox reports a configuration error rather than selecting one arbitrarily.

:::tip

Use custom providers only when the standard implementations do not cover your specific requirements.

:::