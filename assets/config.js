/* POLVA TN — branchement de la page d'abonnement Coach Fi Jibi.
   supabaseUrl : adresse publique du projet Supabase (ex. https://abcdefgh.supabase.co). Rien d'autre :
   la fonction « abonnement » est déployée sans jeton (--no-verify-jwt), et les clés Konnect restent dans ses secrets.
   Tant que supabaseUrl est vide, la page fonctionne en mode démonstration (aucun paiement). */
window.POLVATN_CONFIG = {
  online: true,       // la page de commande est affichée ; seuls les moyens annoncés par le serveur passent
  supabaseUrl: 'https://lvubdrsyilcvswnbxeby.supabase.co',
  route: '/functions/v1/abonnement/creer',   // /moyens est lu à côté : seuls les moyens ouverts s'affichent
  plans: { '1': 59, '3': 149, '12': 490 }   // affichage seulement : le serveur fixe le prix
};
