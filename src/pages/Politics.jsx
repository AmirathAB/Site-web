import React from "react";
import Navbar from "../components/Header/Navbar";
import Footer from "../components/Footer/Footer";

const Politics = () => {
  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-10 text-surface">
        <h1 className="text-3xl font-bold mb-6 text-center">LA POLITIQUE DE CONFIDENTIALITE D'ECOZEM</h1>
        
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="mb-4">
              Ecozem, société spécialisée dans le service des transports urbains écologiques et Tourisme la production d'énergie électrique renouvelable, attache une importance primordiale à la protection de la vie privée de ses clients. La présente politique de confidentialité a pour objectif de vous informer sur les données personnelles que nous collectons, les raisons de cette collecte, la manière dont nous les utilisons et les mesures que nous mettons en œuvre pour assurer leur sécurité.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Données Personnelles Collectées</h2>
            <p className="mb-4">Lors de votre utilisation de notre site internet, nous pouvons être amenés à collecter les catégories de données suivantes :</p>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Données d'identification : Nom, prénom, adresse électronique, numéro de téléphone.</li>
              <li className="mb-2">Données de navigation : Adresse IP, type de navigateur, pages consultées, heures de connexion.</li>
              <li className="mb-2">Données de transaction : Informations relatives à vos achats de services de transport.</li>
              <li className="mb-2">Données de localisation : Si vous utilisez notre application mobile, nous pouvons collecter votre position géographique avec votre consentement.</li>
              <li className="mb-2">Cookies : Identifiants uniques permettant de reconnaître votre appareil et de personnaliser votre expérience utilisateur.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Utilisation des Données Personnelles</h2>
            <p className="mb-4">
              Nous utilisons les données personnelles collectées pour vous fournir un service personnalisé, pour améliorer notre site internet et pour vous informer sur nos offres et nos services. Nous ne partageons pas vos données personnelles avec des tiers sans votre consentement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Sécurité des Données Personnelles</h2>
            <p className="mb-4">
              Nous prenons des mesures de sécurité pour protéger vos données personnelles contre toute utilisation non autorisée. Nous utilisons des technologies de cryptage pour protéger les données en transit et nous mettons en œuvre des mesures de sécurité pour protéger les données stockées.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Durée de Conservation des Données Personnelles</h2>
            <p className="mb-4">
              Nous conservons vos données personnelles pendant une période raisonnable, à moins que vous ne les demandiez explicitement de nous supprimer. Nous supprimons vos données personnelles lorsque nous n'en avons plus besoin pour fournir le service que vous avez demandé.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Droits des Utilisateurs</h2>
            <p className="mb-4">
              Vous avez le droit de connaître les données personnelles que nous collectons, de les modifier ou de les supprimer. Vous avez également le droit de retirer votre consentement à la collecte de vos données personnelles.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Cookies</h2>
            <p className="mb-4">
              Nous utilisons des cookies pour personnaliser votre expérience utilisateur. Vous pouvez désactiver les cookies dans votre navigateur pour empêcher leur utilisation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Loi Applicable</h2>
            <p className="mb-4">
              La présente politique de confidentialité est régie et interprétée conformément à la législation béninoise, notamment la loi n° 2018-20 du 20 juillet 2018 portant protection des personnes physiques à l'égard du traitement des données à caractère personnel. En cas de litige, les tribunaux béninois seront seuls compétents. Pour toute réclamation relative à la protection de vos données personnelles, vous pouvez saisir l'Autorité de protection des données à caractère personnel du Bénin.
            </p>
            <p className="mb-4">
              En utilisant notre site internet, vous acceptez les termes de la présente politique de confidentialité.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Politics;
