---
id: limite
title: Current Limitations
---

The current version does not provide:

- notification persistence;
- delivery history;
- automatic retry mechanisms;
- built-in metrics;
- support for the `PUSH` channel.

Each notification is sent only once.

If you need to retry a delivery, the retry logic must be implemented by the consuming application.

:::info

These limitations are known and may be addressed in future versions of Toolbox Notification.

:::