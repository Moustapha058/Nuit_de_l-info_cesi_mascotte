# Lumi — Guide Muséal & Mascotte Contextuelle

## Défi CESI — Mascotte

### Concept de la mascotte
**Lumi** est une mascotte originale 100 % SVG conçue comme un guide intelligent pour le *Musée des Réussites de l'Humanité (2006–2046)*. Elle **connaît le contexte** en temps réel (salle consultée, époque filtrée, langue `FR`/`EN`/`AR` en RTL, état des formulaires), **aide pour de vrai** en un clic (correction/pré-remplissage d'archives, synthèse IA avec repli local) et **sait se taire** dès qu'on le lui demande.

### Situations déclenchantes à tester (reproduction rapide)
1. **Changement de salle ou de filtre d'époque :** Cliquez sur le filtre **« Toutes les salles »** ou sélectionnez une salle spécifique (*Patrimoine 2006* / *Futur 2046*) — Lumi adapte instantanément son discours et son expression à la salle affichée.
2. **Erreur de validation dans un formulaire (aide concrète en 1 clic) :** Ouvrez le formulaire d'archive, laissez un champ obligatoire vide et validez — Lumi détecte l'anomalie et propose un bouton pour **corriger/compléter automatiquement le formulaire**.
3. **Inactivité prolongée sur la page :** Restez quelques secondes sans interagir en mode actif — Lumi suggère une piste d'exploration pertinente selon la section consultée, sans bloquer l'écran.
4. **Changement de langue (`FR` / `EN` / `AR`) :** Basculez le sélecteur de langue dans l'en-tête — Lumi change immédiatement sa langue, ses suggestions d'actions et son sens de lecture (RTL en arabe).

### Régler ou couper l'intrusion (et activer le bonus)
- **Couper ou moduler l'intrusion :** Dans le **panneau de contrôle de Lumi** (à côté de la mascotte), cliquez sur **« Mode Muet »** pour couper les sons, passez le niveau d'assistance sur **« Discret »** ou **« En veille / Silencieux »** pour stopper les interventions spontanées, ou fermez la bulle d'un clic (Lumi ne se réactive qu'à votre demande explicite).
- **Activer le bonus :** Cliquez sur **« Générer une synthèse / Pré-remplir une archive »** dans les actions rapides de Lumi (ou activez l'aperçu **2046**) pour déclencher l'assistance avancée par IA (avec repli local hors-ligne), doublée d'une accessibilité complète au clavier et compatible `prefers-reduced-motion`.