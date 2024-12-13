# Portail de département Informatique et Portail de Tutorat

## Context

Il s'agit d'un système d'application interconnecté pour faciliter la vie étudiante
et la relation étudiant / enseignant

Pour ce faire, nous avons créer plusieurs systèmes interelié. Le premier est un portail de connexion basé sur OpenID connect et OAUTH2 qui est partagé par le différente applications. La validations des identités et des rôles ce fait à l'aide de token jwt. De plus, cette application intègre aussi une api pour tout ce qui est informations utilisateur.

Ensuite, nous avon le portail du département informatique, une application faite à l'aide de Blazor en mode serveur interractif (signalR), qui regroupe les éléments de la vie étudiante informatique
au cégèp Rosemont.

Pour ce qui est du tutorat, nous avons une API fait avec asp.net et un client React, l'api permet aussi la communication en temps réel pour la messagerie instantannée et les signals nécessaire à une connexion webRTC pour les appels vidéos.

Finalement, nous avons une api pour ce qui est école, et donc partagé par les autres application, (Cours, Classes, etc)

**_ Pour tout ce qui est fichiers, nous avons aussi une intégration avec minio, un serveur basé sur la technologie S3 _**

## Comment faire rouler l'application

Avant tout, vous n'avez pas besoin de rouler de migrations, mais des scripts SQL sont fournie avec des données supplémentaire par rapport à ce que les Worker(SeedData) ajoute

### 2 facons:

#### Première méthode

1. À la racine de la solution créer un fichier .env avec les variable d'envirronement pour le S3 et les bases de données
   - MINIO_ACCESS_KEY
   - MINIO_SECRET_KEY
   - MINIO_URL
   - AUTH_DB_NAME
   - DTI_DB_NAME
   - TUTORAT_DB_NAME
   - ECOLE_DB_NAME
   - DB_PORT
   - DB_USER
   - DB_PASSWORD
2. Dans un terminal bash (comme git bash), toujours à la racine du projet, executer la commande npm run watch ou yarn watch

#### Deuxième méthode

1. Créer et ajouter les variables d'environnement dans un terminal avec setx ou autre, redémarrer votre éditeur s'il était ouvert, et la les application devrait pouvoir se lancer à partir de l'éditeur

Pour les bases de données MySQL ou "..." représente l'url de connexion

```
setx AUTH_DB_URI "..."
setx DTI_DB_URI "..."
setx TUTORAT_DB_URI "..."
setx ECOLE_DB_URI "..."
```

Pour les identifiants du serveur de fichiers

```
setx MINIO_ACCESS_KEY "..."
setx MINIO_SECRET_KEY "..."
setx MINIO_URL "..."
```

**_ pour ce qui est du client react il se lance à part avec les commande npm run dev ou autre après avoir installé toute les dépandaces _**

#### Finalement

Vous trouverez les identifiants d'utilisateurs par défaut, ainsi que leur mot de passe dans le fichier Worker.cs du AuthPortal

## Schémas

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
