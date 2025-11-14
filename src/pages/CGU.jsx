import React from "react";
import Navbar from "../components/Header/Navbar";
import Footer from "../components/Footer/Footer";

const CGU = () => {
  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-10 text-surface">
        <h1 className="text-3xl font-bold mb-6 text-center">Conditions Générales d'Utilisation (CGU)</h1>
        
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Préambule</h2>
            <p className="mb-4">
              Les présentes Conditions Générales d'Utilisation (CGU) ont pour objet de définir les modalités d'utilisation des services de transports urbain écologiques et du tourisme proposés par Ecozem, accessible via le site web : www.ecozem.bj et l'application mobile dénommé EcoZem.
            </p>
            <p className="mb-4">
              Elle (CGU) mettent l'accent sur les droits et obligations des utilisateurs concernant l'accès et l'utilisation des services de transport écologique et du tourisme proposés par Ecozem.
            </p>
            <p className="mb-4">
              En accédant ou en utilisant nos services, vous acceptez expressément les présentes CGU.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Définitions des termes clés</h2>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Site : désigne le site internet de Ecozem : www.ecozem.bj</li>
              <li className="mb-2">Utilisateur : toute personne utilisant le site, l'application mobile et/ou les services proposés.</li>
              <li className="mb-2">Services : ensemble des services de transport écologique fournis par Ecozem via le site internet.</li>
              <li className="mb-2">Réservation : le processus par lequel un utilisateur demande à bénéficier d'un service de transport à une date et une heure spécifiques.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Conditions d'accès et d'inscription</h2>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Accès : l'accès au site est gratuit pour tout utilisateur disposant d'un accès à internet. Certains services peuvent nécessiter une inscription.</li>
              <li className="mb-2">Inscription : l'utilisateur doit fournir des informations exactes, complètes et à jour lors de l'inscription. Il est responsable de la confidentialité de ses identifiants.</li>
              <li className="mb-2">Responsabilité de l'utilisateur : en cas de perte ou de vol de ses identifiants, l'utilisateur doit en informer Ecozem sans délai. Toute utilisation frauduleuse de son compte engage la responsabilité de l'utilisateur.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Description des Services</h2>
            <h3 className="text-xl font-semibold mb-3">3.1 Services proposés</h3>
            <p className="mb-4">
              Nous offrons des services de transport écologique utilisant des véhicules respectueux de l'environnement. Les détails de nos services, y compris les zones desservies et les types de véhicules, sont disponibles sur notre site internet à www.ecozem.bj et notre application mobile « EcoZem »
            </p>
            <h3 className="text-xl font-semibold mb-3">3.2 Engagement écologique</h3>
            <p className="mb-4">
              Ecozem s'engage à minimiser son impact environnemental en utilisant des véhicules électriques et en adoptant des pratiques durables.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Utilisation des services</h2>
            <h3 className="text-xl font-semibold mb-3">4.1 Réservation</h3>
            <p className="mb-4">
              Les réservations peuvent être effectuées via notre application mobile : EcoZem. Vous devez fournir des informations exactes et complètes lors de la réservation.
            </p>
            <h3 className="text-xl font-semibold mb-3">4.2 Responsabilités de l'utilisateur</h3>
            <p className="mb-4">
              L'utilisateur s'engage également à fournir des informations précises lors de la réservation, à se présenter à l'heure et au lieu convenus pour la prise en charge et respecter les règles de conduite et les consignes données par nos (Conducteurs).
            </p>
            <h3 className="text-xl font-semibold mb-3">4.3 Utilisations acceptables</h3>
            <p className="mb-4">
              L'utilisateur s'engage à utiliser les services de manière légale et conforme à leur destination. Toute tentative de nuire au fonctionnement du site ou des services est interdite.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Droits et responsabilités de Ecozem</h2>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Disponibilité des services : Ecozem s'efforce de maintenir le site accessible 24 h /24, mais ne peut garantir une disponibilité continue. Des interruptions temporaires peuvent survenir pour maintenance.</li>
              <li className="mb-2">Modification des services : Ecozem se réserve le droit de modifier, suspendre ou arrêter certains services à tout moment sans préavis.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Limitation de responsabilité</h2>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Exactitude des informations : bien que Ecozem veille à la précision des informations fournies sur le site, elle ne peut garantir leur exactitude, exhaustivité ou actualité.</li>
              <li className="mb-2">Responsabilité : Ecozem n'est pas responsable des dommages directs ou indirects pouvant résulter de l'utilisation du site ou des services, y compris la perte de données.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Tarifs et Paiement</h2>
            <h3 className="text-xl font-semibold mb-3">7.1 Tarification</h3>
            <p className="mb-4">
              Les tarifs pour les services sont indiqués sur notre site internet et peuvent varier en fonction de la distance, du type de service et des éventuelles options supplémentaires. Tous les tarifs sont exprimés en francs CFA.
            </p>
            <h3 className="text-xl font-semibold mb-3">7.2 Modes de Paiement</h3>
            <p className="mb-4">
              Les paiements sont effectués en ligne via notre application mobile. Le paiement complet est requis pour confirmer la réservation.
            </p>
            <h3 className="text-xl font-semibold mb-3">7.3 Facturation</h3>
            <p className="mb-4">
              Une facture sera envoyée à l'utilisateur après la prestation de service, détaillant le montant total payé, y compris les frais supplémentaires éventuels.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Protection des Données</h2>
            <h3 className="text-xl font-semibold mb-3">8.1 Collecte et Utilisation des Données Personnelles</h3>
            <p className="mb-4">
              Nous collectons et utilisons les données personnelles uniquement dans le cadre de la gestion des réservations et du service client. Nous nous engageons à ne pas partager ces données avec des tiers sans consentement préalable, sauf si la loi l'exige.
            </p>
            <h3 className="text-xl font-semibold mb-3">8.2 Sécurité des Données</h3>
            <p className="mb-4">
              Nous mettons en place des mesures de sécurité appropriées pour protéger les données personnelles contre tout accès non autorisé, perte ou divulgation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Propriété Intellectuelle</h2>
            <h3 className="text-xl font-semibold mb-3">9.1 Propriété des Contenus</h3>
            <p className="mb-4">
              Tous les contenus sur notre site internet, y compris les images, textes et logos, sont protégés par des droits de propriété intellectuelle et appartiennent à Ecozem.
            </p>
            <h3 className="text-xl font-semibold mb-3">9.2 Utilisation des Contenus</h3>
            <p className="mb-4">
              Aucune reproduction ou utilisation des contenus protégés n'est autorisée sans notre accord préalable écrit.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Modifications des CGU</h2>
            <p className="mb-4">
              Nous nous réservons le droit de modifier les CGU à tout moment. Les modifications seront publiées sur notre site internet et entreront en vigueur dès leur publication. L'utilisation continue du site après publication des modifications constitue une acceptation des nouvelles CGU.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Résiliation</h2>
            <h3 className="text-xl font-semibold mb-3">11.1 Conditions de Résiliation</h3>
            <p className="mb-4">
              Nous nous réservons le droit de suspendre ou de résilier l'accès aux services en cas de non-respect des CGU par l'utilisateur. En cas de résiliation, l'utilisateur sera informé par email.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Loi Applicable et Juridiction</h2>
            <h3 className="text-xl font-semibold mb-3">12.1 Loi Applicable</h3>
            <p className="mb-4">Les présentes CGU sont régies par le droit béninois.</p>
            <h3 className="text-xl font-semibold mb-3">12.2 Juridiction Compétente</h3>
            <p className="mb-4">
              Tout litige relatif à l'interprétation ou à l'exécution des présentes CGU sera soumis aux tribunaux compétents de Cotonou.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Dispositions Générales</h2>
            <h3 className="text-xl font-semibold mb-3">13.1 Clause de Divisibilité</h3>
            <p className="mb-4">
              Si une disposition des CGU est jugée invalide ou inapplicable, les autres dispositions resteront pleinement en vigueur.
            </p>
            <h3 className="text-xl font-semibold mb-3">13.2 Force Majeure</h3>
            <p className="mb-4">
              Nous ne pourrons être tenus responsables en cas de manquement à nos obligations en raison d'un événement de force majeure (ex. : catastrophe naturelle, grève, etc.).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">14. Contact</h2>
            <p className="mb-4">
              Pour toute question ou réclamation relative aux CGU, veuillez nous contacter par mail : Contact@ecozem.bj
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CGU;
