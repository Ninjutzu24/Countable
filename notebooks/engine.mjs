// src/lib/engine/types.ts
const DEFAULT_SETTINGS = {
	targetEcts: 30,
	maxHostEcts: 36,
	ectsTolerance: .8
};
// src/lib/engine/lexicon.ts
const CONCEPTS = [
	{
		id: "database",
		label: "databases",
		forms: [
			"database",
			"databases",
			"data base",
			"basi di dati",
			"base di dati",
			"baze de date",
			"baza de date",
			"bazelor de date",
			"bazele de date",
			"base de datos",
			"bases de datos",
			"base de donnees",
			"bases de donnees",
			"datenbank",
			"datenbanken",
			"dbms",
			"sgbd"
		]
	},
	{
		id: "relational",
		label: "relational model",
		forms: [
			"relational",
			"relazionale",
			"relazionali",
			"relational model",
			"modello relazionale",
			"model relational",
			"modelul relational",
			"relationale",
			"relacional",
			"relationnel",
			"relationnelle",
			"relationalen"
		]
	},
	{
		id: "sql",
		label: "SQL",
		forms: [
			"sql",
			"structured query language",
			"query",
			"queries",
			"interrogazioni",
			"interogari",
			"interogarilor",
			"consultas",
			"requetes",
			"abfragen"
		]
	},
	{
		id: "normalization",
		label: "normalisation",
		forms: [
			"normalization",
			"normalisation",
			"normal form",
			"normal forms",
			"normalizzazione",
			"forme normali",
			"forma normale",
			"normalizare",
			"normalizarea",
			"forme normale",
			"formele normale",
			"normalizacion",
			"normalisierung",
			"functional dependencies",
			"dipendenze funzionali",
			"dependente functionale"
		]
	},
	{
		id: "transaction",
		label: "transactions",
		forms: [
			"transaction",
			"transactions",
			"transazione",
			"transazioni",
			"tranzactie",
			"tranzactii",
			"tranzactiilor",
			"transaccion",
			"transacciones",
			"transaktion",
			"acid",
			"concurrency control",
			"controllo della concorrenza",
			"controlul concurentei"
		]
	},
	{
		id: "er_model",
		label: "entity-relationship modelling",
		forms: [
			"entity relationship",
			"entity-relationship",
			"er diagram",
			"er model",
			"modello er",
			"entita relazione",
			"entitate relatie",
			"entitate asociere",
			"diagrama er",
			"conceptual design",
			"progettazione concettuale",
			"proiectare conceptuala"
		]
	},
	{
		id: "nosql",
		label: "NoSQL",
		forms: [
			"nosql",
			"document store",
			"key value",
			"mongodb"
		]
	},
	{
		id: "index",
		label: "indexing",
		forms: [
			"index",
			"indexes",
			"indexing",
			"indici",
			"indicizzazione",
			"indecsi",
			"indexare",
			"b tree",
			"b+ tree",
			"b-tree"
		]
	},
	{
		id: "network",
		label: "computer networks",
		forms: [
			"computer network",
			"computer networks",
			"networks",
			"network",
			"networking",
			"reti di calcolatori",
			"reti",
			"rete",
			"retele de calculatoare",
			"retele",
			"retea",
			"retelelor",
			"redes",
			"reseaux",
			"reseau",
			"rechnernetze",
			"netzwerk"
		]
	},
	{
		id: "tcpip",
		label: "TCP/IP",
		forms: [
			"tcp",
			"ip",
			"tcp ip",
			"udp",
			"ipv4",
			"ipv6",
			"internet protocol",
			"protocollo ip"
		]
	},
	{
		id: "protocol",
		label: "network protocols",
		forms: [
			"protocol",
			"protocols",
			"protocollo",
			"protocolli",
			"protocoale",
			"protocolul",
			"protocolos",
			"protocoles",
			"protokoll"
		]
	},
	{
		id: "routing",
		label: "routing",
		forms: [
			"routing",
			"instradamento",
			"rutare",
			"rutarea",
			"encaminamiento",
			"routage",
			"router",
			"routers",
			"ospf",
			"bgp",
			"rip"
		]
	},
	{
		id: "osi",
		label: "OSI / layered model",
		forms: [
			"osi",
			"iso osi",
			"layer",
			"layers",
			"livelli",
			"niveluri",
			"capa",
			"capas",
			"couche",
			"couches",
			"schicht",
			"pila protocollare",
			"stiva de protocoale"
		]
	},
	{
		id: "transport",
		label: "transport layer",
		forms: [
			"transport layer",
			"livello di trasporto",
			"nivelul transport",
			"congestion control",
			"controllo di congestione",
			"controlul congestiei",
			"flow control",
			"controllo di flusso"
		]
	},
	{
		id: "socket",
		label: "socket programming",
		forms: [
			"socket",
			"sockets",
			"socket programming",
			"programmazione socket",
			"programare cu socketuri",
			"socketuri"
		]
	},
	{
		id: "wireless",
		label: "wireless networks",
		forms: [
			"wireless",
			"wifi",
			"wi fi",
			"802 11",
			"senza fili",
			"fara fir",
			"mobile networks"
		]
	},
	{
		id: "security",
		label: "security",
		forms: [
			"security",
			"secure",
			"sicurezza",
			"securitate",
			"securitatea",
			"seguridad",
			"securite",
			"sicherheit",
			"cybersecurity"
		]
	},
	{
		id: "cryptography",
		label: "cryptography",
		forms: [
			"cryptography",
			"crittografia",
			"criptografie",
			"criptografia",
			"cryptographie",
			"kryptographie",
			"encryption",
			"cifratura",
			"criptare",
			"rsa",
			"aes",
			"public key"
		]
	},
	{
		id: "os",
		label: "operating systems",
		forms: [
			"operating system",
			"operating systems",
			"sistemi operativi",
			"sistema operativo",
			"sisteme de operare",
			"sistemul de operare",
			"sistemelor de operare",
			"sistemas operativos",
			"systemes d exploitation",
			"systeme d exploitation",
			"betriebssysteme",
			"betriebssystem",
			"kernel"
		]
	},
	{
		id: "process",
		label: "processes and threads",
		forms: [
			"processes",
			"processi",
			"procese",
			"procesele",
			"thread",
			"threads",
			"fir de executie",
			"fire de executie",
			"hilos",
			"multithreading"
		]
	},
	{
		id: "scheduling",
		label: "scheduling",
		forms: [
			"scheduling",
			"scheduler",
			"schedulazione",
			"planificare",
			"planificarea",
			"planificacion",
			"ordonnancement",
			"cpu scheduling"
		]
	},
	{
		id: "sync",
		label: "synchronisation",
		forms: [
			"synchronization",
			"synchronisation",
			"sincronizzazione",
			"sincronizare",
			"sincronizarea",
			"sincronizacion",
			"semaphore",
			"semaphores",
			"semafori",
			"semafoare",
			"mutex",
			"deadlock",
			"deadlocks",
			"stallo",
			"impas",
			"interblocare",
			"race condition",
			"monitors"
		]
	},
	{
		id: "memory",
		label: "memory management",
		forms: [
			"memory management",
			"memory",
			"gestione della memoria",
			"memoria",
			"memorie",
			"memoriei",
			"gestiunea memoriei",
			"virtual memory",
			"memoria virtuale",
			"memorie virtuala",
			"paging",
			"paginazione",
			"paginare",
			"segmentation",
			"segmentazione",
			"segmentare",
			"speicherverwaltung"
		]
	},
	{
		id: "filesystem",
		label: "file systems",
		forms: [
			"file system",
			"file systems",
			"filesystem",
			"sistemi di file",
			"sistema di file",
			"sisteme de fisiere",
			"sistemul de fisiere",
			"sistemas de archivos"
		]
	},
	{
		id: "architecture",
		label: "computer architecture",
		forms: [
			"computer architecture",
			"architettura dei calcolatori",
			"architettura degli elaboratori",
			"arhitectura calculatoarelor",
			"arquitectura de computadores",
			"rechnerarchitektur",
			"instruction set",
			"isa",
			"pipeline",
			"pipelining"
		]
	},
	{
		id: "microprocessor",
		label: "microprocessors",
		forms: [
			"microprocessor",
			"microprocessors",
			"microprocessore",
			"microprocessori",
			"microprocesor",
			"microprocesoare",
			"microprocesoarelor",
			"microcontroller",
			"microcontrollers",
			"microcontrollore",
			"microcontrollori",
			"microcontroler",
			"microcontrolere",
			"microcontrolador",
			"8086",
			"x86",
			"arm",
			"embedded",
			"sistemi embedded",
			"sisteme incorporate",
			"sisteme embedded"
		]
	},
	{
		id: "assembly",
		label: "assembly language",
		forms: [
			"assembly",
			"assembler",
			"linguaggio assembly",
			"limbaj de asamblare",
			"asamblare",
			"ensamblador"
		]
	},
	{
		id: "io",
		label: "input/output and interrupts",
		forms: [
			"interrupt",
			"interrupts",
			"interruzioni",
			"interruzione",
			"intreruperi",
			"intreruperile",
			"input output",
			"i o",
			"ingresso uscita",
			"intrare iesire",
			"dma",
			"bus"
		]
	},
	{
		id: "digital_logic",
		label: "digital logic",
		forms: [
			"digital logic",
			"logic circuits",
			"reti logiche",
			"circuiti logici",
			"logica digitale",
			"circuite logice",
			"logica digitala",
			"boolean algebra",
			"algebra booleana",
			"algebra booleana",
			"combinational",
			"combinatorie",
			"combinationale",
			"sequential circuits",
			"circuiti sequenziali",
			"circuite secventiale",
			"flip flop",
			"fpga",
			"vhdl",
			"verilog"
		]
	},
	{
		id: "distributed",
		label: "distributed systems",
		forms: [
			"distributed system",
			"distributed systems",
			"distributed",
			"sistemi distribuiti",
			"distribuiti",
			"sisteme distribuite",
			"distribuite",
			"sistemas distribuidos",
			"systemes distribues",
			"verteilte systeme",
			"consensus",
			"replication",
			"replicazione",
			"replicare"
		]
	},
	{
		id: "cloud",
		label: "cloud computing",
		forms: [
			"cloud",
			"cloud computing",
			"calcolo cloud",
			"virtualization",
			"virtualizzazione",
			"virtualizare",
			"container",
			"containers",
			"docker",
			"kubernetes",
			"serverless",
			"aws",
			"microservices",
			"microservizi",
			"microservicii"
		]
	},
	{
		id: "parallel",
		label: "parallel programming",
		forms: [
			"parallel",
			"parallelism",
			"parallelo",
			"parallela",
			"parallelismo",
			"paralel",
			"paralela",
			"paralelism",
			"concurrent",
			"concurrency",
			"concorrenza",
			"concorrente",
			"concurenta",
			"concurent",
			"gpu",
			"cuda",
			"openmp",
			"mpi"
		]
	},
	{
		id: "software_eng",
		label: "software engineering",
		forms: [
			"software engineering",
			"ingegneria del software",
			"ingineria programarii",
			"ingineria software",
			"inginerie software",
			"ingenieria de software",
			"genie logiciel",
			"softwaretechnik"
		]
	},
	{
		id: "requirements",
		label: "requirements",
		forms: [
			"requirement",
			"requirements",
			"requisiti",
			"requisito",
			"cerinte",
			"cerintele",
			"cerinta",
			"requisitos",
			"exigences",
			"anforderungen",
			"use case",
			"use cases",
			"casi d uso",
			"cazuri de utilizare",
			"user stories",
			"user story"
		]
	},
	{
		id: "uml",
		label: "UML modelling",
		forms: [
			"uml",
			"class diagram",
			"class diagrams",
			"diagrammi delle classi",
			"diagrame de clase",
			"sequence diagram",
			"sequence diagrams",
			"diagrammi di sequenza",
			"diagrame de secventa",
			"modelling",
			"modeling",
			"modellazione",
			"modelare"
		]
	},
	{
		id: "design_patterns",
		label: "design patterns",
		forms: [
			"design pattern",
			"design patterns",
			"pattern di progettazione",
			"pattern progettuali",
			"sabloane de proiectare",
			"sabloanele de proiectare",
			"modele de proiectare",
			"patrones de diseno",
			"patrons de conception",
			"entwurfsmuster",
			"gof",
			"singleton",
			"observer",
			"factory",
			"strategy",
			"decorator",
			"adapter",
			"composite"
		]
	},
	{
		id: "refactoring",
		label: "refactoring",
		forms: [
			"refactoring",
			"refactor",
			"refactorizare",
			"refactorizarea",
			"refactorizarii",
			"rifattorizzazione",
			"refactorizacion",
			"code smells",
			"code smell",
			"mirosuri de cod",
			"mirosurilor de cod",
			"clean code",
			"codice pulito",
			"cod curat"
		]
	},
	{
		id: "testing",
		label: "software testing",
		forms: [
			"testing",
			"test di unita",
			"test di integrazione",
			"unit test",
			"unit testing",
			"collaudo",
			"testare",
			"testarea",
			"teste",
			"pruebas",
			"tdd",
			"test driven",
			"quality assurance",
			"qualita del software",
			"calitatea software"
		]
	},
	{
		id: "agile",
		label: "agile process",
		forms: [
			"agile",
			"agili",
			"scrum",
			"kanban",
			"sprint",
			"metodologie agile",
			"metodologii agile",
			"metodologias agiles",
			"software process",
			"processo software",
			"proces software",
			"lifecycle",
			"ciclo di vita",
			"ciclul de viata",
			"waterfall",
			"a cascata"
		]
	},
	{
		id: "version_control",
		label: "version control",
		forms: [
			"version control",
			"git",
			"github",
			"controllo di versione",
			"controlul versiunilor",
			"continuous integration",
			"integrazione continua",
			"integrare continua",
			"ci cd",
			"devops"
		]
	},
	{
		id: "oop",
		label: "object-oriented programming",
		forms: [
			"object oriented",
			"object-oriented",
			"oop",
			"orientata agli oggetti",
			"orientato agli oggetti",
			"programmazione a oggetti",
			"orientata pe obiecte",
			"orientate pe obiecte",
			"programare orientata pe obiecte",
			"poo",
			"orientada a objetos",
			"oriente objet",
			"objektorientiert",
			"inheritance",
			"ereditarieta",
			"mostenire",
			"polymorphism",
			"polimorfismo",
			"polimorfism",
			"encapsulation",
			"incapsulamento",
			"incapsulare"
		]
	},
	{
		id: "programming",
		label: "programming",
		forms: [
			"programming",
			"programmazione",
			"programare",
			"programarea",
			"programacion",
			"programmation",
			"programmierung",
			"coding",
			"source code",
			"codice",
			"cod sursa"
		]
	},
	{
		id: "java",
		label: "Java",
		forms: ["java", "jvm"]
	},
	{
		id: "c_lang",
		label: "C/C++",
		forms: [
			"c++",
			"cpp",
			"linguaggio c",
			"limbajul c",
			"ansi c",
			"pointers",
			"puntatori",
			"pointeri"
		]
	},
	{
		id: "python",
		label: "Python",
		forms: [
			"python",
			"numpy",
			"pandas"
		]
	},
	{
		id: "web",
		label: "web development",
		forms: [
			"web",
			"web application",
			"web applications",
			"applicazioni web",
			"aplicatii web",
			"html",
			"css",
			"javascript",
			"typescript",
			"http",
			"restful",
			"api",
			"apis",
			"frontend",
			"backend",
			"react"
		]
	},
	{
		id: "hci",
		label: "human-computer interaction",
		forms: [
			"human computer interaction",
			"hci",
			"interazione uomo macchina",
			"interactiune om calculator",
			"interfata utilizator",
			"user interface",
			"user interfaces",
			"interfaccia utente",
			"usability",
			"usabilita",
			"utilizabilitate",
			"ux"
		]
	},
	{
		id: "compiler",
		label: "compilers",
		forms: [
			"compiler",
			"compilers",
			"compilatore",
			"compilatori",
			"compilator",
			"compilatoare",
			"compiladores",
			"compilateur",
			"parsing",
			"parser",
			"analisi sintattica",
			"analiza sintactica",
			"lexical analysis",
			"lexical analyser",
			"lexical analyzer",
			"recursive descent",
			"analisi lessicale",
			"analiza lexicala"
		]
	},
	{
		id: "regular_lang",
		label: "regular languages and finite automata",
		forms: [
			"regular languages",
			"regular language",
			"linguaggi regolari",
			"limbaje regulate",
			"finite automata",
			"finite automaton",
			"finite state",
			"automi a stati finiti",
			"automi finiti",
			"automa a stati finiti",
			"stati finiti",
			"automate finite",
			"automatul finit",
			"stari finite",
			"regular expressions",
			"regular expression",
			"espressioni regolari",
			"expresii regulate",
			"nfa",
			"dfa",
			"nondeterministic finite automata",
			"deterministic automata"
		]
	},
	{
		id: "cfg",
		label: "context-free grammars",
		forms: [
			"context free grammars",
			"context free grammar",
			"context free",
			"grammatiche libere dal contesto",
			"libere dal contesto",
			"grammatiche",
			"grammatica",
			"gramatici independente de context",
			"independente de context",
			"gramatici",
			"grammar",
			"grammars",
			"pushdown automata",
			"pushdown",
			"automi a pila",
			"automate push down",
			"automate cu stiva"
		]
	},
	{
		id: "formal_lang",
		label: "formal languages",
		forms: [
			"formal languages",
			"formal language",
			"linguaggi formali",
			"limbaje formale",
			"limbajelor formale",
			"lenguajes formales",
			"langages formels",
			"automata",
			"automaton",
			"automi",
			"automa",
			"automate",
			"automatelor"
		]
	},
	{
		id: "turing",
		label: "Turing machines",
		forms: [
			"turing machines",
			"turing machine",
			"macchine di turing",
			"macchina di turing",
			"masini turing",
			"masina turing",
			"turing",
			"halting problem",
			"problema della fermata",
			"problema opririi"
		]
	},
	{
		id: "computability",
		label: "computability and complexity",
		forms: [
			"computability",
			"calcolabilita",
			"calculabilitate",
			"decidability",
			"decidibilita",
			"decidabilitate",
			"complexity",
			"complessita",
			"complexitate",
			"complexitatea",
			"complejidad",
			"complexite",
			"np complete",
			"np completeness",
			"big o",
			"asymptotic"
		]
	},
	{
		id: "paradigms",
		label: "programming language concepts",
		forms: [
			"programming languages",
			"linguaggi di programmazione",
			"limbaje de programare",
			"functional programming",
			"programmazione funzionale",
			"programare functionala",
			"haskell",
			"lambda calculus",
			"lambda calcolo",
			"calcul lambda",
			"type system",
			"type systems",
			"sistemi di tipi",
			"sisteme de tipuri",
			"semantics",
			"semantica",
			"semantici"
		]
	},
	{
		id: "algorithms",
		label: "algorithms",
		forms: [
			"algorithm",
			"algorithms",
			"algoritmo",
			"algoritmi",
			"algoritm",
			"algoritmilor",
			"algoritmos",
			"algorithme",
			"algorithmes",
			"algorithmen"
		]
	},
	{
		id: "data_structures",
		label: "data structures",
		forms: [
			"data structure",
			"data structures",
			"strutture dati",
			"struttura dati",
			"structuri de date",
			"structurilor de date",
			"estructuras de datos",
			"structures de donnees",
			"datenstrukturen",
			"linked list",
			"liste",
			"stack",
			"queue",
			"heap",
			"hash table",
			"hashing",
			"tabelle hash",
			"tabele de dispersie"
		]
	},
	{
		id: "graphs",
		label: "graphs",
		forms: [
			"graph",
			"graphs",
			"grafo",
			"grafi",
			"graf",
			"grafuri",
			"grafurilor",
			"grafos",
			"graphe",
			"graphes",
			"shortest path",
			"cammini minimi",
			"drum minim",
			"drumuri minime",
			"spanning tree",
			"albero ricoprente",
			"arbore de acoperire",
			"dijkstra",
			"bfs",
			"dfs"
		]
	},
	{
		id: "sorting",
		label: "sorting and searching",
		forms: [
			"sorting",
			"ordinamento",
			"sortare",
			"sortarea",
			"ordenacion",
			"searching",
			"ricerca binaria",
			"cautare binara",
			"binary search",
			"quicksort",
			"mergesort"
		]
	},
	{
		id: "trees",
		label: "trees",
		forms: [
			"tree",
			"trees",
			"albero",
			"alberi",
			"arbore",
			"arbori",
			"arborilor",
			"arboles",
			"arbre",
			"arbres",
			"binary tree",
			"bst"
		]
	},
	{
		id: "dynamic_prog",
		label: "algorithm design techniques",
		forms: [
			"dynamic programming",
			"programmazione dinamica",
			"programare dinamica",
			"greedy",
			"divide and conquer",
			"divide et impera",
			"backtracking",
			"branch and bound"
		]
	},
	{
		id: "ai",
		label: "artificial intelligence",
		forms: [
			"artificial intelligence",
			"intelligenza artificiale",
			"inteligenta artificiala",
			"inteligencia artificial",
			"intelligence artificielle",
			"kunstliche intelligenz",
			"search algorithms",
			"heuristic",
			"euristica",
			"euristici",
			"knowledge representation",
			"rappresentazione della conoscenza",
			"reprezentarea cunostintelor",
			"agents",
			"agenti"
		]
	},
	{
		id: "ml",
		label: "machine learning",
		forms: [
			"machine learning",
			"apprendimento automatico",
			"invatare automata",
			"aprendizaje automatico",
			"apprentissage automatique",
			"maschinelles lernen",
			"neural network",
			"neural networks",
			"reti neurali",
			"retele neuronale",
			"redes neuronales",
			"deep learning",
			"classification",
			"classificazione",
			"clasificare",
			"regression",
			"regressione",
			"regresie",
			"clustering",
			"supervised",
			"unsupervised"
		]
	},
	{
		id: "nlp",
		label: "natural language processing",
		forms: [
			"natural language processing",
			"nlp",
			"elaborazione del linguaggio naturale",
			"prelucrarea limbajului natural",
			"language models",
			"llm",
			"llms"
		]
	},
	{
		id: "vision",
		label: "computer vision and image processing",
		forms: [
			"computer vision",
			"visione artificiale",
			"vedere artificiala",
			"image processing",
			"elaborazione delle immagini",
			"prelucrarea imaginilor",
			"procesarea imaginilor"
		]
	},
	{
		id: "data_science",
		label: "data analysis",
		forms: [
			"data analysis",
			"analisi dei dati",
			"analiza datelor",
			"data mining",
			"big data",
			"data science",
			"visualization",
			"visualizzazione",
			"vizualizare"
		]
	},
	{
		id: "calculus",
		label: "calculus",
		forms: [
			"calculus",
			"analisi matematica",
			"analiza matematica",
			"calculo",
			"derivatives",
			"derivate",
			"derivata",
			"derivative",
			"integrals",
			"integrali",
			"integrale",
			"integral",
			"limits",
			"limiti",
			"limite",
			"series"
		]
	},
	{
		id: "linear_algebra",
		label: "linear algebra",
		forms: [
			"linear algebra",
			"algebra lineare",
			"algebra liniara",
			"algebra lineal",
			"algebre lineaire",
			"lineare algebra",
			"matrix",
			"matrices",
			"matrici",
			"matrice",
			"eigenvalues",
			"autovalori",
			"valori proprii",
			"vector spaces",
			"spazi vettoriali",
			"spatii vectoriale"
		]
	},
	{
		id: "probability",
		label: "probability and statistics",
		forms: [
			"probability",
			"probabilita",
			"probabilitati",
			"probabilitate",
			"probabilidad",
			"probabilite",
			"wahrscheinlichkeit",
			"statistics",
			"statistica",
			"statistici",
			"estadistica",
			"statistique",
			"statistik",
			"random variables",
			"variabili aleatorie",
			"variabile aleatoare",
			"distributions",
			"distribuzioni",
			"distributii"
		]
	},
	{
		id: "discrete_math",
		label: "discrete mathematics",
		forms: [
			"discrete mathematics",
			"matematica discreta",
			"matematici discrete",
			"combinatorics",
			"combinatoria",
			"combinatorica",
			"logic",
			"logica",
			"predicate logic",
			"logica dei predicati",
			"logica predicatelor",
			"propositional",
			"proposizionale",
			"propozitionala",
			"set theory",
			"teoria degli insiemi",
			"teoria multimilor",
			"induction",
			"induzione",
			"inductie"
		]
	},
	{
		id: "numerical",
		label: "numerical methods",
		forms: [
			"numerical methods",
			"metodi numerici",
			"metode numerice",
			"calcolo numerico",
			"calcul numeric",
			"metodos numericos",
			"methodes numeriques",
			"numerical analysis",
			"interpolation",
			"interpolazione",
			"interpolare"
		]
	},
	{
		id: "optimization",
		label: "optimisation",
		forms: [
			"optimization",
			"optimisation",
			"ottimizzazione",
			"optimizare",
			"optimizacion",
			"linear programming",
			"programmazione lineare",
			"programare liniara",
			"operations research",
			"ricerca operativa",
			"cercetari operationale"
		]
	},
	{
		id: "signals",
		label: "signals and systems",
		forms: [
			"signals",
			"segnali",
			"semnale",
			"senales",
			"signaux",
			"signal processing",
			"elaborazione dei segnali",
			"prelucrarea semnalelor",
			"fourier",
			"laplace",
			"z transform",
			"trasformata",
			"transformata",
			"filters",
			"filtri",
			"filtre"
		]
	},
	{
		id: "control",
		label: "control systems",
		forms: [
			"control systems",
			"controlli automatici",
			"sistemi di controllo",
			"sisteme de control",
			"teoria sistemelor",
			"automatic control",
			"regolazione",
			"reglare",
			"pid",
			"retroazione",
			"reactie inversa",
			"stability",
			"stabilita",
			"stabilitate"
		]
	},
	{
		id: "electronics",
		label: "electronics",
		forms: [
			"electronics",
			"elettronica",
			"electronica",
			"electronique",
			"elektronik",
			"transistor",
			"transistors",
			"tranzistor",
			"tranzistoare",
			"amplifier",
			"amplificatori",
			"amplificatoare",
			"circuit",
			"circuits",
			"circuiti",
			"circuite"
		]
	},
	{
		id: "physics",
		label: "physics",
		forms: [
			"physics",
			"fisica",
			"fizica",
			"physique",
			"physik",
			"mechanics",
			"meccanica",
			"mecanica",
			"electromagnetism",
			"elettromagnetismo",
			"electromagnetism",
			"thermodynamics",
			"termodinamica"
		]
	},
	{
		id: "economics",
		label: "economics",
		forms: [
			"economics",
			"economia",
			"economie",
			"economie politica",
			"economique",
			"microeconomics",
			"microeconomia",
			"microeconomie",
			"macroeconomics",
			"macroeconomia",
			"macroeconomie"
		]
	},
	{
		id: "management",
		label: "management",
		forms: [
			"management",
			"gestione",
			"gestione aziendale",
			"managementul",
			"gestion",
			"project management",
			"gestione dei progetti",
			"managementul proiectelor",
			"gestion de proyectos",
			"projektmanagement"
		]
	},
	{
		id: "accounting",
		label: "accounting and finance",
		forms: [
			"accounting",
			"contabilita",
			"contabilitate",
			"contabilidad",
			"comptabilite",
			"finance",
			"finanza",
			"finante",
			"finanzas",
			"financial",
			"finanziaria",
			"financiar"
		]
	},
	{
		id: "marketing",
		label: "marketing",
		forms: ["marketing", "mercadotecnia"]
	},
	{
		id: "entrepreneurship",
		label: "entrepreneurship",
		forms: [
			"entrepreneurship",
			"imprenditorialita",
			"antreprenoriat",
			"emprendimiento",
			"entrepreneuriat",
			"startup",
			"startups",
			"business plan",
			"piano aziendale",
			"plan de afaceri"
		]
	},
	{
		id: "research",
		label: "research methods",
		forms: [
			"research methods",
			"metodologia della ricerca",
			"metodologia cercetarii",
			"scientific writing",
			"scrittura scientifica",
			"redactare stiintifica",
			"literature review",
			"thesis",
			"tesi",
			"teza",
			"lucrare de licenta"
		]
	},
	{
		id: "teamwork",
		label: "teamwork",
		forms: [
			"teamwork",
			"team work",
			"lavoro di gruppo",
			"lavoro in team",
			"munca in echipa",
			"trabajo en equipo",
			"travail en equipe",
			"teamarbeit",
			"group project",
			"progetto di gruppo",
			"proiect in echipa"
		]
	},
	{
		id: "ethics",
		label: "ethics and law",
		forms: [
			"ethics",
			"etica",
			"deontologie",
			"deontologia",
			"ethique",
			"ethik",
			"gdpr",
			"privacy",
			"law",
			"diritto",
			"drept",
			"legislation",
			"legislazione",
			"legislatie"
		]
	},
	{
		id: "communication",
		label: "communication skills",
		forms: [
			"communication skills",
			"presentation",
			"presentations",
			"presentazione",
			"prezentare",
			"prezentari",
			"technical writing",
			"report writing"
		]
	}
];
let cached;
function lexicon() {
	if (cached) return cached;
	const seen = /* @__PURE__ */ new Set();
	const phrases = [];
	const label = /* @__PURE__ */ new Map();
	for (const c of CONCEPTS) {
		label.set(c.id, c.label);
		for (const f of c.forms) {
			const tokens = f.split(/\s+/).filter(Boolean);
			const key = tokens.join(" ") + "→" + c.id;
			if (seen.has(key)) continue;
			seen.add(key);
			phrases.push({
				tokens,
				concept: c.id
			});
		}
	}
	phrases.sort((a, b) => b.tokens.length - a.tokens.length);
	const byFirst = /* @__PURE__ */ new Map();
	for (const p of phrases) {
		const list = byFirst.get(p.tokens[0]) ?? [];
		list.push(p);
		byFirst.set(p.tokens[0], list);
	}
	cached = {
		phrases,
		byFirst,
		label,
		maxLen: Math.max(...phrases.map((p) => p.tokens.length))
	};
	return cached;
}
// src/lib/engine/text.ts
/** Lower-case, strip diacritics, keep letters, digits, '+' and '#'. */
function normalize(text) {
	return text.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[șş]/g, "s").replace(/[țţ]/g, "t").toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();
}
const STOP = new Set(`a about above after again all also an and any are as at be been being both but by can could do does
  during each for from had has have how i if in into is it its may more most must no not of on once only or other
  our out over own same should so some such than that the their them then there these they this those through to
  under until up very was we were what when where which while who will with would you your able basic basics
  student students course module lecture lectures lab labs laboratory seminar seminars hours week weeks semester
  knowledge understanding understand understands skills skill ability abilities learn learning learned outcome
  outcomes objective objectives competence competences competencies acquire acquired main fundamental fundamentals
  principles principle concepts concept introduction intro topics topic various different including include
  includes use using used apply applying applied describe explain know known able good well new related
  il lo la i gli le un uno una di da in con su per tra fra e ed o che del dello della dei degli delle al allo
  alla ai agli alle dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla sui sugli sulle
  come anche piu sono essere ha hanno lo studente studenti corso conoscenze conoscenza capacita competenze
  obiettivi obiettivo modulo lezioni lezione ore saper sapere fornire fornisce acquisire principali elementi
  si de la si cu pe din prin pentru ca care sa se un o al ai ale lui unei unui unor este sunt fi student studentii
  studentul curs cursul cursului cunostinte cunoasterea competente obiective obiectivul disciplina disciplinei
  ore laborator seminar capacitatea insusirea notiuni notiunilor principale elemente fundamentale
  el los las y o en con por para del al es son una unos unas estudiante curso conocimientos
  le les des du et ou en avec pour par sur une est sont etudiant cours connaissances
  der die das und oder in mit fur von zu ist sind ein eine studierende kurs kenntnisse`.split(/\s+/));
/** Light, language-agnostic suffix stripping. Good enough for TF-IDF on short outcome lines. */
function stem(word) {
	if (word.length <= 4) return word;
	for (const suf of [
		"izations",
		"ization",
		"ational",
		"iveness",
		"fulness",
		"ments",
		"ities",
		"ment",
		"ness",
		"ions",
		"ing",
		"ity",
		"ies",
		"ion",
		"ed",
		"es",
		"s"
	]) if (word.endsWith(suf) && word.length - suf.length >= 4) return word.slice(0, -suf.length);
	return word;
}
/** Map text onto lexicon concepts (longest phrase first) and leftover stemmed terms. */
function features(text) {
	const tokens = normalize(text).split(" ").filter(Boolean);
	const lex = lexicon();
	const concepts = [];
	const terms = [];
	let i = 0;
	outer: while (i < tokens.length) {
		for (const p of lex.byFirst.get(tokens[i]) ?? []) if (p.tokens.length <= tokens.length - i && p.tokens.every((t, k) => t === tokens[i + k])) {
			concepts.push(p.concept);
			i += p.tokens.length;
			continue outer;
		}
		const t = tokens[i];
		if (!STOP.has(t) && t.length > 2 && !/^\d+$/.test(t)) terms.push(stem(t));
		i++;
	}
	return {
		concepts,
		terms
	};
}
const SKIP_SECTION = /^(bibliograf\w*|references?|riferimenti|textbooks?|testi di riferimento|testi|libri|readings?|exams?|examination|esame|esami|modalita d esame|assessment|evaluare|evaluation|valutazione|grading|prerequisites?|prerequisiti|propedeuticita|teaching methods?|metodi didattici|metode de predare|office hours|ricevimento|contact|orar|schedule)\b/;
/**
* Split a pasted syllabus into short units (sentences or bullet lines) that read like
* learning outcomes or topics. Sections about exams, books and logistics are skipped,
* because they would make unrelated courses look alike.
*/
function syllabusUnits(syllabus, max = 16) {
	const lines = syllabus.replace(/\r/g, "").split("\n");
	const units = [];
	let skipping = false;
	for (const raw of lines) {
		const line = raw.trim();
		if (!line) continue;
		const bare = normalize(line.replace(/^[-*•·\d.)\s]+/, ""));
		const looksLikeHeader = line.length < 60 && (/:$/.test(line) || /^#+\s/.test(line) || line === line.toUpperCase());
		if (looksLikeHeader || SKIP_SECTION.test(bare)) {
			skipping = SKIP_SECTION.test(bare);
			if (looksLikeHeader) continue;
		}
		if (skipping) continue;
		const content = line.replace(/^[-*•·\d.)\s]+/, "").trim();
		for (const s of content.split(/(?<=[.;])\s+(?=[A-ZĂÂÎȘȚÀÈÉÌÒÙ])/)) {
			const t = s.trim().replace(/[.;]$/, "");
			if (t.length < 12) continue;
			if (features(t).concepts.length === 0 && features(t).terms.length < 2) continue;
			units.push(t.length > 240 ? t.slice(0, 237) + "…" : t);
		}
	}
	return units.slice(0, max);
}
/** The units the engine compares: curated outcomes when present, else syllabus units. */
function courseUnits(c) {
	const curated = (c.outcomes ?? []).map((o) => o.trim()).filter(Boolean);
	if (curated.length) return curated;
	const units = syllabusUnits(c.syllabus);
	return units.length ? units : [c.title];
}
// src/lib/engine/match.ts
/** Similarity at or above which a home outcome counts as covered by a host outcome. */
const COVERED = .45;
/** A host group must reach this coverage to be offered at all. */
const MIN_COVERAGE = .25;
const CONCEPT_WEIGHT = 2.2;
function buildUnits(courses) {
	const raw = [];
	for (const c of courses) {
		const titleFeats = features(c.title);
		for (const text of courseUnits(c)) {
			const f = features(text);
			const feats = [
				...f.concepts.map((x) => "c:" + x),
				...f.terms.map((x) => "t:" + x),
				...titleFeats.concepts.map((x) => "k:" + x)
			];
			raw.push({
				courseId: c.id,
				text,
				feats,
				concepts: new Set(f.concepts)
			});
		}
	}
	const df = /* @__PURE__ */ new Map();
	for (const u of raw) for (const f of new Set(u.feats)) df.set(f, (df.get(f) ?? 0) + 1);
	const n = raw.length || 1;
	const byCourse = /* @__PURE__ */ new Map();
	for (const u of raw) {
		const vec = /* @__PURE__ */ new Map();
		for (const f of u.feats) {
			const w = f.startsWith("c:") ? CONCEPT_WEIGHT : f.startsWith("k:") ? .6 : 1;
			vec.set(f, (vec.get(f) ?? 0) + w);
		}
		let norm = 0;
		for (const [f, tf] of vec) {
			const w = tf * Math.log(1 + n / (df.get(f) ?? 1));
			vec.set(f, w);
			norm += w * w;
		}
		const unit = {
			courseId: u.courseId,
			text: u.text,
			concepts: u.concepts,
			vec,
			norm: Math.sqrt(norm) || 1
		};
		const list = byCourse.get(u.courseId) ?? [];
		list.push(unit);
		byCourse.set(u.courseId, list);
	}
	return byCourse;
}
function cosine(a, b) {
	let dot = 0;
	const [small, big] = a.vec.size < b.vec.size ? [a.vec, b.vec] : [b.vec, a.vec];
	for (const [f, w] of small) {
		const v = big.get(f) ?? (f.startsWith("k:") ? big.get("c:" + f.slice(2)) : f.startsWith("c:") ? big.get("k:" + f.slice(2)) : void 0);
		if (v) dot += w * v * (f.startsWith("k:") || !big.has(f) ? .5 : 1);
	}
	return dot / (a.norm * b.norm);
}
function level(score) {
	return score >= .45 ? "covered" : score >= .22 ? "partial" : "missing";
}
function sharedLabels(a, b) {
	const label = lexicon().label;
	const out = [];
	for (const c of a.concepts) if (b.concepts.has(c)) out.push(label.get(c) ?? c);
	if (out.length) return out;
	for (const f of a.vec.keys()) if (f.startsWith("t:") && b.vec.has(f)) out.push(f.slice(2));
	return out.slice(0, 3);
}
function evalGroup(homeUnits, hostIds, units) {
	const hostUnits = hostIds.flatMap((id) => units.get(id) ?? []);
	const outcomes = [];
	const contributors = /* @__PURE__ */ new Set();
	let strength = 0;
	for (const hu of homeUnits) {
		let best;
		let bestScore = 0;
		for (const xu of hostUnits) {
			const s = cosine(hu, xu);
			if (s > bestScore) {
				bestScore = s;
				best = xu;
			}
		}
		const lv = level(bestScore);
		if (best && lv !== "missing") contributors.add(best.courseId);
		strength += Math.min(1, bestScore / COVERED);
		outcomes.push({
			homeOutcome: hu.text,
			hostOutcome: lv === "missing" ? void 0 : best?.text,
			hostCourseId: lv === "missing" ? void 0 : best?.courseId,
			score: Math.round(bestScore * 1e3) / 1e3,
			level: lv,
			shared: best && lv !== "missing" ? sharedLabels(hu, best) : []
		});
	}
	const covered = outcomes.filter((o) => o.level === "covered").length;
	const partial = outcomes.filter((o) => o.level === "partial").length;
	const total = outcomes.length || 1;
	return {
		outcomes,
		coverage: (covered + partial * .5) / total,
		strength: strength / total,
		covered,
		partial,
		missing: total - covered - partial,
		contributors
	};
}
const INTRO = /\b(intro|introduction|introductory|introduzione|fondamenti|elementi di|introducere|bazele|basics|fundamentals of|principles of|i)\b/;
const ADVANCED = /\b(advanced|avanzat[oaie]|avansat[ae]?|ii|2|graduate|magistrale|master)\b/;
function riskFor(home, hosts, g, s) {
	const reasons = [];
	const hostEcts = hosts.reduce((n, c) => n + c.ects, 0);
	const ectsOk = hostEcts >= home.ects * s.ectsTolerance - 1e-9;
	const total = g.outcomes.length;
	reasons.push(g.partial ? `${g.covered} of ${total} learning outcomes covered, ${g.partial} partly.` : `${g.covered} of ${total} learning outcomes covered.`);
	for (const m of g.outcomes.filter((o) => o.level === "missing").slice(0, 2)) reasons.push(`Not covered: “${m.homeOutcome.length > 90 ? m.homeOutcome.slice(0, 87) + "…" : m.homeOutcome}”`);
	if (g.missing > 2) reasons.push(`${g.missing - 2} more outcome${g.missing - 2 === 1 ? "" : "s"} not covered.`);
	reasons.push(ectsOk ? `Credits: ${fmt(hostEcts)} ECTS abroad for ${fmt(home.ects)} ECTS at home.` : `Credit gap: ${fmt(hostEcts)} ECTS abroad is below ${Math.round(s.ectsTolerance * 100)}% of the ${fmt(home.ects)} ECTS at home.`);
	if (hosts.length > 1) reasons.push(`Combines ${hosts.length} host courses: list all of them in Table A.`);
	let levelGap = false;
	const homeTitle = normalize(home.title);
	if (ADVANCED.test(homeTitle) && hosts.every((h) => INTRO.test(normalize(h.title)) && !ADVANCED.test(normalize(h.title)))) {
		levelGap = true;
		reasons.push("Level gap: the home course looks advanced, the host course introductory.");
	}
	let risk;
	if (!ectsOk || g.coverage < .5) risk = "high";
	else if (g.coverage >= .75 && g.missing === 0 && !levelGap) risk = "low";
	else risk = "medium";
	return {
		risk,
		reasons
	};
}
function fmt(n) {
	return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
function mappingKey(homeId, hostIds) {
	return `${homeId}=>${[...hostIds].sort().join("+")}`;
}
/**
* Score every home/host pair, build candidate host groups (single courses and pairs that
* add real coverage), then pick the combination that recognises the most home credits
* without reusing a host course or exceeding the host ECTS budget.
*/
function analyse(courses, settings = {}, pins = []) {
	const s = {
		...DEFAULT_SETTINGS,
		...settings
	};
	const home = courses.filter((c) => c.side === "home" && c.ects > 0);
	const host = courses.filter((c) => c.side === "host" && c.ects > 0 && !c.unavailable);
	const byId = new Map(courses.map((c) => [c.id, c]));
	const hostIds = new Set(host.map((c) => c.id));
	const homeIds = new Set(home.map((c) => c.id));
	const pinTaken = /* @__PURE__ */ new Set();
	const validPins = pins.filter((p) => {
		if (!homeIds.has(p.homeCourseId) || !p.hostCourseIds.length) return false;
		if (p.hostCourseIds.some((id) => !hostIds.has(id) || pinTaken.has(id))) return false;
		p.hostCourseIds.forEach((id) => pinTaken.add(id));
		return true;
	});
	const pinnedHome = new Set(validPins.map((p) => p.homeCourseId));
	const warnings = [];
	if (!home.length) warnings.push("Add the home courses you need recognised.");
	if (!host.length) warnings.push("Add the courses you could take abroad.");
	const units = buildUnits([...home, ...host]);
	const pairs = [];
	const options = /* @__PURE__ */ new Map();
	for (const h of home) {
		const hu = units.get(h.id) ?? [];
		const singles = [];
		for (const x of host) {
			const g = evalGroup(hu, [x.id], units);
			pairs.push({
				homeCourseId: h.id,
				hostCourseId: x.id,
				coverage: Math.round(g.coverage * 1e3) / 1e3
			});
			singles.push({
				hostIds: [x.id],
				ects: x.ects,
				value: value(h, [x], g, s),
				g
			});
		}
		singles.sort((a, b) => b.g.strength - a.g.strength);
		const opts = singles.filter((o) => o.g.coverage >= MIN_COVERAGE);
		const top = singles.slice(0, 6);
		for (let i = 0; i < top.length; i++) for (let j = i + 1; j < top.length; j++) {
			const ids = [top[i].hostIds[0], top[j].hostIds[0]];
			const g = evalGroup(hu, ids, units);
			const bestSingle = Math.max(top[i].g.coverage, top[j].g.coverage);
			if (g.coverage >= MIN_COVERAGE && g.coverage >= bestSingle + .15 && g.contributors.size === 2) {
				const hs = ids.map((id) => byId.get(id));
				opts.push({
					hostIds: ids,
					ects: hs.reduce((n, c) => n + c.ects, 0),
					value: value(h, hs, g, s),
					g
				});
			}
		}
		opts.sort((a, b) => b.value - a.value);
		options.set(h.id, opts.slice(0, 6));
	}
	const pinnedEcts = [...pinTaken].reduce((n, id) => n + (byId.get(id)?.ects ?? 0), 0);
	const freeOptions = new Map([...options].map(([k, v]) => [k, v.filter((o) => !o.hostIds.some((id) => pinTaken.has(id)))]));
	const chosen = optimise(home.filter((h) => !pinnedHome.has(h.id)), freeOptions, Math.max(0, s.maxHostEcts - pinnedEcts));
	for (const p of validPins) {
		const g = evalGroup(units.get(p.homeCourseId) ?? [], p.hostCourseIds, units);
		const hs = p.hostCourseIds.map((id) => byId.get(id));
		chosen.set(p.homeCourseId, {
			hostIds: p.hostCourseIds,
			ects: hs.reduce((n, c) => n + c.ects, 0),
			value: 0,
			g
		});
	}
	const mappings = [];
	for (const h of home) {
		const o = chosen.get(h.id);
		if (!o) continue;
		const { risk, reasons } = riskFor(h, o.hostIds.map((id) => byId.get(id)), o.g, s);
		mappings.push({
			key: mappingKey(h.id, o.hostIds),
			homeCourseId: h.id,
			hostCourseIds: o.hostIds,
			coverage: Math.round(o.g.coverage * 100) / 100,
			covered: o.g.covered,
			partial: o.g.partial,
			missing: o.g.missing,
			ectsHome: h.ects,
			ectsHost: o.ects,
			outcomes: o.g.outcomes,
			risk,
			reasons,
			pinned: pinnedHome.has(h.id) || void 0
		});
	}
	const used = new Set(mappings.flatMap((m) => m.hostCourseIds));
	const hostEctsSelected = host.filter((c) => used.has(c.id)).reduce((n, c) => n + c.ects, 0);
	const homeEctsTotal = home.reduce((n, c) => n + c.ects, 0);
	const homeEctsLikely = mappings.filter((m) => m.risk !== "high").reduce((n, m) => n + m.ectsHome, 0);
	const unusedHost = host.filter((c) => !used.has(c.id)).map((c) => c.id);
	if (pinnedEcts > s.maxHostEcts) warnings.push(`The courses you chose by hand already add up to ${fmt(pinnedEcts)} ECTS, above your limit of ${fmt(s.maxHostEcts)}.`);
	if (home.length && host.length && hostEctsSelected < s.targetEcts) warnings.push(`The matched host courses add up to ${fmt(hostEctsSelected)} ECTS; your host programme expects about ${fmt(s.targetEcts)}. Fill the gap with electives from the unused host courses, and ask your coordinator how they will be recognised.`);
	return {
		mappings,
		unmatched: home.filter((c) => !chosen.has(c.id)).map((c) => {
			const best = options.get(c.id)?.[0];
			if (!best) return {
				homeCourseId: c.id,
				reason: "no-candidate"
			};
			const owner = mappings.find((m) => m.hostCourseIds.some((id) => best.hostIds.includes(id)));
			return {
				homeCourseId: c.id,
				reason: owner ? "conflict" : "budget",
				best: {
					hostCourseIds: best.hostIds,
					coverage: Math.round(best.g.coverage * 100) / 100,
					ectsHost: best.ects,
					conflictsWith: owner?.homeCourseId
				}
			};
		}),
		unusedHost,
		hostEctsSelected,
		homeEctsTotal,
		homeEctsLikely,
		pairs,
		warnings
	};
}
function value(home, hosts, g, s) {
	const hostEcts = hosts.reduce((n, c) => n + c.ects, 0);
	const ectsFactor = hostEcts >= home.ects * s.ectsTolerance ? 1 : .45;
	const thrift = 1 - Math.max(0, hostEcts - home.ects) * .01;
	return home.ects * (.7 * g.coverage + .3 * g.strength) * ectsFactor * thrift;
}
/** Branch and bound over home courses: each takes one option or none. */
function optimise(home, options, budget) {
	const order = [...home].sort((a, b) => (options.get(b.id)?.[0]?.value ?? 0) - (options.get(a.id)?.[0]?.value ?? 0));
	const bestRest = new Array(order.length + 1).fill(0);
	for (let i = order.length - 1; i >= 0; i--) bestRest[i] = bestRest[i + 1] + (options.get(order[i].id)?.[0]?.value ?? 0);
	let best = {
		value: -1,
		pick: /* @__PURE__ */ new Map()
	};
	const pick = /* @__PURE__ */ new Map();
	const usedHost = /* @__PURE__ */ new Set();
	let nodes = 0;
	const NODE_LIMIT = 4e5;
	function dfs(i, val, spent) {
		if (++nodes > NODE_LIMIT) return;
		if (val + bestRest[i] <= best.value + 1e-9) return;
		if (i === order.length) {
			best = {
				value: val,
				pick: new Map(pick)
			};
			return;
		}
		const h = order[i];
		for (const o of options.get(h.id) ?? []) {
			if (spent + o.ects > budget) continue;
			if (o.hostIds.some((id) => usedHost.has(id))) continue;
			o.hostIds.forEach((id) => usedHost.add(id));
			pick.set(h.id, o);
			dfs(i + 1, val + o.value, spent + o.ects);
			pick.delete(h.id);
			o.hostIds.forEach((id) => usedHost.delete(id));
		}
		dfs(i + 1, val, spent);
	}
	dfs(0, 0, 0);
	return best.pick;
}
// src/lib/sample.ts
const SAMPLE_COURSES = [
	{
		id: "h-db",
		side: "home",
		code: "CTI-3.2.1",
		title: "Baze de date",
		ects: 5,
		language: "ro",
		syllabus: `Obiectivele disciplinei:
- Proiectarea conceptuală a bazelor de date folosind modelul entitate-relație.
- Modelul relațional: chei, constrângeri de integritate și algebra relațională.
- Normalizarea schemelor relaționale: dependențe funcționale și formele normale 1NF, 2NF, 3NF, BCNF.
- Scrierea interogărilor SQL complexe: joncțiuni, subinterogări, agregări și vederi.
- Tranzacții, proprietățile ACID și controlul concurenței.
- Indecși și optimizarea interogărilor cu arbori B+.
Evaluare:
Examen scris 60%, proiect 40%.`
	},
	{
		id: "h-net",
		side: "home",
		code: "CTI-3.2.2",
		title: "Rețele de calculatoare",
		ects: 5,
		language: "ro",
		syllabus: `Obiective:
- Modelul stratificat ISO/OSI și stiva de protocoale TCP/IP.
- Nivelul legătură de date: Ethernet, comutatoare și rețele locale.
- Adresarea IPv4 și IPv6, subrețele și rutarea statică și dinamică (RIP, OSPF).
- Nivelul transport: protocoalele TCP și UDP, controlul fluxului și controlul congestiei.
- Programare cu socketuri în C pentru aplicații client-server.
- Protocoale de aplicație: HTTP, DNS, SMTP.
Bibliografie:
Tanenbaum, Computer Networks.`
	},
	{
		id: "h-se",
		side: "home",
		code: "CTI-3.2.3",
		title: "Software Engineering",
		ects: 5,
		language: "en",
		syllabus: `Learning outcomes:
- Elicit and document software requirements as use cases and user stories.
- Model a system with UML class, sequence and state diagrams.
- Plan and run a team project with an agile (Scrum) process.
- Write unit tests and apply test-driven development.
- Use version control with Git and set up continuous integration.
- Estimate effort and manage project risk.`
	},
	{
		id: "h-mp",
		side: "home",
		code: "CTI-3.2.4",
		title: "Proiectarea cu microprocesoare",
		ects: 5,
		language: "ro",
		syllabus: `Competențe specifice:
- Arhitectura microprocesorului 8086: registre, magistrale și moduri de adresare.
- Proiectarea unui microsistem: decodificarea adreselor pentru memorie și porturi de intrare/ieșire.
- Programare în limbaj de asamblare 8086.
- Sistemul de întreruperi și controlerul de întreruperi 8259.
- Interfațarea circuitelor periferice: 8255, 8253 și transferul DMA.
- Microcontrolere moderne ARM pentru sisteme embedded.`
	},
	{
		id: "h-dp",
		side: "home",
		code: "CTI-3.2.5",
		title: "Șabloane de proiectare",
		ects: 4,
		language: "ro",
		syllabus: `Obiective:
- Principiile proiectării orientate pe obiecte: încapsulare, moștenire, polimorfism, principiile SOLID.
- Șabloane de proiectare creaționale: Singleton, Factory Method, Abstract Factory, Builder.
- Șabloane structurale: Adapter, Composite, Decorator, Proxy.
- Șabloane comportamentale: Observer, Strategy, Command, State.
- Refactorizarea codului și identificarea mirosurilor de cod.`
	},
	{
		id: "h-fla",
		side: "home",
		code: "CTI-3.2.6",
		title: "Formal Languages and Automata",
		ects: 4,
		language: "en",
		syllabus: `Learning outcomes:
- Define regular languages with finite automata and regular expressions.
- Convert nondeterministic finite automata to deterministic automata and minimise them.
- Describe context-free grammars and pushdown automata.
- Build a lexical analyser and a recursive-descent parser for a small language.
- Explain Turing machines, decidability and the halting problem.`
	},
	{
		id: "x-bd",
		side: "host",
		code: "0512100017",
		title: "Basi di Dati",
		ects: 9,
		language: "it",
		syllabus: `Obiettivi formativi:
Lo studente acquisirà la capacità di progettare basi di dati relazionali.
Contenuti:
- Progettazione concettuale con il modello Entità-Relazione e progettazione logica.
- Il modello relazionale, vincoli di integrità e algebra relazionale.
- Il linguaggio SQL: interrogazioni, join, aggregazioni, viste e trigger.
- Normalizzazione: dipendenze funzionali e forme normali (3NF, BCNF).
- Transazioni, proprietà ACID e controllo della concorrenza.
- Accesso alle basi di dati da applicazioni Java con JDBC.
Modalità d'esame:
Prova scritta e progetto.`
	},
	{
		id: "x-rc",
		side: "host",
		code: "0512100023",
		title: "Reti di Calcolatori",
		ects: 6,
		language: "it",
		syllabus: `Contenuti:
- Architettura a livelli di Internet e pila protocollare TCP/IP.
- Livello applicazione: HTTP, DNS, posta elettronica.
- Livello di trasporto: UDP e TCP, controllo di flusso e controllo di congestione.
- Livello rete: indirizzamento IPv4 e IPv6, sottoreti e algoritmi di instradamento (OSPF, BGP).
- Livello di collegamento e reti locali Ethernet e Wi-Fi.
- Programmazione socket in Java.
Testi di riferimento:
Kurose, Ross. Reti di calcolatori e Internet.`
	},
	{
		id: "x-is",
		side: "host",
		code: "0512100031",
		title: "Ingegneria del Software",
		ects: 9,
		language: "it",
		syllabus: `Obiettivi:
- Ciclo di vita del software, modelli a cascata e metodologie agili (Scrum).
- Raccolta e analisi dei requisiti, casi d'uso.
- Modellazione con UML: diagrammi delle classi, di sequenza e di stato.
- Design pattern e architetture software.
- Testing: test di unità, test di integrazione e test-driven development.
- Gestione della configurazione con Git e integrazione continua.
- Progetto di gruppo sviluppato in team.`
	},
	{
		id: "x-emb",
		side: "host",
		code: "0512100045",
		title: "Embedded Systems",
		ects: 6,
		language: "en",
		syllabus: `Learning outcomes:
- Describe the architecture of ARM Cortex-M microcontrollers and their memory map.
- Program microcontrollers in C and in ARM assembly language.
- Handle interrupts and configure the interrupt controller.
- Interface peripherals through GPIO, timers, ADC, UART, SPI and I2C, using DMA transfers.
- Design low-power, real-time embedded applications.`
	},
	{
		id: "x-pa",
		side: "host",
		code: "0512100052",
		title: "Advanced Programming",
		ects: 6,
		language: "en",
		syllabus: `Learning outcomes:
- Apply object-oriented design principles (SOLID) in Java.
- Use creational design patterns: Factory, Abstract Factory, Builder and Singleton.
- Use structural and behavioural design patterns: Adapter, Decorator, Composite, Observer and Strategy.
- Write generic code and use lambda expressions and streams.
- Refactor existing code towards patterns.`
	},
	{
		id: "x-ml",
		side: "host",
		code: "0512100060",
		title: "Machine Learning",
		ects: 6,
		language: "en",
		syllabus: `Learning outcomes:
- Formulate supervised learning problems: regression and classification.
- Train and evaluate models with cross-validation in Python.
- Explain neural networks and train them with gradient descent.
- Apply unsupervised learning: clustering and dimensionality reduction.`
	},
	{
		id: "x-sec",
		side: "host",
		code: "0512100071",
		title: "Sicurezza Informatica",
		ects: 6,
		language: "it",
		syllabus: `Contenuti:
- Principi di sicurezza: riservatezza, integrità e disponibilità.
- Crittografia simmetrica e a chiave pubblica (AES, RSA) e firme digitali.
- Sicurezza delle reti: firewall, VPN e protocolli TLS.
- Vulnerabilità delle applicazioni web e difese.`
	},
	{
		id: "x-lpc",
		side: "host",
		code: "0512100084",
		title: "Linguaggi di Programmazione e Compilatori",
		ects: 6,
		language: "it",
		syllabus: `Obiettivi formativi:
- Analisi lessicale con espressioni regolari e automi a stati finiti.
- Grammatiche libere dal contesto e analisi sintattica discendente e ascendente.
- Costruzione di un compilatore per un linguaggio didattico: analisi semantica e generazione di codice.
- Sistemi di tipi dei linguaggi di programmazione.`
	},
	{
		id: "x-tw",
		side: "host",
		code: "0512100090",
		title: "Tecnologie Web",
		ects: 6,
		language: "it",
		syllabus: `Contenuti:
- Il protocollo HTTP e l'architettura delle applicazioni web.
- HTML, CSS e JavaScript lato client.
- Sviluppo di API REST lato server.
- Accesso a database da applicazioni web.`
	}
];
// scripts/engine-cli.ts
let input = "";
process.stdin.on("data", (d) => input += d);
process.stdin.on("end", () => {
	const req = input.trim() ? JSON.parse(input) : {};
	const courses = req.courses ?? SAMPLE_COURSES;
	const result = analyse(courses, req.settings ?? {}, req.pins ?? []);
	process.stdout.write(JSON.stringify({
		courses,
		result
	}));
});
export {};
