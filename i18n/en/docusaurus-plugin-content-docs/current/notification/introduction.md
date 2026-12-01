---
id: introduction
title: Introduction
---

# Toolbox Notification

Toolbox Notification is a Java 17 / Spring Boot library (regardless of the version being used) that allows applications to send **Email** and **SMS** notifications through a unified API.

:::tip Compatible

Java 17

Spring Boot (regardless of the version used)

SMTP (Email)

Africa's Talking (SMS)

:::

## Why use Toolbox Notification?

In many projects, email and SMS delivery logic is implemented directly within the application, which often leads to:

- duplicated code;
- project-specific configurations;
- more complex maintenance.

Toolbox Notification centralizes this logic and provides a common API for notification delivery.

## Key Features

- Email delivery through SMTP
- SMS delivery through Africa's Talking
- Variables and templates
- Attachments
- Multiple recipients
- Detailed delivery results per recipient
- Spring Boot integration

## Quick Example

```java
List<NotificationResult> results =
        notificationService.send(notification);
```

## What This Documentation Covers

- getting started;
- library architecture;
- Email and SMS configuration;
- notification delivery;
- processing delivery results.

:::info

A `SUCCESS` status indicates that the provider has accepted the delivery request. It does not guarantee that the message has been successfully delivered to the recipient.

:::