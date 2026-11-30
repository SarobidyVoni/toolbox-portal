---
id: introduction
title: Introduction
---

# Toolbox Notification

Toolbox Notification est une bibliothèque Java 17 / Spring Boot (indépendamment de la version utilisée ) permettant d'envoyer des notifications **Email** et **SMS** via une API unique.

:::tip Compatible

- Java 17  
- Spring Boot (indépendament de la version ) 
- SMTP (Email)  
- Africa's Talking (SMS) 

:::

## Pourquoi utiliser Toolbox Notification ?

Dans de nombreux projets, la logique d'envoi d'emails et de SMS est développée directement dans l'application, ce qui entraîne souvent :

- du code dupliqué ;
- des configurations spécifiques à chaque projet ;
- une maintenance plus complexe.

Toolbox Notification centralise cette logique et fournit une API commune pour l'envoi de notifications.

## Fonctionnalités principales

-  Envoi d'emails via SMTP
-  Envoi de SMS via Africa's Talking par exemple
-  Variables et templates
-  Pièces jointes
-  Destinataires multiples
-  Résultats détaillés par destinataire
-  Intégration Spring Boot

## Exemple rapide

```java
List<NotificationResult> results =
        notificationService.send(notification);
```

## Cette documentation couvre

- le démarrage rapide ;
- l'architecture de la bibliothèque ;
- la configuration Email et SMS ;
- l'envoi de notifications ;
- l'exploitation des résultats d'envoi.

:::info

Un statut `SUCCESS` indique que le fournisseur a accepté la demande d'envoi. Il ne garantit pas la réception effective du message.

:::