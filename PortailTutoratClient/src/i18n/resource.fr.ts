export default {
  sidebar: {
    menu: 'Menu',
    my_space: 'Mon espace',
    my_appointments: 'Mes rendez-vous',
    appointment_details: 'Détails du rendez-vous',
    appointment_create: 'Créer un rendez-vous',
    my_hours: 'Mes heures',
    tutor_center: 'Espace Tutorat',
    explore_requests: 'Explorer les demandes',
    help: 'Aides',
    language: 'Français',
    dark_theme: 'Thème sombre',
    light_theme: 'Thème clair',
  },
  user: {
    logoutButton: 'Déconnexion',
    profile: 'Éditer le profil',
  },
  home: {
    welcome: 'Bienvenue, {{name}}!',
  },
  hours: {
    title: 'Détails hebdomadaire des heures de tuteur',
  },
  appointmentsWidget: {
    title: 'Mes rendez-vous ({{count}})',
    date: '{{date, long}}',
    button: 'Rendez-vous',
  },
  tutorsWidget: {
    title: 'Nos tuteurs',
    searchButton: 'Rechercher',
    tutorInfo: 'Tuteur en {{course}}',
  },
  tutorialWidget: {
    title: 'Comment utiliser la plateforme ?',
    step1: 'Remplir le formulaire',
    step2: 'Trouver un tuteur',
    step3: 'Confirmer une date de rencontre',
    step4: 'Rencontre ton tuteur',
  },
  resourcesWidget: {
    title: 'Ressources utiles',
  },
  requestsWidget: {
    title: 'Demandes ({{count}})',
  },
  statsWidget: {
    title: 'Statistiques',
    studentsHelped: 'Étudiants aidés',
    hours: 'Heures',
    currentWeek: 'Semaine du {{date, long}}',
    day: '{{date, abbreviate}}',
    generateButton: 'Générer ma feuille de temps',
    generatedFilename: 'Feuille_Temps_Tuteur_{{date, short}}',
    generateErrorTitle: 'Un problème est survenu',
    generateErrorDescription:
      "Une erreur s'est produite lors de la génération de la feuille de temps, veuillez réessayer",
    generateSuccessTitle: 'Votre feuille de temps a été générée',
    generateSuccessDescription:
      'La feuille de temps a été générée avec succès, vous pouvez la récupérer depuis votre dossier de téléchargement',
  },
  tags: {
    french: 'Français',
    programming: 'Programmation',
    math: 'Mathématique',
  },
  timesheet: {
    title: 'CAIR - Déclaration de temps pour les tuteurs et tutrices',
    warningMessage:
      "À compléter chaque fin de semaine, s'il y a aide, et à transmettre à votre responsable de tutorat à chaque fin de semaine svp",
    tutor: {
      lastname: 'Nom',
      firstname: 'Prénom',
      employeeNumber: "Numéro d'employé",
    },
    table: {
      weekNumber: 'Numéro de semaine/jour',
      date: 'Date',
      from: 'De',
      to: 'À',
      duration: 'Durée',
      tutoredStudent: 'Étudiant tutoré',
      course: 'Cours',
      group: 'Groupe',
      subject: "Sujet(s) de l'intervention",
    },
    totalHours: 'Total heures',
    appointmentsCount: 'Nombre de rencontres',
    studentsCount: "Nombre d'étudiants",
    tutorSignature: 'Signature du salarié-élève',
    teacherSignature: 'Signature de l’enseignant-superviseur',
    managerSignature: 'Signature du gestionnaire',
    formattedDay: '{{date, day}}',
    formattedDate: '{{date, short}}',
  },
  appointment: {
    tutor: 'Tuteur',
    tutored: 'Étudiant tutoré',
    details: 'Plus de détails',
    cancel: 'Annuler le rendez-vous',
    statusAccepted: 'Accepté',
    statusRefused: 'Annulé',
    statusPending: 'En attente',
    delete: {
      confirmDescription:
        'Cette action ne peut pas être renversé. Le rendez-vous sera annulé indéfiniment, voulez-vous tout de même continuer?',
    },
  },
  appointments: {
    dateSelectLabel: 'À partir du',
    statusLabel: 'Status des rendez-vous',
    noContent: 'Aucun rendez-vous pour le moment',
  },
  confirmDialog: {
    title: 'Êtes vous certain?',
    description:
      'Cette action ne peut pas être renversé. Voulez-vous tout de même continuer?',
    confirmBtn: 'Continuer',
    cancelBtn: 'Annuler',
  },
};
