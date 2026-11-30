---
id: localisation
title: Configuration de la langue des messages
---

## Présentation

Toolbox Notification permet de définir la langue utilisée pour les messages retournés dans les résultats d'envoi.

Par défaut, les messages sont générés en anglais.

### Configuration

```yaml
toolbox:
  language: fr

  notification:
    email:
      provider: smtp

    sms:
      provider: africastalking
```

### Langues disponibles

| Valeur | Langue |
|---------|---------|
| `en` | English (par défaut) |
| `fr` | Français |

### Exemple

Avec la configuration suivante :

```yaml
toolbox:
  language: fr
```

un résultat d'erreur ou de succès sera retourné avec des messages localisés en français.

Si aucun langage n'est précisé, Toolbox Notification utilise l'anglais par défaut.

:::info

Cette option affecte uniquement les messages retournés par la bibliothèque.

Elle ne traduit pas le contenu des emails ou des SMS envoyés aux destinataires.

:::
