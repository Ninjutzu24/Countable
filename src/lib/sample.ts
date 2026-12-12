import type { Course } from './engine/types'

/**
 * Illustrative sample plan: a third-year computer science student from a Romanian technical
 * university planning a spring semester in Italy. The syllabi are written for this demo in the
 * style of real course sheets (Romanian "fișa disciplinei", Italian "scheda insegnamento");
 * they are not official documents of any university.
 */
export const SAMPLE_META = {
  title: 'Spring semester in Italy (sample)',
  homeInstitution: 'Home university, Romania (sample)',
  hostInstitution: 'Host university, Italy (sample)',
  term: 'Spring 2027',
}

export const SAMPLE_COURSES: Course[] = [
  // ── Home: Romania ───────────────────────────────────────────────
  {
    id: 'h-db',
    side: 'home',
    code: 'CTI-3.2.1',
    title: 'Baze de date',
    ects: 5,
    language: 'ro',
    syllabus: `Obiectivele disciplinei:
- Proiectarea conceptuală a bazelor de date folosind modelul entitate-relație.
- Modelul relațional: chei, constrângeri de integritate și algebra relațională.
- Normalizarea schemelor relaționale: dependențe funcționale și formele normale 1NF, 2NF, 3NF, BCNF.
- Scrierea interogărilor SQL complexe: joncțiuni, subinterogări, agregări și vederi.
- Tranzacții, proprietățile ACID și controlul concurenței.
- Indecși și optimizarea interogărilor cu arbori B+.
Evaluare:
Examen scris 60%, proiect 40%.`,
  },
  {
    id: 'h-net',
    side: 'home',
    code: 'CTI-3.2.2',
    title: 'Rețele de calculatoare',
    ects: 5,
    language: 'ro',
    syllabus: `Obiective:
- Modelul stratificat ISO/OSI și stiva de protocoale TCP/IP.
- Nivelul legătură de date: Ethernet, comutatoare și rețele locale.
- Adresarea IPv4 și IPv6, subrețele și rutarea statică și dinamică (RIP, OSPF).
- Nivelul transport: protocoalele TCP și UDP, controlul fluxului și controlul congestiei.
- Programare cu socketuri în C pentru aplicații client-server.
- Protocoale de aplicație: HTTP, DNS, SMTP.
Bibliografie:
Tanenbaum, Computer Networks.`,
  },
  {
    id: 'h-se',
    side: 'home',
    code: 'CTI-3.2.3',
    title: 'Software Engineering',
    ects: 5,
    language: 'en',
    syllabus: `Learning outcomes:
- Elicit and document software requirements as use cases and user stories.
- Model a system with UML class, sequence and state diagrams.
- Plan and run a team project with an agile (Scrum) process.
- Write unit tests and apply test-driven development.
- Use version control with Git and set up continuous integration.
- Estimate effort and manage project risk.`,
  },
  {
    id: 'h-mp',
    side: 'home',
    code: 'CTI-3.2.4',
    title: 'Proiectarea cu microprocesoare',
    ects: 5,
    language: 'ro',
    syllabus: `Competențe specifice:
- Arhitectura microprocesorului 8086: registre, magistrale și moduri de adresare.
- Proiectarea unui microsistem: decodificarea adreselor pentru memorie și porturi de intrare/ieșire.
- Programare în limbaj de asamblare 8086.
- Sistemul de întreruperi și controlerul de întreruperi 8259.
- Interfațarea circuitelor periferice: 8255, 8253 și transferul DMA.
- Microcontrolere moderne ARM pentru sisteme embedded.`,
  },
  {
    id: 'h-dp',
    side: 'home',
    code: 'CTI-3.2.5',
    title: 'Șabloane de proiectare',
    ects: 4,
    language: 'ro',
    syllabus: `Obiective:
- Principiile proiectării orientate pe obiecte: încapsulare, moștenire, polimorfism, principiile SOLID.
- Șabloane de proiectare creaționale: Singleton, Factory Method, Abstract Factory, Builder.
- Șabloane structurale: Adapter, Composite, Decorator, Proxy.
- Șabloane comportamentale: Observer, Strategy, Command, State.
- Refactorizarea codului și identificarea mirosurilor de cod.`,
  },
  {
    id: 'h-fla',
    side: 'home',
    code: 'CTI-3.2.6',
    title: 'Formal Languages and Automata',
    ects: 4,
    language: 'en',
    syllabus: `Learning outcomes:
- Define regular languages with finite automata and regular expressions.
- Convert nondeterministic finite automata to deterministic automata and minimise them.
- Describe context-free grammars and pushdown automata.
- Build a lexical analyser and a recursive-descent parser for a small language.
- Explain Turing machines, decidability and the halting problem.`,
  },

  // ── Host: Italy ─────────────────────────────────────────────────
  {
    id: 'x-bd',
    side: 'host',
    code: '0512100017',
    title: 'Basi di Dati',
    ects: 9,
    language: 'it',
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
Prova scritta e progetto.`,
  },
  {
    id: 'x-rc',
    side: 'host',
    code: '0512100023',
    title: 'Reti di Calcolatori',
    ects: 6,
    language: 'it',
    syllabus: `Contenuti:
- Architettura a livelli di Internet e pila protocollare TCP/IP.
- Livello applicazione: HTTP, DNS, posta elettronica.
- Livello di trasporto: UDP e TCP, controllo di flusso e controllo di congestione.
- Livello rete: indirizzamento IPv4 e IPv6, sottoreti e algoritmi di instradamento (OSPF, BGP).
- Livello di collegamento e reti locali Ethernet e Wi-Fi.
- Programmazione socket in Java.
Testi di riferimento:
Kurose, Ross. Reti di calcolatori e Internet.`,
  },
  {
    id: 'x-is',
    side: 'host',
    code: '0512100031',
    title: 'Ingegneria del Software',
    ects: 9,
    language: 'it',
    syllabus: `Obiettivi:
- Ciclo di vita del software, modelli a cascata e metodologie agili (Scrum).
- Raccolta e analisi dei requisiti, casi d'uso.
- Modellazione con UML: diagrammi delle classi, di sequenza e di stato.
- Design pattern e architetture software.
- Testing: test di unità, test di integrazione e test-driven development.
- Gestione della configurazione con Git e integrazione continua.
- Progetto di gruppo sviluppato in team.`,
  },
  {
    id: 'x-emb',
    side: 'host',
    code: '0512100045',
    title: 'Embedded Systems',
    ects: 6,
    language: 'en',
    syllabus: `Learning outcomes:
- Describe the architecture of ARM Cortex-M microcontrollers and their memory map.
- Program microcontrollers in C and in ARM assembly language.
- Handle interrupts and configure the interrupt controller.
- Interface peripherals through GPIO, timers, ADC, UART, SPI and I2C, using DMA transfers.
- Design low-power, real-time embedded applications.`,
  },
  {
    id: 'x-pa',
    side: 'host',
    code: '0512100052',
    title: 'Advanced Programming',
    ects: 6,
    language: 'en',
    syllabus: `Learning outcomes:
- Apply object-oriented design principles (SOLID) in Java.
- Use creational design patterns: Factory, Abstract Factory, Builder and Singleton.
- Use structural and behavioural design patterns: Adapter, Decorator, Composite, Observer and Strategy.
- Write generic code and use lambda expressions and streams.
- Refactor existing code towards patterns.`,
  },
  {
    id: 'x-ml',
    side: 'host',
    code: '0512100060',
    title: 'Machine Learning',
    ects: 6,
    language: 'en',
    syllabus: `Learning outcomes:
- Formulate supervised learning problems: regression and classification.
- Train and evaluate models with cross-validation in Python.
- Explain neural networks and train them with gradient descent.
- Apply unsupervised learning: clustering and dimensionality reduction.`,
  },
  {
    id: 'x-sec',
    side: 'host',
    code: '0512100071',
    title: 'Sicurezza Informatica',
    ects: 6,
    language: 'it',
    syllabus: `Contenuti:
- Principi di sicurezza: riservatezza, integrità e disponibilità.
- Crittografia simmetrica e a chiave pubblica (AES, RSA) e firme digitali.
- Sicurezza delle reti: firewall, VPN e protocolli TLS.
- Vulnerabilità delle applicazioni web e difese.`,
  },
  {
    id: 'x-lpc',
    side: 'host',
    code: '0512100084',
    title: 'Linguaggi di Programmazione e Compilatori',
    ects: 6,
    language: 'it',
    syllabus: `Obiettivi formativi:
- Analisi lessicale con espressioni regolari e automi a stati finiti.
- Grammatiche libere dal contesto e analisi sintattica discendente e ascendente.
- Costruzione di un compilatore per un linguaggio didattico: analisi semantica e generazione di codice.
- Sistemi di tipi dei linguaggi di programmazione.`,
  },
  {
    id: 'x-tw',
    side: 'host',
    code: '0512100090',
    title: 'Tecnologie Web',
    ects: 6,
    language: 'it',
    syllabus: `Contenuti:
- Il protocollo HTTP e l'architettura delle applicazioni web.
- HTML, CSS e JavaScript lato client.
- Sviluppo di API REST lato server.
- Accesso a database da applicazioni web.`,
  },
]
