
---
id: faq
title: FAQ
---

# Questions fréquentes

Retrouvez les réponses aux questions les plus courantes
concernant Toolbox Notification.

<details>
  <summary>Pourquoi ai-je un statut `SUCCESS` mais aucun email reçu ?</summary>

  `SUCCESS` signifie que le serveur SMTP a accepté la demande d'envoi.

  Cela ne garantit pas que le message a déjà été reçu par le destinataire. La livraison dépend ensuite du serveur de destination, des filtres anti-spam, d'une éventuelle quarantaine ou d'une boîte mail saturée.

  Pensez à vérifier le dossier des courriers indésirables.

</details>

<details>
  <summary>Pourquoi ai-je un statut `SUCCESS` mais aucun SMS reçu ?</summary>

  Le fournisseur SMS a accepté la demande d'envoi, mais la livraison finale dépend de la passerelle SMS et du réseau mobile.

  Lors de nos tests avec Africa's Talking Sandbox, les requêtes étaient correctement acceptées par la plateforme sans être nécessairement délivrées sur un numéro malgache réel.

  La Sandbox permet de valider l'intégration technique mais ne garantit pas la réception effective du SMS.

</details>

<details>
  <summary>Pourquoi une `TemplateException` est-elle levée ?</summary>

  Une variable utilisée dans le sujet ou le contenu n'a pas de valeur correspondante dans les métadonnées.

  Exemple :

  ```java
  .content("Bonjour ${nom}")
  ```

  Sans :

  ```java
  .metadata("nom", "Rakoto")
  ```

  Dans ce cas, Toolbox bloque l'envoi avant toute tentative de transmission.

</details>

<details>
  <summary>Pourquoi aucun provider n'est-il trouvé ?</summary>

  Cette erreur apparaît lorsqu'aucun fournisseur n'est enregistré pour le canal demandé.

  Les causes les plus fréquentes sont :

  - Le module Email ou SMS est absent des dépendances Maven.
  - Le provider n'est pas configuré.
  - La configuration est incomplète ou invalide.

</details>

<details>
  <summary>Peut-on envoyer un email et un SMS avec une seule notification ?</summary>

  Non. Une notification est associée à un seul canal.

  Pour envoyer un Email et un SMS, il faut construire deux notifications distinctes.

</details>

<details>
  <summary>Les pièces jointes sont-elles supportées pour les SMS ?</summary>

  Non. Les pièces jointes sont réservées au canal Email.

  Toute tentative d'ajouter une pièce jointe à une notification SMS provoque une erreur lors de la construction de la notification.

</details>

<details>
  <summary>Peut-on utiliser plusieurs destinataires ?</summary>

  Oui. Les canaux Email et SMS supportent plusieurs destinataires.

  Un résultat est retourné pour chaque destinataire.

</details>

<details>
  <summary>Toolbox conserve-t-il un historique des envois ?</summary>

  Non. Le Toolbox ne stocke aucun historique, aucune notification, aucun template et aucune trace des envois.

  Si un historique est nécessaire, l'application consommatrice doit stocker les `NotificationResult`.

</details>

<details>
  <summary>Toolbox effectue-t-il des retries automatiques ?</summary>

  Non. Chaque notification est envoyée une seule fois.

  Les éventuels mécanismes de retry restent sous la responsabilité de l'application qui utilise Toolbox Notification.

</details>
