export const projects = [
  {
    title: 'DocOps',
    featured: true,
    categories: ['Generative AI'],
    summary: 'I built a LangGraph RAG assistant and a read-only MCP server with four tools for Docker and FastAPI documentation. Hybrid retrieval raised Hit@1 from 77.27% to 86.36% on the development set.',
    tools: 'Python · LangGraph · MCP · Gemini · ChromaDB · BM25',
    flow: ['276 pages', '775 passages', 'Hybrid search', 'Chat or MCP'],
    repository: 'https://github.com/imadiss/docops-rag'
  },
  {
    title: 'InduSense',
    featured: true,
    categories: ['Data engineering', 'Data analysis'],
    label: 'IoT lakehouse · Data engineering',
    summary: 'InduSense combines a streaming lakehouse and Power BI dashboards across five simulated industrial sites. Isolation Forest flags anomalies and a random forest classifier identifies critical readings.',
    tools: 'PySpark · Delta Lake · Power BI · scikit-learn',
    flow: ['JSON streams', 'PySpark validation', 'Delta Lake', 'Power BI & ML']
  },
  {
    title: 'Multilingual Reviews',
    categories: ['NLP', 'Data analysis'],
    summary: 'I compared five text representations for sentiment analysis and tested how sentiment, topic and similarity affect review recommendations in English, French and Darija.',
    tools: 'Sentence-Transformers · BERTopic · scikit-learn · MLflow',
    flow: ['Customer reviews', 'Language detection', 'Sentiment & topics', 'Review ranking'],
    detail: 'I compared language-specific preprocessing, including a Darija stopword list I built, with minimal cleaning for embeddings. I measured vocabulary changes and compared bag of words, TF-IDF, Word2Vec, FastText and Sentence-Transformers across two corpora.',
    more: 'I tuned logistic regression, SVM and MLP classifiers with stratified cross-validation and GridSearchCV, tracking experiments in MLflow. I compared LDA and BERTopic for topic discovery, then removed ranking signals one at a time to measure their contribution to review recommendations.'
  },
  {
    title: 'Mini-SGBD',
    categories: ['Software engineering', 'Data engineering'],
    summary: 'I built a Java query engine with buffered disk scans, a hash index and indexed joins. On a sparse workload, indexing cut right-side tuple reads from 1,000,000 to 2,500.',
    tools: 'Java · RandomAccessFile · ByteBuffer · HashMap',
    flow: ['Binary table', 'Block scan', 'Hash index', 'Indexed join'],
    featured: true,
    label: 'Database systems · INSA Centre Val de Loire'
  },
  {
    title: 'CROUS Alerts',
    categories: ['Software engineering'],
    summary: 'I automated my student housing search with a Python monitor that checks multiple CROUS result pages and emails only newly listed properties.',
    tools: 'Python · requests · BeautifulSoup · JSON · SMTP',
    flow: ['Housing listings', 'Deduplication', 'History check', 'Email alert'],
    detail: 'The scheduler polls each search page independently, removes duplicates and compares listings against a persistent JSON history. Only unseen listings trigger an email through Gmail SMTP.',
    more: 'I added request timeouts, exponential backoff and recovery after Wi-Fi interruptions. A failed page can be retried without stopping the other searches.'
  },
  {
    title: 'Toxic Comment Detection',
    repository: 'https://github.com/imadiss/harmful-insult-detection',
    categories: ['NLP', 'Machine learning'],
    summary: 'I compared CatBoost and logistic regression across six overlapping toxicity labels. CatBoost led on exact matches, while logistic regression caught more positive labels.',
    tools: 'CatBoost · scikit-learn · MiniLM',
    flow: ['Comments', 'MiniLM embeddings', 'Binary classifiers', 'Six labels'],
    detail: 'I cleaned Wikipedia-style comments and encoded them with all-MiniLM-L12-v2. A one-vs-rest classifier makes six independent decisions so a comment can receive several labels.',
    more: 'CatBoost achieved 84% exact match accuracy versus 81% for logistic regression. Micro recall reversed the ranking at 84% versus 90%. The preferred model depends on whether the priority is getting every label right on a comment or missing fewer individual labels.'
  },
  {
    title: 'Distributed RAG',
    categories: ['Generative AI', 'Data engineering'],
    summary: 'I decoupled PDF ingestion from search with Kafka consumers and built a hybrid retrieval pipeline with rank fusion, cross-encoder reranking and a Redis cache.',
    tools: 'Kafka · ChromaDB · BM25 · Redis',
    flow: ['PDF events', 'Kafka workers', 'BM25 + ChromaDB', 'Reranked evidence'],
    detail: 'Workers extract text, split documents into passages and update both the vector and keyword indexes. Successful processing commits the Kafka offset. Malformed events are skipped explicitly so they cannot stall the queue indefinitely.',
    more: 'On a Redis cache miss, reciprocal rank fusion combines BM25 and ChromaDB rankings without requiring their scores to use the same scale. A cross-encoder reranks the candidates. Redis stores the resulting passages, and a language model uses numbered sources to generate cited answers.'
  },
  {
    title: 'Darija Summarization',
    categories: ['NLP', 'Generative AI'],
    summary: 'A Moroccan Darija summarization pipeline combines Gemini-assisted correction, three extractive methods and manual annotation across 3,700 records.',
    tools: 'Hugging Face · PyTorch · Gemini · Label Studio · MLflow',
    flow: ['Corpus audit', 'Darija correction', 'Human annotation', 'Seq2seq training'],
    detail: 'The pipeline merges two datasets, removes duplicates and preserves original articles, corrected text, summaries, length classes and compression ratios in a 38-column corpus. Manual review in Label Studio checks whether Gemini corrections change the original meaning.',
    label: 'NLP · ENSA Khouribga',
    more: 'TextRank, LSA and Lead-K generated extractive summaries from the corrected articles. More than 97% of examples met the target compression range of 10–30%. I also fine-tuned Transformer models for abstractive summarization using Hugging Face and PyTorch.'
  },
  {
    title: 'Credit Card Fraud',
    repository: 'https://github.com/imadiss/credit-card-fraud-detection',
    categories: ['Machine learning'],
    summary: 'XGBoost detected 85 of 98 fraudulent transactions on the test set. I built a Streamlit app for reviewing risk scores on individual transactions or CSV batches.',
    tools: 'XGBoost · SMOTE · MLflow · Streamlit · Plotly',
    flow: ['Manual or CSV input', 'Transaction features', 'Fraud scoring', 'Three risk levels'],
    detail: 'I compared logistic regression, random forest and XGBoost on highly imbalanced data and used SMOTE to oversample the minority class. I inspected feature importance and evaluated precision, recall, F1 and ROC AUC.',
    more: 'XGBoost reached 0.98 ROC AUC and 70% F1. It missed 13 fraud cases and flagged 59 legitimate transactions, yielding 87% recall and 59% precision. The app lets reviewers adjust the alert threshold and inspect three risk levels.'
  },
  {
    title: 'Masked Face Recognition',
    categories: ['Computer vision', 'Machine learning'],
    summary: 'I built a PyTorch CNN with CBAM attention to match masked and unmasked faces against enrolled identities.',
    tools: 'PyTorch · CNN · CBAM',
    flow: ['Face image', 'CNN with attention', 'Face embedding', 'Gallery match'],
    detail: 'The network uses a convolutional block attention module (CBAM) to weight feature channels and spatial regions. It produces an embedding for each face so the same matching pipeline can process both masked and unmasked images.',
    more: 'The final step compares the embedding with the enrolled gallery to identify the person even when a mask obscures facial features.'
  },
  {
    title: 'AI Sales Platform',
    repository: 'https://github.com/imadiss/Sales-Platform-JEE',
    categories: ['Software engineering', 'Machine learning'],
    summary: 'I connected a Spring Boot sales application to two FastAPI services for semantic product search and best-seller prediction.',
    tools: 'Spring Boot · FastAPI · React · MySQL · MiniLM · JWT',
    flow: ['React & MUI', 'Spring Boot', 'FastAPI', 'Search & prediction'],
    detail: 'Spring Boot handles products and transactions in MySQL with JWT authentication. The React and Material UI frontend presents sales analytics. Two FastAPI endpoints separate machine learning inference from the business application.',
    more: 'The search endpoint encodes product text and queries with all-MiniLM-L6-v2 and ranks products by cosine similarity. The prediction endpoint applies a saved category encoder and classifier to estimate whether a product will become a best seller.'
  },
  {
    title: 'Cyber Crisis Lab',
    categories: ['Cybersecurity'],
    label: 'Cybersecurity · Team project',
    status: 'In progress',
    summary: 'Our team is building a six-machine incident response lab on Proxmox, with default-deny network segmentation and ELK alerts for simulated incidents.',
    tools: 'Proxmox · Ludus · Ansible · OpenAEV · ELK',
    flow: ['Ludus & Ansible', 'Three network zones', 'Incident simulation', 'ELK alerts'],
    detail: 'We use Ludus and reusable Ansible roles to reproduce the infrastructure across three network zones. The DMZ, user LAN and server network are separated by inter-VLAN filtering that denies traffic by default.',
    more: 'Our validation work covers isolation between zones and behavior during simulated outages. We also use OpenAEV scenarios to test whether ELK alerts surface the expected events.'
  },
  {
    title: 'ENSA Timetables',
    categories: ['Software engineering'],
    label: 'Software engineering · ENSA Khouribga · 2024–2025',
    summary: 'I built a Laravel scheduling platform that checks instructor and room availability, publishes weekly class timetables and exports them to PDF.',
    tools: 'Laravel · Blade · MySQL · Dompdf',
    flow: ['Session details', 'Conflict checks', 'MySQL schedule', 'Blade grid or PDF']
  },
  {
    title: 'Atlas Eleven',
    categories: ['Software engineering'],
    label: 'Software engineering · ENSA Khouribga',
    summary: 'Atlas Eleven calculates football standings from match scores, compares head-to-head results and manages ticket reservations with time-based cancellation rules.',
    tools: 'Python · Django · MySQL · SQL aggregation',
    flow: ['Upcoming fixtures', 'Ticket category', 'Availability check', 'Reservation']
  },
  {
    title: 'Distributed Hadoop Cluster',
    categories: ['Data engineering', 'Data analysis'],
    label: 'Data engineering · Team project',
    summary: 'We deployed Hadoop 3.4.3 across three Ubuntu virtual machines and ran Python MapReduce jobs on MovieLens ratings and Tag Genome relevance scores.',
    tools: 'HDFS · YARN · MapReduce · Hadoop Streaming · Python',
    flow: ['CSV & JSON', 'HDFS replication', 'YARN + MapReduce', 'Per-film results']
  },
  {
    title: 'Age & Gender Detection',
    categories: ['Computer vision', 'Machine learning'],
    summary: 'I built a facial image pipeline with OpenCV and a TensorFlow CNN. On validation data, gender classification reached about 91% accuracy and age estimates had an 11-year mean absolute error.',
    tools: 'TensorFlow · OpenCV · CNN · pandas',
    flow: ['Input image', 'Face detection', 'Normalization', 'CNN predictions'],
    detail: 'I used OpenCV to locate faces and normalize the inputs before passing them to a convolutional neural network. I evaluated the two outputs separately because a category label and a numerical estimate require different measures of error.',
    more: 'For the dataset’s gender labels, I measured the share of correct classifications. For age, I measured the average absolute gap in years between the estimate and the reference. The size of that gap highlights the uncertainty of estimating age from appearance.'
  },
  {
    title: 'Sentiment Analysis Web App',
    categories: ['NLP', 'Software engineering', 'Machine learning'],
    summary: 'I built a Django application that classifies submitted text in real time and collects user feedback on the predicted sentiment.',
    tools: 'Django · scikit-learn · TF-IDF · PostgreSQL',
    flow: ['Text submission', 'TF-IDF vectors', 'Sentiment model', 'User feedback'],
    detail: 'The application turns text into a sparse TF-IDF vector, weighting terms by their frequency in the input and their rarity across the training corpus. A scikit-learn classifier uses that representation to predict sentiment.',
    more: 'I connected the model to a Django and PostgreSQL application with an HTML and CSS interface. Users can review the result and provide feedback, giving me examples to examine when improving the classifier.'
  },
  {
    title: 'Heart Attack Risk Analysis',
    repository: 'https://github.com/imadiss/heart-attack-risk-analysis',
    categories: ['Data analysis'],
    label: 'Statistical analysis · Supervised by Prof. H. Ait Mait',
    summary: 'I analyzed 1,319 patient records across 11 variables, including blood pressure and cardiac biomarkers. I used Plotly to visualize correlations and risk groups.',
    tools: 'pandas · SciPy · Plotly · Matplotlib',
    flow: ['Clinical records', 'Data quality checks', 'Statistical tests', 'Plotly charts']
  }
]

export const categories = ['Featured', 'All', 'Generative AI', 'NLP', 'Machine learning',
  'Computer vision', 'Data engineering', 'Data analysis', 'Software engineering', 'Cybersecurity']
