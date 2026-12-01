---
id: faq
title: FAQ
---

# Frequently Asked Questions

Find answers to the most common questions about Toolbox Notification.

<details>
  <summary>Why do I have a <code>SUCCESS</code> status but no email has been received?</summary>

A `SUCCESS` status means that the SMTP server accepted the delivery request.

This does not guarantee that the message has already reached the recipient. Final delivery depends on the destination mail server, spam filters, quarantine rules, or a full mailbox.

Also check the recipient's spam or junk folder.

</details>

<details>
  <summary>Why do I have a <code>SUCCESS</code> status but no SMS has been received?</summary>

The SMS provider accepted the delivery request, but final delivery depends on the SMS gateway and the mobile network.

During our tests using Africa's Talking Sandbox, requests were correctly accepted by the platform without necessarily being delivered to a real Malagasy phone number.

The Sandbox environment is intended to validate the technical integration but does not guarantee actual SMS delivery.

</details>

<details>
  <summary>Why is a <code>TemplateException</code> thrown?</summary>

A variable used in the subject or content does not have a corresponding value in the metadata.

Example:

```java
.content("Hello ${name}")
```

Without:

```java
.metadata("name", "Rakoto")
```

In this case, Toolbox blocks the delivery before any transmission attempt is made.

</details>

<details>
  <summary>Why is no provider found?</summary>

This error occurs when no provider is registered for the requested channel.

The most common causes are:

- the Email or SMS module is missing from the Maven dependencies;
- the provider is not configured;
- the provider configuration is incomplete or invalid.

</details>

<details>
  <summary>Can I send an Email and an SMS with a single notification?</summary>

No.

A notification is associated with a single channel.

To send both an Email and an SMS, you must create two separate notifications.

</details>

<details>
  <summary>Are attachments supported for SMS notifications?</summary>

No.

Attachments are supported only for the Email channel.

Any attempt to add an attachment to an SMS notification results in an error during notification creation.

</details>

<details>
  <summary>Can I use multiple recipients?</summary>

Yes.

Both Email and SMS channels support multiple recipients.

A separate result is returned for each recipient.

</details>

<details>
  <summary>Does Toolbox keep a history of sent notifications?</summary>

No.

Toolbox does not store:

- notification history;
- notifications;
- templates;
- delivery traces.

If delivery history is required, the consuming application must store the `NotificationResult` objects.

</details>

<details>
  <summary>Does Toolbox perform automatic retries?</summary>

No.

Each notification is sent only once.

Any retry mechanism remains the responsibility of the application using Toolbox Notification.

</details>