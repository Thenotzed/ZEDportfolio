/* ==========================================================================
   Arcade Stage Select Data, Custom UI Mockups & Level Showcase Controller
   ========================================================================== */

export const STAGES = [
    {
        id: 'municipal-chatbot',
        code: 'STAGE 01',
        category: 'AI / NLP',
        title: 'Municipal Chatbot',
        subtitle: 'Machine Learning & NLP Project',
        // Set to a public repository URL when available, e.g. 'https://github.com/Thenotzed/municipal-chatbot'
        githubUrl: null,
        overview:
            'AI-powered inquiry chatbot built for the local government of San Fernando to streamline citizen access to municipal services and public information.',
        highlights: [
            'Developed an AI-powered inquiry chatbot for the local government of San Fernando to streamline public access to information.',
            'Fine-tuned a BERT NLP model on over 330 custom dataset cases to achieve high accuracy in intent recognition across English and local-language inputs.',
            'Implemented a robust Python (Flask) backend integrated with a ReactJS user interface, incorporating a data filter layer for PII protection.'
        ],
        tech: ['Python', 'BERT (Transformers/NLP)', 'Flask', 'ReactJS', 'PII Filter Layer'],
        screenshots: [
            {
                // Replace src with e.g. 'assets/stages/municipal-chatbot/ui-1.png' when screenshots are ready
                src: null,
                mockupKey: 'municipal-chat',
                label: 'San Fernando LGU Chat UI',
                caption: 'ReactJS citizen chat interface handling English and local-language queries with real-time BERT intent matching.'
            },
            {
                src: null,
                mockupKey: 'municipal-pii',
                label: 'BERT NLP & PII Filter Pipeline',
                caption: 'Flask inference pipeline: PII redaction filter -> 330+ case fine-tuned BERT classifier -> verified municipal reply.'
            }
        ]
    },
    {
        id: 'hitchhikers',
        code: 'STAGE 02',
        category: 'SPATIAL WEB',
        title: 'Hitchhikers',
        subtitle: 'Carpooling & Mapping Platform',
        // Set to a public repository URL when available, e.g. 'https://github.com/Thenotzed/hitchhikers'
        githubUrl: null,
        overview:
            'Dynamic ride-sharing web application connecting commuters along overlapping routes with open-source spatial visualization and containerized deployment.',
        highlights: [
            'Designed and built a dynamic web application that lets users connect and share rides based on shared routes.',
            'Integrated open-source mapping APIs to handle geolocation, route planning, and spatial visualization.',
            'Containerized application environments with Docker for consistent development, smooth deployment, and easy environment replication.'
        ],
        tech: ['Open-Source Mapping APIs', 'Docker', 'Geolocation & Routing', 'Full-Stack Web'],
        screenshots: [
            {
                src: null,
                mockupKey: 'hitchhikers-map',
                label: 'Spatial Route-Matching Map UI',
                caption: 'Interactive route overlap visualizer pairing drivers and riders via open-source geolocation and mapping APIs.'
            },
            {
                src: null,
                mockupKey: 'hitchhikers-docker',
                label: 'Ride Feed & Docker Stack',
                caption: 'Active commuter ride-match feed backed by Docker-containerized routing, API, and spatial services.'
            }
        ]
    },
    {
        id: 'smilesys',
        code: 'STAGE 03',
        category: 'SYSTEMS / iOS',
        title: 'Smilesys',
        subtitle: 'Dental Patient Management System',
        // Set to a public repository URL when available, e.g. 'https://github.com/Thenotzed/smilesys'
        githubUrl: null,
        overview:
            'Cross-platform desktop and iOS tablet dental practice system combining C++ core modules, Oracle DB record sync, and touch-drawn vector PDF charts.',
        highlights: [
            'Engineered a cross-platform desktop and mobile application for dental practices to record, manage, and sync patient records.',
            'Developed low-level system components in C++ and managed structured patient datasets on an Oracle database with data synchronization.',
            'Created custom touch-drawing tools that generate interactive vector annotations on exported PDF medical documents, optimized for iOS tablet interfaces.'
        ],
        tech: ['C++', 'Oracle DB', 'iOS Tablet UI', 'PDF Vector Annotations', 'Data Sync'],
        screenshots: [
            {
                src: null,
                mockupKey: 'smilesys-tablet',
                label: 'iOS Tablet Vector PDF Annotation UI',
                caption: 'Touch-optimized dental odontogram editor exporting interactive vector annotations directly onto medical PDF documents.'
            },
            {
                src: null,
                mockupKey: 'smilesys-sync',
                label: 'C++ Desktop & Oracle DB Sync',
                caption: 'Desktop clinical workstation syncing structured patient datasets with Oracle Database via low-level C++ modules.'
            }
        ]
    }
];

function renderMockupSvg(mockupKey) {
    const mockups = {
        'municipal-chat': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Mockup of Municipal Chatbot ReactJS Interface">
                <rect width="800" height="500" fill="#06070c"/>
                <rect x="24" y="20" width="752" height="460" fill="#0d0f17" stroke="#38f6ff" stroke-width="2"/>
                <rect x="24" y="20" width="752" height="44" fill="#131624" stroke="#262b3d" stroke-width="2"/>
                <circle cx="48" cy="42" r="6" fill="#4ade80"/>
                <text x="68" y="47" fill="#ffb000" font-family="monospace" font-size="16" font-weight="bold">SAN FERNANDO LGU // AI INQUIRY PORTAL</text>
                <rect x="610" y="30" width="150" height="24" fill="#06060a" stroke="#4ade80" stroke-width="1.5"/>
                <text x="685" y="46" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="12" font-weight="bold">BERT: 96.4% CONF</text>

                <!-- Left Sidebar -->
                <rect x="38" y="78" width="196" height="386" fill="#090b11" stroke="#262b3d" stroke-width="2"/>
                <text x="52" y="106" fill="#38f6ff" font-family="monospace" font-size="13" font-weight="bold">INTENT MODULES</text>
                <rect x="52" y="122" width="168" height="34" fill="#131624" stroke="#ffb000" stroke-width="1.5"/>
                <text x="62" y="144" fill="#ffb000" font-family="monospace" font-size="12">&gt; Business Permits</text>
                <rect x="52" y="166" width="168" height="34" fill="#0d0f17" stroke="#262b3d" stroke-width="1.5"/>
                <text x="62" y="188" fill="#9ca3b8" font-family="monospace" font-size="12">  Cedula &amp; Tax</text>
                <rect x="52" y="210" width="168" height="34" fill="#0d0f17" stroke="#262b3d" stroke-width="1.5"/>
                <text x="62" y="232" fill="#9ca3b8" font-family="monospace" font-size="12">  Civil Registry</text>
                <rect x="52" y="254" width="168" height="34" fill="#0d0f17" stroke="#262b3d" stroke-width="1.5"/>
                <text x="62" y="276" fill="#9ca3b8" font-family="monospace" font-size="12">  Health Advisories</text>
                <rect x="52" y="388" width="168" height="60" fill="#06060a" stroke="#262b3d" stroke-width="1.5"/>
                <text x="62" y="410" fill="#4ade80" font-family="monospace" font-size="11">PII FILTER: ACTIVE</text>
                <text x="62" y="430" fill="#9ca3b8" font-family="monospace" font-size="11">CASES: 330+ TRAINED</text>

                <!-- Chat Area -->
                <rect x="248" y="78" width="514" height="320" fill="#07090f" stroke="#262b3d" stroke-width="2"/>
                <rect x="396" y="100" width="346" height="58" fill="#182234" stroke="#38f6ff" stroke-width="1.5"/>
                <text x="412" y="122" fill="#38f6ff" font-family="monospace" font-size="11" font-weight="bold">CITIZEN (EN / KAPAMPANGAN / FIL)</text>
                <text x="412" y="144" fill="#f3ebd8" font-family="monospace" font-size="13">"Paano mag-renew ng business permit?"</text>

                <rect x="268" y="176" width="440" height="122" fill="#131624" stroke="#ffb000" stroke-width="1.5"/>
                <text x="284" y="198" fill="#ffb000" font-family="monospace" font-size="11" font-weight="bold">LGU BOT // INTENT: PERMIT_RENEWAL</text>
                <text x="284" y="222" fill="#f3ebd8" font-family="monospace" font-size="13">1. Bring Barangay Clearance &amp; Prior Permit</text>
                <text x="284" y="244" fill="#f3ebd8" font-family="monospace" font-size="13">2. Proceed to BPLO Window 2 (City Hall)</text>
                <text x="284" y="266" fill="#4ade80" font-family="monospace" font-size="12">[PII SCRUBBED • FLASK API 42ms]</text>

                <rect x="268" y="316" width="320" height="56" fill="#0d0f17" stroke="#262b3d" stroke-width="1.5"/>
                <text x="284" y="338" fill="#9ca3b8" font-family="monospace" font-size="11">QUICK ACTIONS</text>
                <text x="284" y="358" fill="#38f6ff" font-family="monospace" font-size="12">[ Office Hours ]  [ Requirements Checklist ]</text>

                <!-- Input Bar -->
                <rect x="248" y="410" width="414" height="54" fill="#090b11" stroke="#46506e" stroke-width="2"/>
                <text x="266" y="442" fill="#9ca3b8" font-family="monospace" font-size="14">Ask San Fernando City services...</text>
                <rect x="674" y="410" width="88" height="54" fill="#ffb000"/>
                <text x="718" y="443" text-anchor="middle" fill="#06060a" font-family="monospace" font-size="15" font-weight="bold">SEND</text>
            </svg>
        `,
        'municipal-pii': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Mockup of BERT NLP and PII Protection Pipeline">
                <rect width="800" height="500" fill="#06070c"/>
                <rect x="24" y="20" width="752" height="460" fill="#0d0f17" stroke="#ffb000" stroke-width="2"/>
                <rect x="24" y="20" width="752" height="44" fill="#131624" stroke="#262b3d" stroke-width="2"/>
                <text x="44" y="47" fill="#38f6ff" font-family="monospace" font-size="16" font-weight="bold">FLASK BACKEND // BERT NLP + PII GUARDRAIL</text>

                <!-- Pipeline Nodes -->
                <rect x="46" y="102" width="196" height="130" fill="#090b11" stroke="#38f6ff" stroke-width="2"/>
                <text x="62" y="128" fill="#38f6ff" font-family="monospace" font-size="13" font-weight="bold">1. REACT INPUT</text>
                <text x="62" y="158" fill="#f3ebd8" font-family="monospace" font-size="12">"Hi I'm Juan, my</text>
                <text x="62" y="178" fill="#ff3860" font-family="monospace" font-size="12">ID #4921-88</text>
                <text x="62" y="198" fill="#f3ebd8" font-family="monospace" font-size="12">where is BPLO?"</text>

                <path d="M248 167 L292 167" stroke="#ffb000" stroke-width="4"/>
                <polygon points="292,158 308,167 292,176" fill="#ffb000"/>

                <rect x="312" y="102" width="206" height="130" fill="#090b11" stroke="#ff3860" stroke-width="2"/>
                <text x="328" y="128" fill="#ff3860" font-family="monospace" font-size="13" font-weight="bold">2. PII DATA FILTER</text>
                <text x="328" y="158" fill="#9ca3b8" font-family="monospace" font-size="12">Regex + Entity Mask:</text>
                <text x="328" y="182" fill="#4ade80" font-family="monospace" font-size="12">[NAME] &amp; [ID_NUM]</text>
                <text x="328" y="204" fill="#4ade80" font-family="monospace" font-size="12">stripped pre-log</text>

                <path d="M524 167 L562 167" stroke="#ffb000" stroke-width="4"/>
                <polygon points="562,158 578,167 562,176" fill="#ffb000"/>

                <rect x="582" y="102" width="172" height="130" fill="#090b11" stroke="#ffb000" stroke-width="2"/>
                <text x="598" y="128" fill="#ffb000" font-family="monospace" font-size="13" font-weight="bold">3. BERT MODEL</text>
                <text x="598" y="158" fill="#f3ebd8" font-family="monospace" font-size="12">330+ LGU Cases</text>
                <text x="598" y="180" fill="#38f6ff" font-family="monospace" font-size="12">EN + Local Dialects</text>
                <text x="598" y="204" fill="#4ade80" font-family="monospace" font-size="12">Top Intent: 0.964</text>

                <!-- Telemetry Log Box -->
                <rect x="46" y="268" width="708" height="186" fill="#06060a" stroke="#262b3d" stroke-width="2"/>
                <text x="64" y="296" fill="#ffb000" font-family="monospace" font-size="13" font-weight="bold">INFERENCE TRACE LOG</text>
                <text x="64" y="326" fill="#9ca3b8" font-family="monospace" font-size="13">[FLASK] POST /api/chat 200 OK</text>
                <text x="64" y="352" fill="#4ade80" font-family="monospace" font-size="13">[PII]   Masked 2 sensitive entities prior to storage</text>
                <text x="64" y="378" fill="#38f6ff" font-family="monospace" font-size="13">[BERT]  Tokenized sequence -&gt; intent="BPLO_LOCATION" (96.4%)</text>
                <text x="64" y="404" fill="#f3ebd8" font-family="monospace" font-size="13">[REPLY] Returned verified San Fernando City Hall directory</text>
                <rect x="64" y="422" width="672" height="14" fill="#131624" stroke="#262b3d"/>
                <rect x="64" y="422" width="628" height="14" fill="#4ade80"/>
            </svg>
        `,
        'hitchhikers-map': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Mockup of Hitchhikers Spatial Carpooling Map UI">
                <rect width="800" height="500" fill="#06070c"/>
                <rect x="24" y="20" width="752" height="460" fill="#0a0e16" stroke="#38f6ff" stroke-width="2"/>
                <rect x="24" y="20" width="752" height="44" fill="#131624" stroke="#262b3d" stroke-width="2"/>
                <text x="44" y="47" fill="#38f6ff" font-family="monospace" font-size="16" font-weight="bold">HITCHHIKERS // SPATIAL ROUTE MATCHER</text>
                <text x="756" y="47" text-anchor="end" fill="#4ade80" font-family="monospace" font-size="13">OSM GEOLOCATION LIVE</text>

                <!-- Grid Streets -->
                <g stroke="#1b2436" stroke-width="2">
                    <line x1="280" y1="64" x2="280" y2="480"/>
                    <line x1="420" y1="64" x2="420" y2="480"/>
                    <line x1="560" y1="64" x2="560" y2="480"/>
                    <line x1="700" y1="64" x2="700" y2="480"/>
                    <line x1="250" y1="140" x2="776" y2="140"/>
                    <line x1="250" y1="240" x2="776" y2="240"/>
                    <line x1="250" y1="340" x2="776" y2="340"/>
                    <line x1="250" y1="420" x2="776" y2="420"/>
                </g>

                <!-- Shared Route Polyline -->
                <polyline points="310,415 390,340 480,310 560,225 695,125" fill="none" stroke="#38f6ff" stroke-width="7"/>
                <polyline points="390,340 480,310 560,225" fill="none" stroke="#ffb000" stroke-width="5" stroke-dasharray="10 6"/>

                <!-- Map Pins -->
                <circle cx="310" cy="415" r="11" fill="#4ade80" stroke="#06060a" stroke-width="3"/>
                <text x="328" y="420" fill="#4ade80" font-family="monospace" font-size="12" font-weight="bold">DRIVER ORIGIN</text>
                <circle cx="390" cy="340" r="10" fill="#ffb000" stroke="#06060a" stroke-width="3"/>
                <text x="406" y="356" fill="#ffb000" font-family="monospace" font-size="12" font-weight="bold">PICKUP MATCH</text>
                <circle cx="560" cy="225" r="10" fill="#ffb000" stroke="#06060a" stroke-width="3"/>
                <text x="576" y="230" fill="#ffb000" font-family="monospace" font-size="12" font-weight="bold">DROP-OFF</text>
                <circle cx="695" cy="125" r="11" fill="#ff3860" stroke="#06060a" stroke-width="3"/>
                <text x="575" y="108" fill="#ff3860" font-family="monospace" font-size="12" font-weight="bold">DESTINATION</text>

                <!-- Left Ride Sidebar -->
                <rect x="24" y="64" width="234" height="416" fill="#0d0f17" stroke="#262b3d" stroke-width="2"/>
                <text x="40" y="96" fill="#ffb000" font-family="monospace" font-size="13" font-weight="bold">SHARED ROUTES (3)</text>

                <rect x="38" y="114" width="206" height="96" fill="#131624" stroke="#ffb000" stroke-width="2"/>
                <text x="50" y="138" fill="#f3ebd8" font-family="monospace" font-size="13" font-weight="bold">San Fernando -&gt; Clark</text>
                <text x="50" y="160" fill="#38f6ff" font-family="monospace" font-size="12">Overlap: 88% • 2 Seats</text>
                <text x="50" y="192" fill="#4ade80" font-family="monospace" font-size="12">[ JOIN ROUTE ]</text>

                <rect x="38" y="224" width="206" height="88" fill="#090b11" stroke="#262b3d" stroke-width="2"/>
                <text x="50" y="248" fill="#f3ebd8" font-family="monospace" font-size="13" font-weight="bold">Angeles -&gt; Bacolor</text>
                <text x="50" y="270" fill="#9ca3b8" font-family="monospace" font-size="12">Overlap: 74% • 1 Seat</text>
                <text x="50" y="294" fill="#38f6ff" font-family="monospace" font-size="12">ETA: 12 mins</text>

                <rect x="38" y="326" width="206" height="136" fill="#06060a" stroke="#262b3d" stroke-width="1.5"/>
                <text x="50" y="352" fill="#38f6ff" font-family="monospace" font-size="12" font-weight="bold">SPATIAL METRICS</text>
                <text x="50" y="378" fill="#9ca3b8" font-family="monospace" font-size="12">Route Dist : 18.4 km</text>
                <text x="50" y="400" fill="#9ca3b8" font-family="monospace" font-size="12">Detour Cost: +1.2 km</text>
                <text x="50" y="422" fill="#4ade80" font-family="monospace" font-size="12">Docker API : HEALTHY</text>
            </svg>
        `,
        'hitchhikers-docker': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Mockup of Hitchhikers Docker Container Architecture">
                <rect width="800" height="500" fill="#06070c"/>
                <rect x="24" y="20" width="752" height="460" fill="#0d0f17" stroke="#ffb000" stroke-width="2"/>
                <rect x="24" y="20" width="752" height="44" fill="#131624" stroke="#262b3d" stroke-width="2"/>
                <text x="44" y="47" fill="#ffb000" font-family="monospace" font-size="16" font-weight="bold">DOCKER COMPOSE // MULTI-SERVICE STACK</text>

                <rect x="52" y="96" width="212" height="186" fill="#090b11" stroke="#38f6ff" stroke-width="2"/>
                <text x="70" y="126" fill="#38f6ff" font-family="monospace" font-size="14" font-weight="bold">web-client</text>
                <text x="70" y="154" fill="#4ade80" font-family="monospace" font-size="12">STATUS: RUNNING</text>
                <text x="70" y="182" fill="#9ca3b8" font-family="monospace" font-size="12">PORT  : 3000:3000</text>
                <text x="70" y="208" fill="#9ca3b8" font-family="monospace" font-size="12">MAP   : Leaflet/OSM</text>
                <text x="70" y="234" fill="#9ca3b8" font-family="monospace" font-size="12">UI    : Ride Board</text>

                <rect x="294" y="96" width="212" height="186" fill="#090b11" stroke="#ffb000" stroke-width="2"/>
                <text x="312" y="126" fill="#ffb000" font-family="monospace" font-size="14" font-weight="bold">routing-api</text>
                <text x="312" y="154" fill="#4ade80" font-family="monospace" font-size="12">STATUS: RUNNING</text>
                <text x="312" y="182" fill="#9ca3b8" font-family="monospace" font-size="12">PORT  : 8080:8080</text>
                <text x="312" y="208" fill="#9ca3b8" font-family="monospace" font-size="12">MATCH : Polyline</text>
                <text x="312" y="234" fill="#9ca3b8" font-family="monospace" font-size="12">GEO   : Open Source</text>

                <rect x="536" y="96" width="212" height="186" fill="#090b11" stroke="#4ade80" stroke-width="2"/>
                <text x="554" y="126" fill="#4ade80" font-family="monospace" font-size="14" font-weight="bold">spatial-db</text>
                <text x="554" y="154" fill="#4ade80" font-family="monospace" font-size="12">STATUS: HEALTHY</text>
                <text x="554" y="182" fill="#9ca3b8" font-family="monospace" font-size="12">PORT  : 5432:5432</text>
                <text x="554" y="208" fill="#9ca3b8" font-family="monospace" font-size="12">VOL   : pgdata</text>
                <text x="554" y="234" fill="#9ca3b8" font-family="monospace" font-size="12">SYNC  : Replicated</text>

                <rect x="52" y="312" width="696" height="142" fill="#06060a" stroke="#262b3d" stroke-width="2"/>
                <text x="70" y="340" fill="#ffb000" font-family="monospace" font-size="13" font-weight="bold">$ docker compose up --build</text>
                <text x="70" y="368" fill="#4ade80" font-family="monospace" font-size="13">[+] Running 3/3 containers healthy on hitchhikers-net</text>
                <text x="70" y="396" fill="#38f6ff" font-family="monospace" font-size="13">    -&gt; Environment parity verified (dev / staging / prod)</text>
                <text x="70" y="424" fill="#9ca3b8" font-family="monospace" font-size="13">    -&gt; Geolocation tiles &amp; route matcher ready</text>
            </svg>
        `,
        'smilesys-tablet': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Mockup of Smilesys iOS Tablet Vector PDF Annotation UI">
                <rect width="800" height="500" fill="#06070c"/>
                <!-- iOS Tablet Bezel -->
                <rect x="44" y="22" width="712" height="456" rx="16" fill="#131624" stroke="#46506e" stroke-width="3"/>
                <rect x="74" y="40" width="652" height="420" fill="#090c14" stroke="#38f6ff" stroke-width="2"/>

                <!-- App Header -->
                <rect x="74" y="40" width="652" height="42" fill="#101522" stroke="#262b3d" stroke-width="2"/>
                <text x="92" y="66" fill="#ffb000" font-family="monospace" font-size="15" font-weight="bold">SMILESYS iOS // PATIENT CHART #0418</text>
                <rect x="556" y="49" width="154" height="24" fill="#ffb000"/>
                <text x="633" y="65" text-anchor="middle" fill="#06060a" font-family="monospace" font-size="12" font-weight="bold">EXPORT VECTOR PDF</text>

                <!-- Left Touch Drawing Toolbar -->
                <rect x="90" y="98" width="136" height="344" fill="#0d0f17" stroke="#262b3d" stroke-width="2"/>
                <text x="104" y="124" fill="#38f6ff" font-family="monospace" font-size="12" font-weight="bold">VECTOR TOOLS</text>
                <rect x="104" y="140" width="108" height="34" fill="#182234" stroke="#38f6ff" stroke-width="1.5"/>
                <text x="158" y="162" text-anchor="middle" fill="#38f6ff" font-family="monospace" font-size="12">PEN (TOUCH)</text>
                <rect x="104" y="184" width="108" height="34" fill="#131624" stroke="#262b3d"/>
                <text x="158" y="206" text-anchor="middle" fill="#9ca3b8" font-family="monospace" font-size="12">HIGHLIGHT</text>
                <rect x="104" y="228" width="108" height="34" fill="#131624" stroke="#262b3d"/>
                <text x="158" y="250" text-anchor="middle" fill="#9ca3b8" font-family="monospace" font-size="12">ERASER</text>
                <text x="104" y="294" fill="#9ca3b8" font-family="monospace" font-size="11">INK PALETTE</text>
                <circle cx="122" cy="316" r="10" fill="#ff3860" stroke="#f3ebd8" stroke-width="2"/>
                <circle cx="152" cy="316" r="10" fill="#38f6ff"/>
                <circle cx="182" cy="316" r="10" fill="#ffb000"/>
                <text x="104" y="370" fill="#4ade80" font-family="monospace" font-size="11">SYNC: ORACLE DB</text>
                <text x="104" y="390" fill="#9ca3b8" font-family="monospace" font-size="11">PATHS: 4 VECTORS</text>

                <!-- Dental Odontogram PDF Canvas -->
                <rect x="242" y="98" width="468" height="344" fill="#06080e" stroke="#262b3d" stroke-width="2"/>
                <text x="260" y="126" fill="#f3ebd8" font-family="monospace" font-size="13" font-weight="bold">UPPER / LOWER ARCH ODONTOGRAM (PDF LAYER)</text>

                <!-- Upper Teeth Boxes -->
                <g fill="#131624" stroke="#46506e" stroke-width="2">
                    <rect x="264" y="154" width="42" height="54"/>
                    <rect x="316" y="154" width="42" height="54"/>
                    <rect x="368" y="154" width="42" height="54"/>
                    <rect x="420" y="154" width="42" height="54"/>
                    <rect x="472" y="154" width="42" height="54"/>
                    <rect x="524" y="154" width="42" height="54"/>
                    <rect x="576" y="154" width="42" height="54"/>
                    <rect x="628" y="154" width="42" height="54"/>
                </g>

                <!-- Lower Teeth Boxes -->
                <g fill="#131624" stroke="#46506e" stroke-width="2">
                    <rect x="264" y="280" width="42" height="54"/>
                    <rect x="316" y="280" width="42" height="54"/>
                    <rect x="368" y="280" width="42" height="54"/>
                    <rect x="420" y="280" width="42" height="54"/>
                    <rect x="472" y="280" width="42" height="54"/>
                    <rect x="524" y="280" width="42" height="54"/>
                    <rect x="576" y="280" width="42" height="54"/>
                    <rect x="628" y="280" width="42" height="54"/>
                </g>

                <!-- Interactive Freehand Vector Annotations -->
                <circle cx="389" cy="181" r="24" fill="none" stroke="#ff3860" stroke-width="3.5"/>
                <path d="M472 280 Q502 315 514 332 M514 280 Q482 310 472 332" fill="none" stroke="#38f6ff" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M540 245 C565 225, 610 232, 650 212" fill="none" stroke="#ffb000" stroke-width="3" stroke-dasharray="6 4"/>
                <text x="264" y="396" fill="#ffb000" font-family="monospace" font-size="12">NOTE: #13 Composite Restoration • #46 Crown Prep (Vector Path Stored)</text>
            </svg>
        `,
        'smilesys-sync': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Mockup of Smilesys C++ Desktop and Oracle DB Sync">
                <rect width="800" height="500" fill="#06070c"/>
                <rect x="24" y="20" width="752" height="460" fill="#0d0f17" stroke="#ffb000" stroke-width="2"/>
                <rect x="24" y="20" width="752" height="44" fill="#131624" stroke="#262b3d" stroke-width="2"/>
                <text x="44" y="47" fill="#ffb000" font-family="monospace" font-size="16" font-weight="bold">SMILESYS DESKTOP (C++) // ORACLE DB SYNC</text>
                <text x="756" y="47" text-anchor="end" fill="#4ade80" font-family="monospace" font-size="13">ORACLE SYNC: 100%</text>

                <!-- Patient Table -->
                <rect x="44" y="84" width="712" height="218" fill="#090b11" stroke="#262b3d" stroke-width="2"/>
                <rect x="44" y="84" width="712" height="36" fill="#131624" stroke="#262b3d" stroke-width="2"/>
                <text x="64" y="107" fill="#38f6ff" font-family="monospace" font-size="13" font-weight="bold">PATIENT_ID    CLINICAL RECORD              DEVICE        PDF_VECTOR    SYNC</text>
                <text x="64" y="148" fill="#f3ebd8" font-family="monospace" font-size="13">PT-0418       Odontogram + Restoration     iPad Pro      Exported      [OK]</text>
                <text x="64" y="182" fill="#f3ebd8" font-family="monospace" font-size="13">PT-0419       Orthodontic Follow-Up        Desktop C++   Archived      [OK]</text>
                <text x="64" y="216" fill="#ffb000" font-family="monospace" font-size="13">PT-0420       Root Canal Vector Notes      iPad Air      Pending       [SYNCING]</text>
                <text x="64" y="250" fill="#9ca3b8" font-family="monospace" font-size="13">PT-0421       Annual Prophylaxis           Desktop C++   Exported      [OK]</text>

                <!-- C++ Engine + Oracle DB Status -->
                <rect x="44" y="322" width="344" height="136" fill="#06060a" stroke="#38f6ff" stroke-width="2"/>
                <text x="62" y="350" fill="#38f6ff" font-family="monospace" font-size="13" font-weight="bold">C++ CORE SYSTEM LAYER</text>
                <text x="62" y="380" fill="#9ca3b8" font-family="monospace" font-size="12">• Low-level memory &amp; PDF stream writer</text>
                <text x="62" y="404" fill="#9ca3b8" font-family="monospace" font-size="12">• Offline queue reconciliation</text>
                <text x="62" y="428" fill="#4ade80" font-family="monospace" font-size="12">• Cross-platform desktop + iOS bridge</text>

                <rect x="412" y="322" width="344" height="136" fill="#06060a" stroke="#ffb000" stroke-width="2"/>
                <text x="430" y="350" fill="#ffb000" font-family="monospace" font-size="13" font-weight="bold">ORACLE DATABASE SYNC</text>
                <text x="430" y="380" fill="#9ca3b8" font-family="monospace" font-size="12">• Structured patient schema verified</text>
                <text x="430" y="404" fill="#9ca3b8" font-family="monospace" font-size="12">• Vector annotation blobs checksummed</text>
                <text x="430" y="428" fill="#4ade80" font-family="monospace" font-size="12">• Last commit: 0 errors</text>
            </svg>
        `
    };

    return mockups[mockupKey] || mockups['municipal-chat'];
}

export class StageController {
    constructor(audio) {
        this.audio = audio;
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.loaderEl = document.getElementById('stage-loader');
        this.loaderCodeEl = document.getElementById('stage-loader-code');
        this.loaderTitleEl = document.getElementById('stage-loader-title');
        this.loaderSubEl = document.getElementById('stage-loader-sub');
        this.loaderStatusEl = document.getElementById('stage-loader-status');
        this.loaderPctEl = document.getElementById('stage-loader-pct');
        this.loaderSegments = Array.from(document.querySelectorAll('#stage-loader-bar .px-seg'));

        this.modalEl = document.getElementById('stage-modal');
        this.modalCodeEl = document.getElementById('stage-modal-code');
        this.modalCatEl = document.getElementById('stage-modal-cat');
        this.modalTitleEl = document.getElementById('stage-modal-title');
        this.modalSubtitleEl = document.getElementById('stage-modal-subtitle');
        this.modalOverviewEl = document.getElementById('stage-modal-overview');
        this.modalHighlightsEl = document.getElementById('stage-modal-highlights');
        this.modalTechEl = document.getElementById('stage-modal-tech');
        this.modalRepoSlotEl = document.getElementById('stage-modal-repo');

        this.viewportEl = document.getElementById('stage-viewport-media');
        this.captureBadgeEl = document.getElementById('stage-capture-badge');
        this.captureCountEl = document.getElementById('stage-capture-count');
        this.captureCaptionEl = document.getElementById('stage-capture-caption');
        this.thumbsEl = document.getElementById('stage-thumbs');
        this.prevShotBtn = document.getElementById('stage-shot-prev');
        this.nextShotBtn = document.getElementById('stage-shot-next');
        this.closeBtn = document.getElementById('stage-modal-close');
        this.prevStageBtn = document.getElementById('stage-prev-btn');
        this.nextStageBtn = document.getElementById('stage-next-btn');

        this.stageCards = Array.from(document.querySelectorAll('.stage-tab-card[data-stage-id]'));

        this.activeStageIndex = 0;
        this.activeShotIndex = 0;
        this.isLoading = false;
        this.isOpen = false;
        this.lastTriggerEl = null;
        this.loadTimers = [];

        if (!this.modalEl || this.stageCards.length === 0) return;
        this._bindEvents();
    }

    _clearLoadTimers() {
        this.loadTimers.forEach((id) => window.clearTimeout(id));
        this.loadTimers = [];
    }

    _bindEvents() {
        this.stageCards.forEach((card) => {
            card.addEventListener('mouseenter', () => this.audio?.playMenuHover?.());
            card.addEventListener('click', () => {
                this.lastTriggerEl = card;
                this.openStageById(card.dataset.stageId);
            });
        });

        this.loaderEl?.addEventListener('click', () => {
            if (this.isLoading) {
                this._finishLoadingAndShowModal();
            }
        });

        this.closeBtn?.addEventListener('click', () => this.close());
        this.prevShotBtn?.addEventListener('click', () => this.stepShot(-1));
        this.nextShotBtn?.addEventListener('click', () => this.stepShot(1));

        this.prevStageBtn?.addEventListener('click', () => {
            const nextIdx = (this.activeStageIndex - 1 + STAGES.length) % STAGES.length;
            this.openStageByIndex(nextIdx, true);
        });

        this.nextStageBtn?.addEventListener('click', () => {
            const nextIdx = (this.activeStageIndex + 1) % STAGES.length;
            this.openStageByIndex(nextIdx, true);
        });

        document.addEventListener('keydown', (e) => {
            if (!this.isLoading && !this.isOpen) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                this.close();
                return;
            }

            if (this.isOpen) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    this.stepShot(-1);
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    this.stepShot(1);
                }
            }
        });
    }

    openStageById(stageId) {
        const idx = STAGES.findIndex((s) => s.id === stageId);
        if (idx >= 0) {
            this.openStageByIndex(idx, false);
        }
    }

    openStageByIndex(idx, quickSwitch = false) {
        this._clearLoadTimers();
        this.activeStageIndex = idx;
        this.activeShotIndex = 0;

        const stage = STAGES[idx];
        this.audio?.playStageSelect?.();

        if (this.prefersReducedMotion || !this.loaderEl) {
            this._finishLoadingAndShowModal();
            return;
        }

        this.isLoading = true;
        document.body.classList.add('stage-open');

        if (this.isOpen) {
            this.modalEl.hidden = true;
            this.isOpen = false;
        }

        this.loaderCodeEl.textContent = `${stage.code} // ${stage.category}`;
        this.loaderTitleEl.textContent = stage.title;
        this.loaderSubEl.textContent = stage.subtitle;
        this._setLoaderProgress(0, 'INITIALIZING CARTRIDGE...');
        this.loaderEl.hidden = false;

        const steps = quickSwitch
            ? [
                  { delay: 80, pct: 40, text: 'LOADING UI CAPTURES...' },
                  { delay: 200, pct: 80, text: 'MOUNTING STAGE BRIEFING...' },
                  { delay: 320, pct: 100, text: 'STAGE READY!' }
              ]
            : [
                  { delay: 140, pct: 30, text: 'READING ROM HEADER...' },
                  { delay: 360, pct: 65, text: 'LOADING UI CAPTURES...' },
                  { delay: 600, pct: 90, text: 'MOUNTING STAGE BRIEFING...' },
                  { delay: 780, pct: 100, text: 'STAGE READY!' }
              ];

        steps.forEach((step, stepIdx) => {
            const id = window.setTimeout(() => {
                if (!this.isLoading) return;
                this._setLoaderProgress(step.pct, step.text);
                if (step.pct < 100) {
                    this.audio?.playLevelLoadTick?.(stepIdx);
                } else {
                    this.audio?.playLevelReady?.();
                }
            }, step.delay);
            this.loadTimers.push(id);
        });

        const doneDelay = quickSwitch ? 420 : 940;
        const doneId = window.setTimeout(() => {
            if (this.isLoading) {
                this._finishLoadingAndShowModal();
            }
        }, doneDelay);
        this.loadTimers.push(doneId);
    }

    _setLoaderProgress(pct, statusText) {
        if (this.loaderStatusEl) this.loaderStatusEl.textContent = statusText;
        if (this.loaderPctEl) this.loaderPctEl.textContent = `${pct}%`;

        const filledCount = Math.round((pct / 100) * this.loaderSegments.length);
        this.loaderSegments.forEach((seg, i) => {
            seg.classList.toggle('is-on', i < filledCount);
        });
    }

    _finishLoadingAndShowModal() {
        this._clearLoadTimers();
        this.isLoading = false;
        if (this.loaderEl) this.loaderEl.hidden = true;

        this._renderStageModal();
        this.modalEl.hidden = false;
        this.modalEl.scrollTop = 0;
        this.isOpen = true;
        document.body.classList.add('stage-open');
        this.closeBtn?.focus({ preventScroll: true });
    }

    _renderStageModal() {
        const stage = STAGES[this.activeStageIndex];
        this.modalCodeEl.textContent = stage.code;
        this.modalCatEl.textContent = stage.category;
        this.modalTitleEl.textContent = stage.title;
        this.modalSubtitleEl.textContent = stage.subtitle;
        this.modalOverviewEl.textContent = stage.overview;

        // CV Bullet Highlights
        this.modalHighlightsEl.innerHTML = '';
        stage.highlights.forEach((bullet) => {
            const li = document.createElement('li');
            li.textContent = bullet;
            this.modalHighlightsEl.appendChild(li);
        });

        // Tech Tags
        this.modalTechEl.innerHTML = '';
        stage.tech.forEach((tag, idx) => {
            const span = document.createElement('span');
            span.className = 'px-tag' + (idx === 0 ? ' px-tag--amber' : idx === 1 ? ' px-tag--cyan' : '');
            span.textContent = tag;
            this.modalTechEl.appendChild(span);
        });

        // Conditional GitHub Link (or Private Repo badge when unavailable)
        this.modalRepoSlotEl.innerHTML = '';
        if (stage.githubUrl) {
            const link = document.createElement('a');
            link.href = stage.githubUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'px-btn px-btn--primary';
            link.innerHTML = '<i class="fab fa-github" aria-hidden="true"></i><span>VIEW ON GITHUB</span>';
            this.modalRepoSlotEl.appendChild(link);
        } else {
            const badge = document.createElement('div');
            badge.className = 'stage-private-badge';
            badge.innerHTML = '<i class="fas fa-lock" aria-hidden="true"></i><span>PRIVATE REPO // SOURCE RESTRICTED</span>';
            this.modalRepoSlotEl.appendChild(badge);
        }

        // Gallery Thumbnails
        this.thumbsEl.innerHTML = '';
        stage.screenshots.forEach((shot, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'stage-thumb-btn';
            btn.textContent = `0${idx + 1}: ${shot.label}`;
            btn.addEventListener('click', () => {
                this.activeShotIndex = idx;
                this.audio?.playMenuHover?.();
                this._renderActiveShot();
            });
            this.thumbsEl.appendChild(btn);
        });

        this._renderActiveShot();
    }

    _renderActiveShot() {
        const stage = STAGES[this.activeStageIndex];
        const shots = stage.screenshots;
        const shot = shots[this.activeShotIndex] || shots[0];

        this.captureCountEl.textContent = `0${this.activeShotIndex + 1} / 0${shots.length}`;
        this.captureCaptionEl.textContent = shot.caption;

        this.viewportEl.innerHTML = '';
        if (shot.src) {
            const img = document.createElement('img');
            img.src = shot.src;
            img.alt = `${stage.title} — ${shot.label}`;
            img.className = 'stage-viewport-img';
            img.addEventListener('error', () => {
                this.viewportEl.innerHTML = renderMockupSvg(shot.mockupKey);
                this.captureBadgeEl.textContent = 'UI MOCKUP // PREVIEW';
            });
            this.viewportEl.appendChild(img);
            this.captureBadgeEl.textContent = 'UI CAPTURE // LIVE';
        } else {
            this.viewportEl.innerHTML = renderMockupSvg(shot.mockupKey);
            this.captureBadgeEl.textContent = 'UI MOCKUP // PREVIEW';
        }

        const thumbButtons = this.thumbsEl.querySelectorAll('.stage-thumb-btn');
        thumbButtons.forEach((btn, idx) => {
            btn.classList.toggle('is-active', idx === this.activeShotIndex);
        });
    }

    stepShot(delta) {
        const shots = STAGES[this.activeStageIndex].screenshots;
        this.activeShotIndex = (this.activeShotIndex + delta + shots.length) % shots.length;
        this.audio?.playMenuHover?.();
        this._renderActiveShot();
    }

    close(silent = false) {
        this._clearLoadTimers();
        const wasOpenOrLoading = this.isOpen || this.isLoading;
        this.isLoading = false;
        this.isOpen = false;

        if (this.loaderEl) this.loaderEl.hidden = true;
        if (this.modalEl) this.modalEl.hidden = true;
        document.body.classList.remove('stage-open');

        if (wasOpenOrLoading && !silent) {
            this.audio?.playStageClose?.();
            this.lastTriggerEl?.focus({ preventScroll: true });
        }
    }
}
