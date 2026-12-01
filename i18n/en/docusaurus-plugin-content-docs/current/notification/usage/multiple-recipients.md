---
id: multiple-recipients
title: Multiple recipients
---

### Case of multiple recipients

`recipients(...)` allows multiple recipients to be specified in a single call. A separate result will be returned for each recipient.

```java
Notification notification = Notification.builder()
        .channel(Channel.EMAIL)
        .recipients("user1@example.com" , "user2@example.com", "user3@example.com")
        .subject("Information")
        .content("Demonstration message")
        .build();

List<NotificationResult> results = notificationService.send(notification);
```

You obtain one result per recipient, each with its own status:

```text
user1@example.com -> SUCCESS
user2@example.com -> SUCCESS
user3@example.com -> FAILURE
```

The failure of one recipient does not prevent the processing of the others.