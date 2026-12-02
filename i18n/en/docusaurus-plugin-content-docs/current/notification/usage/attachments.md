---
id: attachments
title: Attachments
---

### Sending Attachments
An attachment is created from a file name, a MIME type, and the file content:

```java

import com.pulse.toolbox.notification.core.model.Attachment;
import org.springframework.core.io.ClassPathResource;
import com.pulse.toolbox.notification.core.model.Channel;
import com.pulse.toolbox.notification.core.model.Notification;


Attachment attachment = new Attachment(
 "document.pdf",
 "application/pdf",
 fileContent
);
Notification notification = Notification.builder()
 .channel(Channel.EMAIL)
 .recipient("client@example.com")
 .subject("Document")
 .content("Please find the attached document.")
 .attachment(attachment)
 .build();

notificationService.send(notification);

```
To attach a file available in the application resources:

```java

ClassPathResource resource = new ClassPathResource("demo/document.pdf");
byte[] fileContent = resource.getInputStream().readAllBytes();

```
Attachments are only supported on the `EMAIL` channel. Adding an attachment to an SMS notification results in an error during notification creation.