---
id: reading-results
title: Results
---

### Reading the Results

Iterate through the returned list and handle each result according to its status:

```java
for (NotificationResult result : results) {
    switch (result.status()) {
        case SUCCESS -> System.out.println("Notification accepted");
        case FAILURE -> System.out.println("Error: " + result.errorCode());
        case UNKNOWN -> System.out.println("Uncertain result");
    }
}
```

The details of the statuses and error codes are explained in the next chapter.