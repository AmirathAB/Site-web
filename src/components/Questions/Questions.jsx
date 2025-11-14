import React, { useState } from "react";
import "./Questions.css"; // Import the CSS file

const Questions = () => {
  // List of questions with more text description
  const faqs = [
    {
      question: "Qu'est-ce qu'ECOZEM ?",
      moreText:
        "Ecozem est une entreprise offrant des services de transport urbain écologique et du tourisme mettant en avant des véhicules électriques rechargé à l’énergie solaire. L'objectif de la société est de promouvoir des solutions de mobilité durable en réduisant l'empreinte carbone des déplacements urbains. Ecozem s'engage à fournir des alternatives de transport respectueuses de l'environnement tout en répondant aux besoins de mobilité dans les zones urbaines.",
    },
    {
      question: "Comment fonctionne ECOZEM ?",
      moreText:
        "Ecozem fonctionne en fournissant des solutions de transport urbain basées sur des véhicules électriques. Voici un aperçu du fonctionnement d'Ecozem :\n\n- Véhicules Électriques : Les véhicules électriques d'Ecozem sont alimentés par des batteries rechargeables. Ils sont conçus pour être écologiques, réduisant ainsi les émissions de gaz à effet de serre par rapport aux véhicules à combustion traditionnelle.\n\n- Mobilité Urbaine : Ces véhicules sont principalement utilisés pour des trajets courts en milieu urbain, comme le transport de personnes et du tourisme. Leur taille compacte les rend idéaux pour naviguer dans des zones à forte densité de circulation.\n\n- Accès au Service : Les clients peuvent accéder aux services d'Ecozem via l'application mobile, où les coûts sont calculés en fonction de la distance et du temps du trajet pour le transport urbain, et en fonction de la taille du circuit pour le volet tourisme.\n\n- Engagement Écologique : Au-delà du simple transport, Ecozem est engagé dans la sensibilisation à l'importance de la réduction des émissions et de la promotion d'une mobilité durable en milieu urbain.",
    },
    {
      question: "Qui sont les chauffeurs d'ECOZEM ?",
      moreText:
        "Ce sont des conducteurs qualifiés qui opèrent avec les véhicules électriques pour le transport urbain et le tourisme. Ils sont formés pour assurer un service de transport sécurisé et respectueux de l'environnement. Ces chauffeurs respectent les normes de sécurité routière, ont une bonne connaissance de la ville pour le transport urbain et des circuits pour le tourisme, et offrent un service client de qualité. Ils ont une capacité à interagir de manière professionnelle avec les passagers et une attitude positive envers les pratiques écologiques.",
    },
    {
      question: "Comment puis-je commander un taxi via ECOZEM ?",
      moreText:
        "Pour commander un taxi via Ecozem, voici les étapes générales que vous pourriez suivre :\n\n1. Télécharger l'application : téléchargez l'application mobile d'Ecozem depuis Google Play Store ou l'App Store. L'application vous permettra de réserver facilement un véhicule.\n\n2. Inscription ou connexion : Créez un compte sur l'application en fournissant vos informations personnelles, ou connectez-vous si vous avez déjà un compte.\n\n3. Sélection de la destination : Entrez votre lieu de prise en charge et votre destination. L'application vous montrera les véhicules disponibles à proximité.\n\n4. Choix du service : Sélectionnez le type de service (le transport urbain ou le tourisme pour la visite des circuits) que vous souhaitez réserver en fonction de vos besoins.\n\n5. Confirmation de la réservation : Confirmez votre réservation. Vous recevrez des informations sur le chauffeur, le temps d'arrivée estimé, et les détails du véhicule.\n\n6. Suivi en temps réel : Vous pouvez suivre en temps réel l'arrivée du véhicule sur la carte.\n\n7. Paiement : Payez votre réservation via MTN Mobile Money, Moov Money, Celtiis Cash, ou carte Visa depuis votre compte Ecozem sur l'application.",
    },
    {
      question: "Quels sont les modes de paiement disponibles ?",
      moreText:
        "Les modes de paiement disponibles sont : MTN Mobile Money, Moov Money, Celtiis Cash, et Carte Visa.",
    },
    {
      question: "Comment suis-je informé du coût de ma course ?",
      moreText:
        "Vous êtes informé du coût de votre course avec Ecozem généralement de la manière suivante :\n\n- Estimation dans l'application : Si vous réservez votre course via l'application Ecozem, vous recevrez une estimation du coût avant de confirmer votre réservation. L'estimation est basée sur la distance, le temps de trajet, et parfois les conditions de circulation, avec un tarif de 285F/Km pour les services de transport urbain et un forfait à la demande à partir de 5000F pour les services de circuits touristiques.\n\n- Tarification fixe ou dynamique : Selon le modèle économique d'Ecozem, le tarif peut être fixe pour certaines distances ou dynamique, c'est-à-dire qu'il peut varier en fonction de la demande et de l'offre.\n\n- Notification par SMS ou dans l'application : Après la course, vous pouvez recevoir une notification ou un reçu électronique indiquant le coût final.",
    },
    {
      question: "Que faire si j'ai un problème avec ma course ?",
      moreText:
        "Si vous rencontrez un problème avec votre course chez Ecozem, voici les étapes que vous pouvez suivre :\n\n1. Contacter le service client :\n\n- Par téléphone : Appelez le numéro du service client d'Ecozem pour signaler immédiatement le problème. Gardez les détails de votre course à portée de main (heure, lieu, numéro de véhicule, etc.) pour faciliter la résolution.\n\n- Via l'application : Si vous utilisez l'application, vous avez la possibilité de cliquer sur une option pour signaler un problème directement depuis votre compte.\n\n2. Envoyer un email : Vous pouvez également envoyer un email détaillé au service client d'Ecozem en expliquant le problème rencontré. Mentionnez toutes les informations pertinentes telles que la date, l'heure, et les détails du trajet.\n\n3. Laisser un commentaire ou une évaluation : Vous pouvez laisser une évaluation du chauffeur et de la course. Mentionnez votre problème dans les commentaires, ce qui peut alerter le service client.\n\n4. Demander un remboursement : Si le problème est lié au service ou au coût de la course, vous pouvez demander un remboursement. Expliquez votre situation au service client pour voir quelles solutions sont possibles.",
    },
    {
      question: "Puis-je annuler une course après l'avoir commandée ?",
      moreText:
        "Oui, il est possible d'annuler une course après l'avoir commandée chez Ecozem. Voici ce que vous devez savoir :\n\n- Annulation via l'application : Si vous avez réservé la course via l'application Ecozem, il y a une option pour annuler la course directement dans l'application avant que le chauffeur n'arrive.\n\n- Frais d'annulation : Les frais d'annulation s'appliquent si la course est annulée après un délai de 48h, et surtout si le chauffeur est déjà en route. Vérifiez les conditions d'annulation dans l'application.",
    },
    {
      question: "Comment ECOZEM garantit-il la sécurité ?",
      moreText:
        "Nos véhicules sont assurés pour la quiétude de nos utilisateurs et sont équipés de matériels de sécurité individuels de dernière génération pour les conducteurs et les passagers. Toute la flotte ECOZEM est suivie via un système de tracking qui permet de localiser en temps réel chaque véhicule. Nos conducteurs sont sélectionnés et formés minutieusement avant d’être déployés, vous évitant toute situation liée à la mauvaise conduite ou autres dérives en circulation.",
    },
    {
      question: "Quelles sont les mesures écologiques prises par ECOZEM ?",
      moreText:
        "Ecozem prend plusieurs mesures écologiques pour réduire son impact environnemental :\n\n- Véhicules électriques : Réduction significative des émissions de gaz à effet de serre.\n\n- Itinéraires optimisés : Minimisation de la consommation énergétique.\n\n- Pratiques respectueuses de l’environnement : Tri des déchets, utilisation de matériaux recyclables.\n\n- Réduction de l'empreinte carbone : Contribution à la lutte contre le changement climatique.\n\n- Amélioration de la qualité de l'air : Création d'un environnement urbain plus sain.\n\n- Promotion de la mobilité durable : Encouragement à adopter des modes de transport alternatifs.\n\n- Soutien à l'économie locale : Privilégie les partenaires locaux et les circuits courts.\n\n- Réduction drastique des émissions de gaz à effet de serre : En remplaçant les véhicules thermiques par des véhicules électriques, Ecozem contribue à réduire considérablement les émissions de CO2, principal responsable du réchauffement climatique. Chaque kilomètre parcouru avec un véhicule électrique est un kilomètre sans émission de gaz polluants.\n\n- Amélioration de la qualité de l'air : Les véhicules thermiques sont une source importante de pollution atmosphérique, notamment en milieu urbain. Les véhicules électriques d'Ecozem, en étant silencieux et sans émissions locales, contribuent à améliorer la qualité de l'air et à préserver la santé publique.\n\n- Préservation des ressources naturelles : Les véhicules électriques d'Ecozem utilisent de l'électricité qui peut être produite à partir de sources d'énergies renouvelables comme le solaire. Cela permet de préserver les ressources fossiles et de réduire notre dépendance énergétique.\n\n- Diminution du bruit : Les véhicules électriques sont beaucoup plus silencieux que les véhicules thermiques, ce qui contribue à réduire la pollution sonore, notamment en milieu urbain.\n\n- Promotion des énergies renouvelables : En optant pour les services d'Ecozem, vous encouragez le développement des énergies renouvelables et contribuez à la transition énergétique. Ecozem a installé des stations de recharge alimentées par l'énergie solaire, maximisant l'utilisation d'énergies renouvelables pour recharger les véhicules.\n\n- Gestion responsable des batteries : Les batteries des véhicules sont gérées de manière écologique, avec des programmes de recyclage pour éviter la pollution due aux batteries usagées.\n\n- Utilisation de matériaux recyclés : Ecozem pourrait utiliser des matériaux recyclés pour les pièces et équipements des véhicules.\n\n- Campagnes de sensibilisation : Ecozem peut mener des campagnes pour éduquer les utilisateurs sur l'importance du transport durable et les encourager à choisir des modes de transport écologiques.\n\n- Formation des chauffeurs : Les chauffeurs sont formés aux pratiques de conduite éco-responsables, telles que l'éco-conduite, qui réduit la consommation d'énergie.\n\n- Initiatives locales : Ecozem peut s'engager dans des initiatives locales pour soutenir la mobilité durable, comme la participation à des événements écologiques ou le soutien à des projets de reforestation.",
    },
  ];

  // State to manage which question is expanded
  const [expandedIndex, setExpandedIndex] = useState(null);

  // Function to toggle expanded state
  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="questions-container">
      {/* Heading Section */}
      <div className="questions-heading-section">
        <div className="questions-heading-circle"></div>
        <h2 className="questions-heading">Foire Aux Questions</h2>
      </div>

      {/* Questions and Image Section */}
      <div className="questions-grid">
        <div className="questions-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="question-item"
              onClick={() => toggleExpand(index)}
            >
              <div className="flex justify-between mb-2">
                <div className="question-text-container">
                  <span className="question-text">{faq.question}</span>
                </div>
                <div className="icon-container">
                  {expandedIndex === index ? (
                    <img src="./assets/images/minus.svg" alt="Minus Icon" />
                  ) : (
                    <img src="./assets/images/plus.svg" alt="Plus Icon" />
                  )}
                </div>
              </div>
              {expandedIndex === index && (
                <div className="question-more-text">{faq.moreText}</div>
              )}
            </div>
          ))}
        </div>

        {/* Image Section */}
        <div className="questions-image-container">
          <img
            src="./assets/images/Bitmap.png"
            alt="ECOZEM"
            className="questions-image"
          />
        </div>
      </div>
    </div>
  );
};

export default Questions;
