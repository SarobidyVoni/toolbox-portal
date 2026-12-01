---
id: statut
title: Statuses and Backend Responses
---

Each notification delivery produces a `NotificationResult` for every recipient.

It indicates whether the provider accepted the request, rejected it, or whether the final outcome remains uncertain.

## Statuses

The status is represented by the `NotificationStatus` enumeration.


### SUCCESS

The provider has accepted the request:

- the SMTP server accepted the email;
- or Africa's Talking accepted the SMS request.

![Résultat en cas de succès](/img/succes.png)

:::caution
`SUCCESS` does not prove that the message has been delivered.
Final delivery depends on the recipient's mail server, spam filters, or mobile network.

Do not trigger business logic that assumes the message has been read or even received.

:::

### FAILURE

The delivery has definitely failed.

Typical causes include:

- an invalid email address;
- an invalid phone number;
- an incorrect configuration;
- a timeout occurring before transmission.

For example, an address such as `abc` generally produces:

```text
status : FAILURE

errorCode : INVALID_ADDRESS
```

![Résultat en cas d'échec](/img/failure.png)

### UNKNOWN

The final result cannot be determined.

This typically occurs when a technical error happens after the request has been sent but before a response is received from the provider, for example when the connection is interrupted while communicating with the SMS gateway.

The message may have been delivered, but Toolbox Notification cannot confirm it.

Before retrying the operation, verify whether duplicate deliveries could cause issues for your use case.

:::info

When a status is `UNKNOWN`, the safest approach is to investigate before resending the notification.

:::

