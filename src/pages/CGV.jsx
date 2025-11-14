import React from "react";
import Navbar from "../components/Header/Navbar";
import Footer from "../components/Footer/Footer";

const CGV = () => {
  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-10 text-surface">
        <h1 className="text-3xl font-bold mb-6 text-center">Conditions Générales de Vente (CGV)</h1>
        
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="mb-4">
              Les présentes conditions générales de vente (CGV) ont pour objet de définir les termes et conditions dans lesquels la société Ecozem, entreprise béninoise spécialisée dans le transport urbain écologique, propose ses services de transport aux utilisateurs de son application mobile ou de son site internet.
            </p>
            <p className="mb-4">
              En acceptant un devis ou en passant une commande, le client accepte sans réserve les présentes CGV.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Définitions des termes clés</h2>
            <p className="mb-4">Pour les besoins des présentes CGV, les termes suivants sont définis comme suit :</p>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Entreprise : Ecozem, entreprise de services de transport urbain écologique du tourisme.</li>
              <li className="mb-2">Service : désigne le service de transport urbain écologique et du tourisme fourni par Ecozem.</li>
              <li className="mb-2">Client : toute personne physique ou morale qui passe une commande ou réserve un service auprès de Ecozem.</li>
              <li className="mb-2">Réservation : engagement formel du client pour la fourniture d'un service de transport à une date et une heure spécifique.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Services proposés</h2>
            <p className="mb-4">
              Ecozem propose un service de transport urbain écologique et du tourisme. Les services proposés sont définis dans les détails suivants :
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Transport urbain : Ecozem propose un service de transport urbain écologique pour les utilisateurs de son application mobile ou de son site internet.</li>
              <li className="mb-2">Tourisme : Ecozem propose un service de tourisme pour les utilisateurs de son application mobile ou de son site internet.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Prix et conditions de paiement</h2>
            <p className="mb-4">
              Les prix des services proposés par Ecozem sont indiqués sur le site ou l'application mobile de la société. Les conditions de paiement sont les suivantes :
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li className="mb-2">Paiement en ligne : Les utilisateurs peuvent payer en ligne via le site ou l'application mobile de la société.</li>
              <li className="mb-2">Paiement par virement bancaire : Les utilisateurs peuvent payer par virement bancaire à l'adresse suivante : Ecozem, 123 Avenue de la République, 54321, Bénin.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Livraison</h2>
            <p className="mb-4">
              Les services proposés par Ecozem sont livrés à l'adresse indiquée par le client lors de la réservation. Les délais de livraison sont indiqués sur le site ou l'application mobile de la société.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Retours</h2>
            <p className="mb-4">
              Les utilisateurs peuvent retourner les produits livrés par Ecozem dans les 14 jours suivant la livraison. Les retours doivent être effectués dans les conditions indiquées sur le site ou l'application mobile de la société.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Responsabilité</h2>
            <p className="mb-4">
              Ecozem ne saurait être tenu responsable des dommages ou pertes causés par le service de transport ou du tourisme fourni par la société.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Modification des CGV</h2>
            <p className="mb-4">
              Ecozem se réserve le droit de modifier les présentes CGV à tout moment. Les modifications seront publiées sur le site ou l'application mobile de la société.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Dispute</h2>
            <p className="mb-4">
              En cas de dispute, les utilisateurs peuvent contacter Ecozem via le formulaire de contact disponible sur le site ou par email à : Contact@ecozem.com
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Confidentialité</h2>
            <p className="mb-4">
              Ecozem respecte la confidentialité des informations personnelles des utilisateurs. Les informations personnelles des utilisateurs sont utilisées uniquement pour le service de transport ou du tourisme fourni par la société.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Propriété intellectuelle</h2>
            <p className="mb-4">
              Les services proposés par Ecozem sont protégés par la loi sur la propriété intellectuelle. Les utilisateurs ne peuvent pas reproduire, modifier, distribuer ou utiliser les services proposés par Ecozem sans l'autorisation écrite de la société.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Responsabilité des fournisseurs</h2>
            <p className="mb-4">
              Ecozem ne saurait être tenu responsable des dommages ou pertes causés par les fournisseurs de services de transport ou de tourisme fournis par la société.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Responsabilité des utilisateurs</h2>
            <p className="mb-4">
              Les utilisateurs sont responsables de la conformité des informations fournies lors de la réservation et de la bonne utilisation des services proposés par Ecozem.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Contact</h2>
            <p className="mb-4">
              Pour toute question ou réclamation concernant les CGV, les utilisateurs peuvent contacter Ecozem via le formulaire de contact disponible sur le site ou par email à : Contact@ecozem.com
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CGV;
