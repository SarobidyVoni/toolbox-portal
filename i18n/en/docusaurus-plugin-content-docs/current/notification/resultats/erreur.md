---
id: erreur
title: Error Codes
---

When an issue is detected, the result contains an error code.

These error codes allow applications to react programmatically without parsing provider-specific technical messages.

| Code | Description |
|--------|-------------|
| `PROVIDER_ERROR` | Generic provider error |
| `INVALID_ADDRESS` | Invalid email address |
| `INVALID_NUMBER` | Invalid phone number |
| `ATTACHMENT_TOO_LARGE` | Maximum attachment size exceeded |
| `TIMEOUT` | Request timeout exceeded |
| `DELIVERY_UNKNOWN` | Delivery status could not be determined |

:::info

Error codes provide a consistent way to handle failures independently of the underlying provider implementation.

Applications should rely on these codes rather than provider-specific error messages whenever possible.

:::