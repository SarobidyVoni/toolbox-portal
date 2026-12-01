---
id: architecture
title: Architecture
---

## Architecture Overview

Toolbox Notification is a multi-module Maven library designed to integrate seamlessly with Spring Boot applications.

Applications interact only with the notification service, while Email and SMS providers remain hidden behind the library.

### Available Modules

- `notification-core`: core models, services, and shared components;
- `notification-email`: email support through SMTP;
- `notification-sms`: SMS support through Africa's Talking;
- `notification-starter`: Spring Boot integration and auto-configuration.

:::info Modular Design

Applications only include the modules they actually need.

For example, if an application only sends emails, the Starter and Email modules are sufficient.

:::

![Architecture globale des modules](../../../../../docs/images/architecture_globale.png)
