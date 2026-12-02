# 🚀 Démarrage rapide

Ce guide vous accompagne depuis l'installation jusqu'à l'envoi de votre première notification en seulement quelques minutes.

À la fin de ce guide, vous aurez :

✅ intégré Toolbox Notification dans une application Spring Boot ;

✅ configuré un provider Email ;

✅ envoyé votre premier message ;

✅ récupéré le résultat de l'envoi.

---

## Prérequis

Avant de commencer, assurez-vous de disposer de :

- Java 17 ou supérieur ;
- Spring Boot ;
- Maven ;
- un serveur SMTP (Gmail, Microsoft 365 ou un serveur SMTP d'entreprise).

---

## Récupération et compilation du Toolbox Notification

Commencez par récupérer le code source du projet :

```bash
git clone https://repository.pulse.mg/gitlab/toolbox-notification.git
```

Positionnez-vous à la racine du projet puis exécutez :

```bash
mvn clean install
```

---

## Ajouter les dépendances

Ajoutez le Starter et le module Email :

```xml
<dependency>
    <groupId>com.pulse.toolbox.notification</groupId>
    <artifactId>TOOLBOX-NOTIFICATION-STARTER</artifactId>
    <version>1.0.0-SNAPSHOT</version>
</dependency>

<dependency>
    <groupId>com.pulse.toolbox.notification</groupId>
    <artifactId>TOOLBOX-NOTIFICATION-EMAIL</artifactId>
    <version>1.0.0-SNAPSHOT</version>
</dependency>
```

---

## Configurer le provider Email

Dans `application.yml` :

```yaml
spring:
  mail:
    host: smtp.gmail.com
    port: 587
    username: ${SMTP_USER}
    password: ${SMTP_PASSWORD}
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true

toolbox:
  notification:
    email:
      provider: smtp
      from: ${SMTP_USER}
```

:::tip Astuce

Pour Gmail, utilisez un **mot de passe d'application** plutôt que le mot de passe principal de votre compte.

:::

---

## Créer une notification

```java
import com.pulse.toolbox.notification.core.model.Channel;
import com.pulse.toolbox.notification.core.model.Notification;
import com.pulse.toolbox.notification.core.service.NotificationService;
import org.springframework.stereotype.Service;

Notification notification =
        Notification.builder()
                .channel(Channel.EMAIL)
                .recipient("client@example.com")
                .subject("Bienvenue")
                .content("Bonjour et bienvenue sur notre plateforme.")
                .build();
```

---

## Envoyer la notification

Injectez `NotificationService` :

```java
@Service
public class WelcomeService {

    private final NotificationService notificationService;

    public WelcomeService(NotificationService notificationService) {
        this.notificationService = notificationService;
    }
}
```

Puis effectuez l'envoi :

```java
List<NotificationResult> results =
        notificationService.send(notification);
```

---

## Vérifier le résultat

```java
for (NotificationResult result : results) {

    switch (result.status()) {

        case SUCCESS ->
                System.out.println("Notification acceptée");

        case FAILURE ->
                System.out.println("Erreur : "
                        + result.errorCode());

        case UNKNOWN ->
                System.out.println("Résultat incertain");
    }
}
```

:::info

Un statut `SUCCESS` indique que le fournisseur a accepté la demande d'envoi.

Il ne garantit pas que le message a été reçu ou lu par le destinataire.

:::

---

## 🎉 Félicitations

Votre application est désormais capable d'envoyer des notifications Email avec Toolbox Notification.

### Étapes suivantes

- Configurer un provider SMS ;
- Envoyer un SMS ;
- Utiliser des variables et des templates ;
- Ajouter des pièces jointes ;
- Gérer plusieurs destinataires.

👉 Continuez avec la section **Configuration** ou **Envoi de notifications** dans le menu de navigation de gauche.