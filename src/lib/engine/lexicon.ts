/**
 * A small multilingual concept lexicon for university syllabi.
 *
 * Each concept maps surface forms in English, Italian, Romanian, Spanish, French and German
 * (lower-case, without diacritics) to one id, so that "basi di dati", "baze de date" and
 * "databases" meet on the same feature even when no AI translation is available.
 * Coverage is strongest for computer science and engineering, the fields with the most
 * Erasmus mobility from technical universities, with a general layer for maths,
 * economics and research skills.
 */
export interface Concept {
  id: string
  label: string
  forms: string[]
}

export const CONCEPTS: Concept[] = [
  // ── Computing: data ────────────────────────────────────────────────
  { id: 'database', label: 'databases', forms: ['database', 'databases', 'data base', 'basi di dati', 'base di dati', 'baze de date', 'baza de date', 'bazelor de date', 'bazele de date', 'base de datos', 'bases de datos', 'base de donnees', 'bases de donnees', 'datenbank', 'datenbanken', 'dbms', 'sgbd'] },
  { id: 'relational', label: 'relational model', forms: ['relational', 'relazionale', 'relazionali', 'relational model', 'modello relazionale', 'model relational', 'modelul relational', 'relationale', 'relacional', 'relationnel', 'relationnelle', 'relationalen'] },
  { id: 'sql', label: 'SQL', forms: ['sql', 'structured query language', 'query', 'queries', 'interrogazioni', 'interogari', 'interogarilor', 'consultas', 'requetes', 'abfragen'] },
  { id: 'normalization', label: 'normalisation', forms: ['normalization', 'normalisation', 'normal form', 'normal forms', 'normalizzazione', 'forme normali', 'forma normale', 'normalizare', 'normalizarea', 'forme normale', 'formele normale', 'normalizacion', 'normalisierung', 'functional dependencies', 'dipendenze funzionali', 'dependente functionale'] },
  { id: 'transaction', label: 'transactions', forms: ['transaction', 'transactions', 'transazione', 'transazioni', 'tranzactie', 'tranzactii', 'tranzactiilor', 'transaccion', 'transacciones', 'transaktion', 'acid', 'concurrency control', 'controllo della concorrenza', 'controlul concurentei'] },
  { id: 'er_model', label: 'entity-relationship modelling', forms: ['entity relationship', 'entity-relationship', 'er diagram', 'er model', 'modello er', 'entita relazione', 'entitate relatie', 'entitate asociere', 'diagrama er', 'conceptual design', 'progettazione concettuale', 'proiectare conceptuala'] },
  { id: 'nosql', label: 'NoSQL', forms: ['nosql', 'document store', 'key value', 'mongodb'] },
  { id: 'index', label: 'indexing', forms: ['index', 'indexes', 'indexing', 'indici', 'indicizzazione', 'indecsi', 'indexare', 'b tree', 'b+ tree', 'b-tree'] },

  // ── Computing: networks ───────────────────────────────────────────
  { id: 'network', label: 'computer networks', forms: ['computer network', 'computer networks', 'networks', 'network', 'networking', 'reti di calcolatori', 'reti', 'rete', 'retele de calculatoare', 'retele', 'retea', 'retelelor', 'redes', 'reseaux', 'reseau', 'rechnernetze', 'netzwerk'] },
  { id: 'tcpip', label: 'TCP/IP', forms: ['tcp', 'ip', 'tcp ip', 'udp', 'ipv4', 'ipv6', 'internet protocol', 'protocollo ip'] },
  { id: 'protocol', label: 'network protocols', forms: ['protocol', 'protocols', 'protocollo', 'protocolli', 'protocoale', 'protocolul', 'protocolos', 'protocoles', 'protokoll'] },
  { id: 'routing', label: 'routing', forms: ['routing', 'instradamento', 'rutare', 'rutarea', 'encaminamiento', 'routage', 'router', 'routers', 'ospf', 'bgp', 'rip'] },
  { id: 'osi', label: 'OSI / layered model', forms: ['osi', 'iso osi', 'layer', 'layers', 'livelli', 'niveluri', 'capa', 'capas', 'couche', 'couches', 'schicht', 'pila protocollare', 'stiva de protocoale'] },
  { id: 'transport', label: 'transport layer', forms: ['transport layer', 'livello di trasporto', 'nivelul transport', 'congestion control', 'controllo di congestione', 'controlul congestiei', 'flow control', 'controllo di flusso'] },
  { id: 'socket', label: 'socket programming', forms: ['socket', 'sockets', 'socket programming', 'programmazione socket', 'programare cu socketuri', 'socketuri'] },
  { id: 'wireless', label: 'wireless networks', forms: ['wireless', 'wifi', 'wi fi', '802 11', 'senza fili', 'fara fir', 'mobile networks'] },
  { id: 'security', label: 'security', forms: ['security', 'secure', 'sicurezza', 'securitate', 'securitatea', 'seguridad', 'securite', 'sicherheit', 'cybersecurity'] },
  { id: 'cryptography', label: 'cryptography', forms: ['cryptography', 'crittografia', 'criptografie', 'criptografia', 'cryptographie', 'kryptographie', 'encryption', 'cifratura', 'criptare', 'rsa', 'aes', 'public key'] },

  // ── Computing: systems ────────────────────────────────────────────
  { id: 'os', label: 'operating systems', forms: ['operating system', 'operating systems', 'sistemi operativi', 'sistema operativo', 'sisteme de operare', 'sistemul de operare', 'sistemelor de operare', 'sistemas operativos', 'systemes d exploitation', 'systeme d exploitation', 'betriebssysteme', 'betriebssystem', 'kernel'] },
  { id: 'process', label: 'processes and threads', forms: ['processes', 'processi', 'procese', 'procesele', 'thread', 'threads', 'fir de executie', 'fire de executie', 'hilos', 'multithreading'] },
  { id: 'scheduling', label: 'scheduling', forms: ['scheduling', 'scheduler', 'schedulazione', 'planificare', 'planificarea', 'planificacion', 'ordonnancement', 'cpu scheduling'] },
  { id: 'sync', label: 'synchronisation', forms: ['synchronization', 'synchronisation', 'sincronizzazione', 'sincronizare', 'sincronizarea', 'sincronizacion', 'semaphore', 'semaphores', 'semafori', 'semafoare', 'mutex', 'deadlock', 'deadlocks', 'stallo', 'impas', 'interblocare', 'race condition', 'monitors'] },
  { id: 'memory', label: 'memory management', forms: ['memory management', 'memory', 'gestione della memoria', 'memoria', 'memorie', 'memoriei', 'gestiunea memoriei', 'virtual memory', 'memoria virtuale', 'memorie virtuala', 'paging', 'paginazione', 'paginare', 'segmentation', 'segmentazione', 'segmentare', 'speicherverwaltung'] },
  { id: 'filesystem', label: 'file systems', forms: ['file system', 'file systems', 'filesystem', 'sistemi di file', 'sistema di file', 'sisteme de fisiere', 'sistemul de fisiere', 'sistemas de archivos'] },
  { id: 'architecture', label: 'computer architecture', forms: ['computer architecture', 'architettura dei calcolatori', 'architettura degli elaboratori', 'arhitectura calculatoarelor', 'arquitectura de computadores', 'rechnerarchitektur', 'instruction set', 'isa', 'pipeline', 'pipelining'] },
  { id: 'microprocessor', label: 'microprocessors', forms: ['microprocessor', 'microprocessors', 'microprocessore', 'microprocessori', 'microprocesor', 'microprocesoare', 'microprocesoarelor', 'microcontroller', 'microcontrollers', 'microcontrollore', 'microcontrollori', 'microcontroler', 'microcontrolere', 'microcontrolador', '8086', 'x86', 'arm', 'embedded', 'sistemi embedded', 'sisteme incorporate', 'sisteme embedded'] },
  { id: 'assembly', label: 'assembly language', forms: ['assembly', 'assembler', 'linguaggio assembly', 'limbaj de asamblare', 'asamblare', 'ensamblador'] },
  { id: 'io', label: 'input/output and interrupts', forms: ['interrupt', 'interrupts', 'interruzioni', 'interruzione', 'intreruperi', 'intreruperile', 'input output', 'i o', 'ingresso uscita', 'intrare iesire', 'dma', 'bus'] },
  { id: 'digital_logic', label: 'digital logic', forms: ['digital logic', 'logic circuits', 'reti logiche', 'circuiti logici', 'logica digitale', 'circuite logice', 'logica digitala', 'boolean algebra', 'algebra booleana', 'algebra booleana', 'combinational', 'combinatorie', 'combinationale', 'sequential circuits', 'circuiti sequenziali', 'circuite secventiale', 'flip flop', 'fpga', 'vhdl', 'verilog'] },
  { id: 'distributed', label: 'distributed systems', forms: ['distributed system', 'distributed systems', 'distributed', 'sistemi distribuiti', 'distribuiti', 'sisteme distribuite', 'distribuite', 'sistemas distribuidos', 'systemes distribues', 'verteilte systeme', 'consensus', 'replication', 'replicazione', 'replicare'] },
  { id: 'cloud', label: 'cloud computing', forms: ['cloud', 'cloud computing', 'calcolo cloud', 'virtualization', 'virtualizzazione', 'virtualizare', 'container', 'containers', 'docker', 'kubernetes', 'serverless', 'aws', 'microservices', 'microservizi', 'microservicii'] },
  { id: 'parallel', label: 'parallel programming', forms: ['parallel', 'parallelism', 'parallelo', 'parallela', 'parallelismo', 'paralel', 'paralela', 'paralelism', 'concurrent', 'concurrency', 'concorrenza', 'concorrente', 'concurenta', 'concurent', 'gpu', 'cuda', 'openmp', 'mpi'] },

  // ── Computing: software ───────────────────────────────────────────
  { id: 'software_eng', label: 'software engineering', forms: ['software engineering', 'ingegneria del software', 'ingineria programarii', 'ingineria software', 'inginerie software', 'ingenieria de software', 'genie logiciel', 'softwaretechnik'] },
  { id: 'requirements', label: 'requirements', forms: ['requirement', 'requirements', 'requisiti', 'requisito', 'cerinte', 'cerintele', 'cerinta', 'requisitos', 'exigences', 'anforderungen', 'use case', 'use cases', 'casi d uso', 'cazuri de utilizare', 'user stories', 'user story'] },
  { id: 'uml', label: 'UML modelling', forms: ['uml', 'class diagram', 'class diagrams', 'diagrammi delle classi', 'diagrame de clase', 'sequence diagram', 'sequence diagrams', 'diagrammi di sequenza', 'diagrame de secventa', 'modelling', 'modeling', 'modellazione', 'modelare'] },
  { id: 'design_patterns', label: 'design patterns', forms: ['design pattern', 'design patterns', 'pattern di progettazione', 'pattern progettuali', 'sabloane de proiectare', 'sabloanele de proiectare', 'modele de proiectare', 'patrones de diseno', 'patrons de conception', 'entwurfsmuster', 'gof', 'singleton', 'observer', 'factory', 'strategy', 'decorator', 'adapter', 'composite'] },
  { id: 'refactoring', label: 'refactoring', forms: ['refactoring', 'refactor', 'refactorizare', 'refactorizarea', 'refactorizarii', 'rifattorizzazione', 'refactorizacion', 'code smells', 'code smell', 'mirosuri de cod', 'mirosurilor de cod', 'clean code', 'codice pulito', 'cod curat'] },
  { id: 'testing', label: 'software testing', forms: ['testing', 'test di unita', 'test di integrazione', 'unit test', 'unit testing', 'collaudo', 'testare', 'testarea', 'teste', 'pruebas', 'tdd', 'test driven', 'quality assurance', 'qualita del software', 'calitatea software'] },
  { id: 'agile', label: 'agile process', forms: ['agile', 'agili', 'scrum', 'kanban', 'sprint', 'metodologie agile', 'metodologii agile', 'metodologias agiles', 'software process', 'processo software', 'proces software', 'lifecycle', 'ciclo di vita', 'ciclul de viata', 'waterfall', 'a cascata'] },
  { id: 'version_control', label: 'version control', forms: ['version control', 'git', 'github', 'controllo di versione', 'controlul versiunilor', 'continuous integration', 'integrazione continua', 'integrare continua', 'ci cd', 'devops'] },
  { id: 'oop', label: 'object-oriented programming', forms: ['object oriented', 'object-oriented', 'oop', 'orientata agli oggetti', 'orientato agli oggetti', 'programmazione a oggetti', 'orientata pe obiecte', 'orientate pe obiecte', 'programare orientata pe obiecte', 'poo', 'orientada a objetos', 'oriente objet', 'objektorientiert', 'inheritance', 'ereditarieta', 'mostenire', 'polymorphism', 'polimorfismo', 'polimorfism', 'encapsulation', 'incapsulamento', 'incapsulare'] },
  { id: 'programming', label: 'programming', forms: ['programming', 'programmazione', 'programare', 'programarea', 'programacion', 'programmation', 'programmierung', 'coding', 'source code', 'codice', 'cod sursa'] },
  { id: 'java', label: 'Java', forms: ['java', 'jvm'] },
  { id: 'c_lang', label: 'C/C++', forms: ['c++', 'cpp', 'linguaggio c', 'limbajul c', 'ansi c', 'pointers', 'puntatori', 'pointeri'] },
  { id: 'python', label: 'Python', forms: ['python', 'numpy', 'pandas'] },
  { id: 'web', label: 'web development', forms: ['web', 'web application', 'web applications', 'applicazioni web', 'aplicatii web', 'html', 'css', 'javascript', 'typescript', 'http', 'restful', 'api', 'apis', 'frontend', 'backend', 'react'] },
  { id: 'hci', label: 'human-computer interaction', forms: ['human computer interaction', 'hci', 'interazione uomo macchina', 'interactiune om calculator', 'interfata utilizator', 'user interface', 'user interfaces', 'interfaccia utente', 'usability', 'usabilita', 'utilizabilitate', 'ux'] },
  { id: 'compiler', label: 'compilers', forms: ['compiler', 'compilers', 'compilatore', 'compilatori', 'compilator', 'compilatoare', 'compiladores', 'compilateur', 'parsing', 'parser', 'analisi sintattica', 'analiza sintactica', 'lexical analysis', 'lexical analyser', 'lexical analyzer', 'recursive descent', 'analisi lessicale', 'analiza lexicala'] },
  { id: 'regular_lang', label: 'regular languages and finite automata', forms: ['regular languages', 'regular language', 'linguaggi regolari', 'limbaje regulate', 'finite automata', 'finite automaton', 'finite state', 'automi a stati finiti', 'automi finiti', 'automa a stati finiti', 'stati finiti', 'automate finite', 'automatul finit', 'stari finite', 'regular expressions', 'regular expression', 'espressioni regolari', 'expresii regulate', 'nfa', 'dfa', 'nondeterministic finite automata', 'deterministic automata'] },
  { id: 'cfg', label: 'context-free grammars', forms: ['context free grammars', 'context free grammar', 'context free', 'grammatiche libere dal contesto', 'libere dal contesto', 'grammatiche', 'grammatica', 'gramatici independente de context', 'independente de context', 'gramatici', 'grammar', 'grammars', 'pushdown automata', 'pushdown', 'automi a pila', 'automate push down', 'automate cu stiva'] },
  { id: 'formal_lang', label: 'formal languages', forms: ['formal languages', 'formal language', 'linguaggi formali', 'limbaje formale', 'limbajelor formale', 'lenguajes formales', 'langages formels', 'automata', 'automaton', 'automi', 'automa', 'automate', 'automatelor'] },
  { id: 'turing', label: 'Turing machines', forms: ['turing machines', 'turing machine', 'macchine di turing', 'macchina di turing', 'masini turing', 'masina turing', 'turing', 'halting problem', 'problema della fermata', 'problema opririi'] },
  { id: 'computability', label: 'computability and complexity', forms: ['computability', 'calcolabilita', 'calculabilitate', 'decidability', 'decidibilita', 'decidabilitate', 'complexity', 'complessita', 'complexitate', 'complexitatea', 'complejidad', 'complexite', 'np complete', 'np completeness', 'big o', 'asymptotic'] },
  { id: 'paradigms', label: 'programming language concepts', forms: ['programming languages', 'linguaggi di programmazione', 'limbaje de programare', 'functional programming', 'programmazione funzionale', 'programare functionala', 'haskell', 'lambda calculus', 'lambda calcolo', 'calcul lambda', 'type system', 'type systems', 'sistemi di tipi', 'sisteme de tipuri', 'semantics', 'semantica', 'semantici'] },

  // ── Computing: algorithms & AI ───────────────────────────────────
  { id: 'algorithms', label: 'algorithms', forms: ['algorithm', 'algorithms', 'algoritmo', 'algoritmi', 'algoritm', 'algoritmilor', 'algoritmos', 'algorithme', 'algorithmes', 'algorithmen'] },
  { id: 'data_structures', label: 'data structures', forms: ['data structure', 'data structures', 'strutture dati', 'struttura dati', 'structuri de date', 'structurilor de date', 'estructuras de datos', 'structures de donnees', 'datenstrukturen', 'linked list', 'liste', 'stack', 'queue', 'heap', 'hash table', 'hashing', 'tabelle hash', 'tabele de dispersie'] },
  { id: 'graphs', label: 'graphs', forms: ['graph', 'graphs', 'grafo', 'grafi', 'graf', 'grafuri', 'grafurilor', 'grafos', 'graphe', 'graphes', 'shortest path', 'cammini minimi', 'drum minim', 'drumuri minime', 'spanning tree', 'albero ricoprente', 'arbore de acoperire', 'dijkstra', 'bfs', 'dfs'] },
  { id: 'sorting', label: 'sorting and searching', forms: ['sorting', 'ordinamento', 'sortare', 'sortarea', 'ordenacion', 'searching', 'ricerca binaria', 'cautare binara', 'binary search', 'quicksort', 'mergesort'] },
  { id: 'trees', label: 'trees', forms: ['tree', 'trees', 'albero', 'alberi', 'arbore', 'arbori', 'arborilor', 'arboles', 'arbre', 'arbres', 'binary tree', 'bst'] },
  { id: 'dynamic_prog', label: 'algorithm design techniques', forms: ['dynamic programming', 'programmazione dinamica', 'programare dinamica', 'greedy', 'divide and conquer', 'divide et impera', 'backtracking', 'branch and bound'] },
  { id: 'ai', label: 'artificial intelligence', forms: ['artificial intelligence', 'intelligenza artificiale', 'inteligenta artificiala', 'inteligencia artificial', 'intelligence artificielle', 'kunstliche intelligenz', 'search algorithms', 'heuristic', 'euristica', 'euristici', 'knowledge representation', 'rappresentazione della conoscenza', 'reprezentarea cunostintelor', 'agents', 'agenti'] },
  { id: 'ml', label: 'machine learning', forms: ['machine learning', 'apprendimento automatico', 'invatare automata', 'aprendizaje automatico', 'apprentissage automatique', 'maschinelles lernen', 'neural network', 'neural networks', 'reti neurali', 'retele neuronale', 'redes neuronales', 'deep learning', 'classification', 'classificazione', 'clasificare', 'regression', 'regressione', 'regresie', 'clustering', 'supervised', 'unsupervised'] },
  { id: 'nlp', label: 'natural language processing', forms: ['natural language processing', 'nlp', 'elaborazione del linguaggio naturale', 'prelucrarea limbajului natural', 'language models', 'llm', 'llms'] },
  { id: 'vision', label: 'computer vision and image processing', forms: ['computer vision', 'visione artificiale', 'vedere artificiala', 'image processing', 'elaborazione delle immagini', 'prelucrarea imaginilor', 'procesarea imaginilor'] },
  { id: 'data_science', label: 'data analysis', forms: ['data analysis', 'analisi dei dati', 'analiza datelor', 'data mining', 'big data', 'data science', 'visualization', 'visualizzazione', 'vizualizare'] },

  // ── Mathematics ───────────────────────────────────────────────────
  { id: 'calculus', label: 'calculus', forms: ['calculus', 'analisi matematica', 'analiza matematica', 'calculo', 'derivatives', 'derivate', 'derivata', 'derivative', 'integrals', 'integrali', 'integrale', 'integral', 'limits', 'limiti', 'limite', 'series'] },
  { id: 'linear_algebra', label: 'linear algebra', forms: ['linear algebra', 'algebra lineare', 'algebra liniara', 'algebra lineal', 'algebre lineaire', 'lineare algebra', 'matrix', 'matrices', 'matrici', 'matrice', 'eigenvalues', 'autovalori', 'valori proprii', 'vector spaces', 'spazi vettoriali', 'spatii vectoriale'] },
  { id: 'probability', label: 'probability and statistics', forms: ['probability', 'probabilita', 'probabilitati', 'probabilitate', 'probabilidad', 'probabilite', 'wahrscheinlichkeit', 'statistics', 'statistica', 'statistici', 'estadistica', 'statistique', 'statistik', 'random variables', 'variabili aleatorie', 'variabile aleatoare', 'distributions', 'distribuzioni', 'distributii'] },
  { id: 'discrete_math', label: 'discrete mathematics', forms: ['discrete mathematics', 'matematica discreta', 'matematici discrete', 'combinatorics', 'combinatoria', 'combinatorica', 'logic', 'logica', 'predicate logic', 'logica dei predicati', 'logica predicatelor', 'propositional', 'proposizionale', 'propozitionala', 'set theory', 'teoria degli insiemi', 'teoria multimilor', 'induction', 'induzione', 'inductie'] },
  { id: 'numerical', label: 'numerical methods', forms: ['numerical methods', 'metodi numerici', 'metode numerice', 'calcolo numerico', 'calcul numeric', 'metodos numericos', 'methodes numeriques', 'numerical analysis', 'interpolation', 'interpolazione', 'interpolare'] },
  { id: 'optimization', label: 'optimisation', forms: ['optimization', 'optimisation', 'ottimizzazione', 'optimizare', 'optimizacion', 'linear programming', 'programmazione lineare', 'programare liniara', 'operations research', 'ricerca operativa', 'cercetari operationale'] },
  { id: 'signals', label: 'signals and systems', forms: ['signals', 'segnali', 'semnale', 'senales', 'signaux', 'signal processing', 'elaborazione dei segnali', 'prelucrarea semnalelor', 'fourier', 'laplace', 'z transform', 'trasformata', 'transformata', 'filters', 'filtri', 'filtre'] },
  { id: 'control', label: 'control systems', forms: ['control systems', 'controlli automatici', 'sistemi di controllo', 'sisteme de control', 'teoria sistemelor', 'automatic control', 'regolazione', 'reglare', 'pid', 'retroazione', 'reactie inversa', 'stability', 'stabilita', 'stabilitate'] },
  { id: 'electronics', label: 'electronics', forms: ['electronics', 'elettronica', 'electronica', 'electronique', 'elektronik', 'transistor', 'transistors', 'tranzistor', 'tranzistoare', 'amplifier', 'amplificatori', 'amplificatoare', 'circuit', 'circuits', 'circuiti', 'circuite'] },
  { id: 'physics', label: 'physics', forms: ['physics', 'fisica', 'fizica', 'physique', 'physik', 'mechanics', 'meccanica', 'mecanica', 'electromagnetism', 'elettromagnetismo', 'electromagnetism', 'thermodynamics', 'termodinamica'] },

  // ── Business & general ───────────────────────────────────────────
  { id: 'economics', label: 'economics', forms: ['economics', 'economia', 'economie', 'economie politica', 'economique', 'microeconomics', 'microeconomia', 'microeconomie', 'macroeconomics', 'macroeconomia', 'macroeconomie'] },
  { id: 'management', label: 'management', forms: ['management', 'gestione', 'gestione aziendale', 'managementul', 'gestion', 'project management', 'gestione dei progetti', 'managementul proiectelor', 'gestion de proyectos', 'projektmanagement'] },
  { id: 'accounting', label: 'accounting and finance', forms: ['accounting', 'contabilita', 'contabilitate', 'contabilidad', 'comptabilite', 'finance', 'finanza', 'finante', 'finanzas', 'financial', 'finanziaria', 'financiar'] },
  { id: 'marketing', label: 'marketing', forms: ['marketing', 'mercadotecnia'] },
  { id: 'entrepreneurship', label: 'entrepreneurship', forms: ['entrepreneurship', 'imprenditorialita', 'antreprenoriat', 'emprendimiento', 'entrepreneuriat', 'startup', 'startups', 'business plan', 'piano aziendale', 'plan de afaceri'] },
  { id: 'research', label: 'research methods', forms: ['research methods', 'metodologia della ricerca', 'metodologia cercetarii', 'scientific writing', 'scrittura scientifica', 'redactare stiintifica', 'literature review', 'thesis', 'tesi', 'teza', 'lucrare de licenta'] },
  { id: 'teamwork', label: 'teamwork', forms: ['teamwork', 'team work', 'lavoro di gruppo', 'lavoro in team', 'munca in echipa', 'trabajo en equipo', 'travail en equipe', 'teamarbeit', 'group project', 'progetto di gruppo', 'proiect in echipa'] },
  { id: 'ethics', label: 'ethics and law', forms: ['ethics', 'etica', 'deontologie', 'deontologia', 'ethique', 'ethik', 'gdpr', 'privacy', 'law', 'diritto', 'drept', 'legislation', 'legislazione', 'legislatie'] },
  { id: 'communication', label: 'communication skills', forms: ['communication skills', 'presentation', 'presentations', 'presentazione', 'prezentare', 'prezentari', 'technical writing', 'report writing'] },
]

export interface LexiconIndex {
  /** Phrases sorted longest first, as token arrays. */
  phrases: { tokens: string[]; concept: string }[]
  /** Phrases grouped by first token, longest first. */
  byFirst: Map<string, { tokens: string[]; concept: string }[]>
  label: Map<string, string>
  maxLen: number
}

let cached: LexiconIndex | undefined

export function lexicon(): LexiconIndex {
  if (cached) return cached
  const seen = new Set<string>()
  const phrases: LexiconIndex['phrases'] = []
  const label = new Map<string, string>()
  for (const c of CONCEPTS) {
    label.set(c.id, c.label)
    for (const f of c.forms) {
      const tokens = f.split(/\s+/).filter(Boolean)
      const key = tokens.join(' ') + '→' + c.id
      if (seen.has(key)) continue
      seen.add(key)
      phrases.push({ tokens, concept: c.id })
    }
  }
  phrases.sort((a, b) => b.tokens.length - a.tokens.length)
  const byFirst = new Map<string, LexiconIndex['phrases']>()
  for (const p of phrases) {
    const list = byFirst.get(p.tokens[0]) ?? []
    list.push(p)
    byFirst.set(p.tokens[0], list)
  }
  cached = { phrases, byFirst, label, maxLen: Math.max(...phrases.map((p) => p.tokens.length)) }
  return cached
}
