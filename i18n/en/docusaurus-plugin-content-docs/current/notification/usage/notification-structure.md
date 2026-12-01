---
id: notification-structure
title: Notification Structure
---

### Structure of a Notification

The `Notification` class is the central object of the library. It is built using a builder:

```java
Notification notification = Notification.builder()
        .channel(Channel.EMAIL)
        .recipient("client@example.com")
        .subject("Welcome")
        .content("Hello")
        .build();
```

Available fields:

- `channel` (required): `EMAIL` or `SMS`;
- `recipient` (required): one or more recipients;
- `content` (required): the message content;
- `subject`: the subject (for emails);
- `metadata`: the values of the variables used in the subject and content;
- `attachment`: attachments (emails only).

Sending is then performed through a single call:

```java
List<NotificationResult> results = notificationService.send(notification);
```