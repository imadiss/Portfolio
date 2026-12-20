// The English title is the stable key. Links, artwork and filter membership stay in catalog.js.
export const frenchProjects = {
  DocOps: {
    summary: 'J’ai développé un assistant RAG avec LangGraph et un serveur MCP proposant quatre outils en lecture seule pour Docker et FastAPI. La recherche hybride a porté le Hit@1 de 77,27 % à 86,36 % sur le jeu de développement.',
    flow: ['276 pages', '775 passages', 'Recherche hybride', 'Dialogue ou MCP']
  },
  InduSense: {
    label: 'Lakehouse IoT · Ingénierie des données',
    summary: 'InduSense traite en continu les données de cinq sites industriels simulés. Power BI permet de suivre les mesures, Isolation Forest détecte les anomalies et une forêt aléatoire identifie les mesures critiques.',
    flow: ['Flux JSON', 'Validation PySpark', 'Delta Lake', 'Power BI et ML']
  },
  'Multilingual Reviews': {
    title: 'Avis clients multilingues',
    summary: 'J’ai comparé cinq représentations de textes pour analyser le sentiment et mesuré l’effet du thème, du sentiment et de la similarité sur la recommandation d’avis en anglais, français et darija.',
    flow: ['Avis clients', 'Détection de langue', 'Sentiment et thèmes', 'Classement des avis'],
    detail: 'J’ai comparé un traitement adapté à chaque langue, avec une liste de mots vides créée pour la darija, à un nettoyage minimal pour les plongements vectoriels. Sur deux corpus, j’ai mesuré les variations du vocabulaire et comparé sacs de mots, TF-IDF, Word2Vec, FastText et Sentence-Transformers.',
    more: 'J’ai optimisé une régression logistique, un SVM et un réseau de neurones avec GridSearchCV et une validation croisée stratifiée, puis suivi les essais dans MLflow. J’ai comparé LDA et BERTopic pour identifier les thèmes et retiré chaque critère à tour de rôle pour mesurer sa contribution au classement.'
  },
  'Mini-SGBD': {
    label: 'Systèmes de bases de données · INSA Centre Val de Loire',
    summary: 'J’ai développé un moteur de requêtes Java avec lecture par blocs, index par hachage et jointure indexée. Sur un test avec peu de correspondances, l’index a réduit les lectures de la table droite de 1 000 000 à 2 500 tuples.',
    flow: ['Table binaire', 'Lecture par blocs', 'Index par hachage', 'Jointure indexée']
  },
  'CROUS Alerts': {
    title: 'Alertes CROUS',
    summary: 'Pour ma recherche de logement étudiant, j’ai automatisé la consultation de plusieurs pages du CROUS. Le programme m’envoie uniquement les nouvelles annonces par e-mail.',
    flow: ['Annonces', 'Déduplication', 'Historique JSON', 'Alerte e-mail'],
    detail: 'Le programme interroge chaque page séparément, élimine les doublons et compare les annonces à un historique JSON persistant. Seules les annonces inédites déclenchent un envoi via le serveur SMTP de Gmail.',
    more: 'J’ai ajouté des délais d’attente, des relances à délai exponentiel et une reprise automatique après une coupure Wi-Fi. Une page en erreur ne bloque pas les autres recherches.'
  },
  'Toxic Comment Detection': {
    title: 'Détection de commentaires toxiques',
    summary: 'J’ai comparé CatBoost et la régression logistique pour six catégories de toxicité cumulables. CatBoost obtient la meilleure exactitude stricte, la régression logistique le meilleur rappel.',
    flow: ['Commentaires', 'Encodage MiniLM', 'Classifieurs binaires', 'Six étiquettes'],
    detail: 'J’ai nettoyé des commentaires de type Wikipédia et utilisé all-MiniLM-L12-v2 pour les encoder. La stratégie un contre tous produit six décisions indépendantes, ce qui permet d’attribuer plusieurs étiquettes à un commentaire.',
    more: 'CatBoost atteint 84 % d’exactitude stricte contre 81 % pour la régression logistique. Le rappel micro inverse le classement, avec 84 % contre 90 %. Le choix dépend de la priorité donnée à la combinaison exacte des étiquettes ou à la réduction des omissions.'
  },
  'Distributed RAG': {
    title: 'RAG distribué',
    summary: 'J’ai séparé l’ingestion des PDF de la recherche grâce à Kafka et développé une recherche hybride avec fusion des classements, réordonnancement par cross-encoder et cache Redis.',
    flow: ['Dépôt des PDF', 'Traitement Kafka', 'BM25 et ChromaDB', 'Passages reclassés'],
    detail: 'Les consommateurs extraient le texte, le découpent en passages et mettent à jour les index vectoriel et lexical. Ils valident la position Kafka après traitement et écartent explicitement les messages mal formés pour éviter les blocages.',
    more: 'En cas d’absence dans le cache Redis, la méthode RRF fusionne les classements BM25 et ChromaDB sans imposer une échelle de scores commune. Un cross-encoder reclasse les passages, Redis les conserve et un modèle de langage rédige une réponse avec des sources numérotées.'
  },
  'Darija Summarization': {
    title: 'Résumé automatique en darija',
    label: 'NLP · ENSA Khouribga',
    summary: 'La préparation de 3 700 exemples en darija marocaine associe correction assistée par Gemini, trois méthodes de résumé extractif et annotation manuelle.',
    flow: ['Audit des données', 'Correction en darija', 'Annotation humaine', 'Entraînement seq2seq'],
    detail: 'Le traitement fusionne deux jeux de données, élimine les doublons et conserve les articles, corrections, résumés, classes de longueur et taux de compression dans 38 colonnes. Une relecture dans Label Studio permet de vérifier que Gemini a conservé le sens initial.',
    more: 'TextRank, LSA et Lead-K produisent des résumés extractifs à partir des articles corrigés. Plus de 97 % des exemples respectent le taux de compression visé de 10 à 30 %. J’ai aussi affiné des modèles Transformer avec Hugging Face et PyTorch pour le résumé abstractif.'
  },
  'Credit Card Fraud': {
    title: 'Fraude à la carte bancaire',
    summary: 'XGBoost a détecté 85 fraudes sur les 98 du jeu de test. J’ai développé une application Streamlit pour examiner le risque transaction par transaction ou par import CSV.',
    flow: ['Saisie ou CSV', 'Variables de transaction', 'Score de fraude', 'Trois niveaux de risque'],
    detail: 'J’ai comparé la régression logistique, les forêts aléatoires et XGBoost sur des données très déséquilibrées. J’ai utilisé SMOTE pour suréchantillonner la classe minoritaire, étudié l’importance des variables et évalué la précision, le rappel, le F1 et l’AUC-ROC.',
    more: 'XGBoost obtient une AUC-ROC de 0,98 et un F1 de 70 %. Avec 13 fraudes manquées et 59 fausses alertes, le rappel atteint 87 % et la précision 59 %. L’application permet de régler le seuil d’alerte et de consulter trois niveaux de risque.'
  },
  'Masked Face Recognition': {
    title: 'Reconnaissance de visages masqués',
    summary: 'J’ai conçu un CNN avec attention CBAM sous PyTorch pour comparer des visages masqués ou non à une base de personnes enregistrées.',
    flow: ['Image du visage', 'CNN avec attention', 'Vecteur facial', 'Correspondance'],
    detail: 'Le module CBAM pondère les canaux et les régions spatiales des cartes de caractéristiques. Le réseau produit une représentation vectorielle pour chaque visage et applique le même traitement aux images avec et sans masque.',
    more: 'La dernière étape compare le vecteur obtenu à ceux de la galerie pour identifier la personne malgré l’occultation d’une partie du visage.'
  },
  'AI Sales Platform': {
    title: 'Gestion des ventes et IA',
    summary: 'J’ai relié une application de gestion des ventes sous Spring Boot à deux services FastAPI pour rechercher des produits par le sens et prédire les meilleures ventes.',
    flow: ['Interface React', 'API Spring Boot', 'Services FastAPI', 'Recherche et prédiction'],
    detail: 'Spring Boot gère les produits et les transactions dans MySQL avec une authentification JWT. L’interface React et Material UI présente les analyses de vente. Deux points d’accès FastAPI séparent les prédictions de la logique métier.',
    more: 'Le moteur de recherche encode les produits et la requête avec all-MiniLM-L6-v2 et classe les résultats par similarité cosinus. Le service de prédiction utilise un encodeur de catégories et un classifieur pour estimer le potentiel de vente d’un produit.'
  },
  'Cyber Crisis Lab': {
    title: 'Gestion de crise cyber',
    label: 'Cybersécurité · Projet en équipe',
    status: 'En cours',
    summary: 'Notre équipe construit une maquette de six machines sous Proxmox pour simuler des incidents, isoler les zones réseau par défaut et tester des alertes ELK.',
    flow: ['Ludus et Ansible', 'Trois zones réseau', 'Simulation d’incidents', 'Alertes ELK'],
    detail: 'Nous utilisons Ludus et des rôles Ansible réutilisables pour reproduire trois zones réseau. Un filtrage inter-VLAN en refus par défaut sépare la DMZ, le réseau des utilisateurs et celui des serveurs.',
    more: 'Nous vérifions l’isolation des zones et le comportement de la maquette lors de pannes simulées. Des scénarios OpenAEV permettent de contrôler que les alertes ELK remontent les événements attendus.'
  },
  'ENSA Timetables': {
    title: 'Emplois du temps ENSA',
    label: 'Génie logiciel · ENSA Khouribga · 2024–2025',
    summary: 'J’ai développé une plateforme Laravel qui vérifie la disponibilité des salles et des enseignants, publie les emplois du temps par classe et les exporte en PDF.',
    flow: ['Séance', 'Contrôle des conflits', 'Planning MySQL', 'Grille Blade ou PDF']
  },
  'Atlas Eleven': {
    label: 'Génie logiciel · ENSA Khouribga',
    summary: 'Atlas Eleven calcule les classements de football à partir des scores, compare les confrontations entre clubs et gère les réservations et les annulations de billets.',
    tools: 'Python · Django · MySQL · Agrégations SQL',
    flow: ['Matchs à venir', 'Catégorie du billet', 'Disponibilité', 'Réservation']
  },
  'Distributed Hadoop Cluster': {
    title: 'Cluster Hadoop distribué',
    label: 'Ingénierie des données · Projet en équipe',
    summary: 'Nous avons déployé Hadoop 3.4.3 sur trois machines virtuelles Ubuntu pour analyser les notes MovieLens et les scores de pertinence Tag Genome avec MapReduce et Python.',
    flow: ['CSV et JSON', 'Réplication HDFS', 'YARN et MapReduce', 'Résultats par film']
  },
  'Age & Gender Detection': {
    title: 'Estimation de l’âge et du genre',
    summary: 'J’ai développé une chaîne de traitement de visages avec OpenCV et un CNN TensorFlow. En validation, l’exactitude atteint environ 91 % pour le genre et l’erreur absolue moyenne est de 11 ans pour l’âge.',
    flow: ['Image', 'Détection du visage', 'Normalisation', 'Prédictions du CNN'],
    detail: 'OpenCV localise les visages et normalise les entrées avant leur passage dans le réseau convolutif. J’ai évalué séparément la classification et l’estimation numérique, car les erreurs se mesurent différemment.',
    more: 'Pour le genre, j’ai mesuré la proportion de réponses conformes aux étiquettes du jeu de données. Pour l’âge, j’ai calculé l’écart absolu moyen en années. Son ampleur illustre l’incertitude d’une estimation fondée sur l’apparence.'
  },
  'Sentiment Analysis Web App': {
    title: 'Application d’analyse de sentiment',
    summary: 'J’ai développé une application Django qui analyse le sentiment d’un texte en temps réel et recueille les retours des utilisateurs sur les prédictions.',
    flow: ['Saisie du texte', 'Vecteurs TF-IDF', 'Classification', 'Retour utilisateur'],
    detail: 'La représentation TF-IDF pondère les termes selon leur fréquence dans le texte et leur rareté dans le corpus d’entraînement. Un classifieur scikit-learn exploite ce vecteur pour prédire le sentiment.',
    more: 'J’ai intégré le modèle à une application Django et PostgreSQL avec une interface HTML et CSS. Les utilisateurs peuvent évaluer le résultat et fournir des exemples utiles pour améliorer le classifieur.'
  },
  'Heart Attack Risk Analysis': {
    title: 'Facteurs de risque de crise cardiaque',
    label: 'Analyse statistique · Encadrement du Pr H. Ait Mait',
    summary: 'J’ai étudié 1 319 dossiers et 11 variables, dont la pression artérielle et les biomarqueurs cardiaques. J’ai visualisé les corrélations et les groupes de risque dans Plotly.',
    flow: ['Données cliniques', 'Contrôle qualité', 'Tests statistiques', 'Graphiques Plotly']
  }
}
