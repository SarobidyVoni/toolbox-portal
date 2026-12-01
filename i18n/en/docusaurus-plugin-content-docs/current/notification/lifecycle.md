---
id: lifecycle
title: Notification Lifecycle
---

## Notification Lifecycle

Regardless of the channel being used, notification processing always follows the same sequence:

1. **Creation**: the application builds a `Notification` using the builder.
2. **Submission**: the notification is passed to `notificationService.send(...)`.
3. **Variable Processing**: placeholders such as `${...}` in the subject and content are replaced using metadata values. For example, `Hello ${name}` becomes `Hello Rakoto`.
4. **Provider Selection**: Toolbox automatically selects the provider associated with the requested channel.
5. **Delivery**: the provider sends the message to the external system (SMTP server or Africa's Talking).
6. **Results**: Toolbox returns a list of `NotificationResult` objects, one for each recipient.

![Notification](/img/Notif.png)
---

## Email and SMS Flows

Both channels follow the same processing flow until the provider selection stage. The only difference occurs during the final delivery step.

### Email

The message is prepared and then handed over to the configured SMTP server.

![Email Flow](/img/mail.png)

### SMS

The message is sent to Africa's Talking through an HTTP request.

![SMS Flow](/img/sms.png)

:::info

In both cases, the application always interacts with `NotificationService` and never communicates directly with a provider.

:::
