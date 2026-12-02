/* ==========================================================================
   Arcade Stage Select Data, Custom UI Mockups & Level Showcase Controller
   ========================================================================== */

export const STAGES = [
    {
        id: 'municipal-chatbot',
        code: '01',
        category: 'AI & NLP',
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
                src: 'assets/stages/municipal-chatbot/portal-chat.jpg',
                mockupKey: 'municipal-chat',
                label: 'Citizen Portal',
                caption: 'City of San Fernando public portal with the 24/7 bilingual (English/Filipino) BERT Municipal Assistant and privacy guardrails.'
            },
            {
                src: 'assets/stages/municipal-chatbot/ticket-escalation.jpg',
                mockupKey: 'municipal-pii',
                label: 'Ticket Escalation',
                caption: 'Unresolved inquiry escalation form attaching conversation context with RA 10173 (Data Privacy Act) consent.'
            },
            {
                src: 'assets/stages/municipal-chatbot/admin-dashboard.png',
                mockupKey: 'municipal-pii',
                label: 'Admin Dashboard',
                caption: 'SF Admin system overview tracking live citizen inquiries, AI auto-resolution rates, peak days, and top municipal topics.'
            },
            {
                src: 'assets/stages/municipal-chatbot/bert-evaluation.jpg',
                mockupKey: 'municipal-pii',
                label: 'BERT Evaluation',
                caption: 'Intent classification evaluation logs across 4,455 bilingual test cases with 90.1% high-confidence predictions (>= 0.8).'
            }
        ]
    },
    {
        id: 'hitchhikers',
        code: '02',
        category: 'Spatial Web',
        title: 'Hitchhikers',
        subtitle: 'Carpooling & Mapping Platform',
        githubUrl: 'https://github.com/PhrotonX/hitchhikers',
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
                src: 'assets/stages/hitchhikers/route-map.jpg',
                mockupKey: 'hitchhikers-map',
                label: 'Route-Matching Map',
                caption: 'Leaflet & OpenStreetMap routing interface calculating multi-stop corridors, turn-by-turn directions, and ride creation controls.'
            },
            {
                src: 'assets/stages/hitchhikers/driver-dashboard.jpg',
                mockupKey: 'hitchhikers-docker',
                label: 'Driver Dashboard',
                caption: 'Driver workspace showing approval status, vehicle details, availability toggle, and incoming passenger pickup/drop-off requests.'
            },
            {
                src: 'assets/stages/hitchhikers/landing.jpg',
                mockupKey: 'hitchhikers-map',
                label: 'Landing Page',
                caption: 'Hitchhike landing page introducing shared commuter rides and onboarding flows for drivers and passengers.'
            }
        ]
    },
    {
        id: 'smilesys',
        code: '03',
        category: 'Systems & iOS',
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
                src: 'assets/stages/smilesys/appointments.png',
                mockupKey: 'smilesys-sync',
                label: 'Appointments & Patient Records UI',
                caption: 'SmileSys desktop workstation displaying the monthly appointment calendar alongside daily patient records and quick contact actions.'
            },
            {
                src: null,
                mockupKey: 'smilesys-tablet',
                label: 'iOS Tablet Vector PDF Annotation UI',
                caption: 'Touch-optimized dental odontogram editor exporting interactive vector annotations directly onto medical PDF documents.'
            }
        ]
    },
    {
        id: 'compawnions',
        code: '04',
        category: 'Dynamic Web',
        title: 'Compawnions',
        subtitle: 'Dynamic Website · Mar – May 2025',
        githubUrl: 'https://github.com/PhrotonX/theCompawnions',
        overview:
            'Dynamic pet companion website built as a collaborative school group project, where I served as co-developer focusing on interactive scripts and selected pages.',
        highlights: [
            'Collaborated as a co-developer on a university group web project developed from March to May 2025.',
            'Responsible for building client-side JavaScript scripts and implementing dedicated pages across the site.',
            'Built cleanly with vanilla HTML, CSS, and JavaScript.'
        ],
        tech: ['HTML', 'CSS', 'JavaScript'],
        screenshots: [
            {
                src: 'assets/stages/compawnions/landing.jpg',
                mockupKey: 'municipal-chat',
                label: 'Landing Page Preview',
                caption: 'The Compawnions dynamic website landing page featuring site search, navigation menu, and pet companion hero section.'
            }
        ]
    },
    {
        id: 'agap-ai',
        code: '05',
        category: 'PWA · AI Safety',
        title: 'AGAP.AI',
        subtitle: 'Family Check-In PWA · Zero to Hero Launchpad Hackathon',
        liveUrl: 'https://agap-ai-sigma.vercel.app',
        githubUrl: 'https://github.com/Thenotzed/CRINKLE_ROBOTICS_GROUP_Z',
        overview:
            'Moments, not tracking. A family check-in PWA for people who live alone — your family sees the moments you choose to share, pinned where they happened, while AI summarizes daily wellbeing and alerts family when someone needs a call.',
        highlights: [
            'Interactive Leaflet family map with Auto/Street/Satellite views, avatar pins at each member\'s latest visible check-in, 48-hour dotted trail view, OFW abroad local-time chips, and a draggable 3-detent bottom sheet.',
            'BeReal-style check-in composer (camera/gallery photo, video, or voice note with optional selfie inset, Taglish captions, and per-check-in audience), full-screen Story Viewer, Memories calendar, and Messenger-style family chat.',
            'Privacy-filtered wellbeing scoring and AI summaries via Next.js API routes (/api/analyze-checkin, /api/day-summary) supporting Gemini, Claude, or OpenAI with browser frame extraction (15%, 50%, 85%) and Taglish negation-aware on-device fallback.',
            '2-second hold-to-send SOS alert that shares location for that emergency only, plus an installable mobile PWA (Web App Manifest & Service Worker offline caching) and Viewing-As demo switcher.'
        ],
        tech: [
            'Next.js (App Router)',
            'TypeScript',
            'Leaflet',
            'Supabase',
            'PWA & Service Worker',
            'Gemini / Claude / OpenAI APIs'
        ],
        screenshots: [
            {
                src: 'assets/stages/agap-ai/sos-map.jpg',
                mockupKey: 'hitchhikers-map',
                label: 'Family Map & SOS',
                caption: 'Interactive Leaflet family map with draggable 3-detent bottom sheet, 48h trails, OFW status chips, and active SOS alert with one-tap "I\'m safe" confirmation.'
            },
            {
                src: 'assets/stages/agap-ai/story-viewer.jpg',
                mockupKey: 'hitchhikers-map',
                label: 'Story Viewer & AI Summary',
                caption: 'Full-screen check-in story viewer displaying AI-generated wellbeing summaries, Taglish captions, location pins, and family reactions.'
            },
            {
                src: 'assets/stages/agap-ai/family-chat.jpg',
                mockupKey: 'hitchhikers-docker',
                label: 'Family Group Chat',
                caption: 'Messenger-style family circle chat with Taglish quick replies, stickers, voice notes, and per-member threads across local and OFW time zones.'
            }
        ]
    },
    {
        id: 'sospampanga',
        code: '06',
        category: 'Mobile App',
        title: 'SOSPampanga',
        subtitle: 'Mobile Application · Sep – Nov 2025',
        githubUrl: null,
        overview:
            'Academic mobile emergency alert application built to allow anonymous users to trigger live emergency alerts that notify other connected device instances online.',
        highlights: [
            'Built the Android client in MIT App Inventor with live GPS coordinates, Pampanga emergency hotline map pins (PNP, BFP, CDRRMO), hold-to-call SOS button, survival tips, and quick-access tools.',
            'Engineered the server-side backend in ASP.NET Core and hosted it on Microsoft Azure.',
            'Integrated Google Firebase to broadcast live emergency alerts across active online device instances.'
        ],
        tech: ['MIT App Inventor', 'ASP.NET Core', 'Microsoft Azure', 'Google Firebase'],
        screenshots: [
            {
                src: 'assets/stages/sospampanga/app-ui.jpg',
                mockupKey: 'hitchhikers-map',
                label: 'Mobile SOS & Hotlines Map',
                caption: 'SOSPampanga Android interface showing San Fernando emergency hotlines (PNP, BFP, CDRRMO), live GPS coordinates, and the hold-to-call SOS trigger.'
            },
            {
                src: 'assets/stages/sospampanga/app-inventor-blocks.jpg',
                mockupKey: 'hitchhikers-docker',
                label: 'MIT App Inventor Logic',
                caption: 'Client-side MIT App Inventor block architecture handling GPS location listeners, map pin updates, and live emergency alert dispatches.'
            }
        ]
    }
];

function renderMockupSvg(mockupKey) {
    const sans = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    const mono = "'JetBrains Mono', ui-monospace, monospace";
    const mockups = {
        'municipal-chat': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Municipal Chatbot ReactJS Interface Preview">
                <rect width="800" height="500" fill="#080a0f"/>
                <!-- Window Frame -->
                <rect x="24" y="20" width="752" height="460" rx="10" fill="#0d1018" stroke="#222736" stroke-width="1"/>
                <!-- Top Bar -->
                <path d="M24 30 a10 10 0 0 1 10 -10 h732 a10 10 0 0 1 10 10 v34 h-752 z" fill="#111520"/>
                <line x1="24" y1="64" x2="776" y2="64" stroke="#1e2331" stroke-width="1"/>
                <circle cx="48" cy="42" r="4" fill="#4ade80"/>
                <text x="62" y="46" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">San Fernando Citizen Portal</text>
                <text x="244" y="46" fill="#6f778a" font-family="${mono}" font-size="11">/ inquiry-assistant</text>
                <rect x="646" y="30" width="112" height="24" rx="5" fill="#161b28" stroke="#262c3d" stroke-width="1"/>
                <text x="702" y="45" text-anchor="middle" fill="#b6bdcc" font-family="${mono}" font-size="10.5">BERT · 96.4%</text>

                <!-- Left Navigation Rail -->
                <line x1="224" y1="64" x2="224" y2="480" stroke="#1e2331" stroke-width="1"/>
                <text x="42" y="96" fill="#6f778a" font-family="${mono}" font-size="10.5" font-weight="500">INTENT TOPICS</text>

                <rect x="38" y="110" width="170" height="34" rx="6" fill="#171b27" stroke="#363e54" stroke-width="1"/>
                <circle cx="52" cy="127" r="2.5" fill="#ffb000"/>
                <text x="64" y="131" fill="#f2ede2" font-family="${sans}" font-size="12" font-weight="500">Business Permits</text>

                <text x="52" y="168" fill="#8b93a5" font-family="${sans}" font-size="12">Cedula &amp; Local Tax</text>
                <text x="52" y="200" fill="#8b93a5" font-family="${sans}" font-size="12">Civil Registry</text>
                <text x="52" y="232" fill="#8b93a5" font-family="${sans}" font-size="12">Health Advisories</text>
                <text x="52" y="264" fill="#8b93a5" font-family="${sans}" font-size="12">City Hall Directory</text>

                <!-- Guardrail Status Card -->
                <rect x="38" y="394" width="170" height="66" rx="6" fill="#0a0c12" stroke="#1e2331" stroke-width="1"/>
                <circle cx="54" cy="415" r="3.5" fill="#4ade80"/>
                <text x="66" y="419" fill="#d4dae6" font-family="${mono}" font-size="10.5">PII Filter Active</text>
                <text x="50" y="443" fill="#6f778a" font-family="${mono}" font-size="10.5">330+ LGU Cases</text>

                <!-- Conversation Stream -->
                <rect x="408" y="92" width="342" height="60" rx="8" fill="#161b28" stroke="#262d3f" stroke-width="1"/>
                <text x="426" y="113" fill="#7e8698" font-family="${mono}" font-size="10">CITIZEN · EN / FIL / KAP</text>
                <text x="426" y="135" fill="#f2ede2" font-family="${sans}" font-size="13">“Paano mag-renew ng business permit?”</text>

                <rect x="248" y="172" width="460" height="138" rx="8" fill="#10131d" stroke="#232838" stroke-width="1"/>
                <text x="268" y="196" fill="#ffb000" font-family="${mono}" font-size="10.5">LGU Assistant · intent: permit_renewal</text>
                <text x="268" y="224" fill="#e6e2d8" font-family="${sans}" font-size="13">1. Prepare Barangay Clearance and prior year permit.</text>
                <text x="268" y="248" fill="#e6e2d8" font-family="${sans}" font-size="13">2. Submit at BPLO Window 2, San Fernando City Hall.</text>
                <line x1="268" y1="270" x2="688" y2="270" stroke="#1d2230" stroke-width="1"/>
                <text x="268" y="292" fill="#7e8698" font-family="${mono}" font-size="10.5">PII redacted pre-log · Flask inference 42ms</text>

                <!-- Suggested Follow-ups -->
                <rect x="248" y="328" width="118" height="28" rx="6" fill="#111520" stroke="#222736" stroke-width="1"/>
                <text x="307" y="346" text-anchor="middle" fill="#b6bdcc" font-family="${sans}" font-size="11.5">Office hours</text>
                <rect x="376" y="328" width="154" height="28" rx="6" fill="#111520" stroke="#222736" stroke-width="1"/>
                <text x="453" y="346" text-anchor="middle" fill="#b6bdcc" font-family="${sans}" font-size="11.5">Fee schedule checklist</text>

                <!-- Input Composer -->
                <rect x="248" y="410" width="502" height="48" rx="8" fill="#090b10" stroke="#262c3d" stroke-width="1"/>
                <text x="268" y="439" fill="#6f778a" font-family="${sans}" font-size="13">Ask about San Fernando municipal services...</text>
                <rect x="668" y="418" width="74" height="32" rx="6" fill="#f2ede2"/>
                <text x="705" y="438" text-anchor="middle" fill="#080a0f" font-family="${sans}" font-size="12" font-weight="600">Send</text>
            </svg>
        `,
        'municipal-pii': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="BERT NLP and PII Protection Pipeline Diagram">
                <rect width="800" height="500" fill="#080a0f"/>
                <rect x="24" y="20" width="752" height="460" rx="10" fill="#0d1018" stroke="#222736" stroke-width="1"/>
                <path d="M24 30 a10 10 0 0 1 10 -10 h732 a10 10 0 0 1 10 10 v34 h-752 z" fill="#111520"/>
                <line x1="24" y1="64" x2="776" y2="64" stroke="#1e2331" stroke-width="1"/>
                <text x="46" y="46" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">Inference &amp; PII Redaction Pipeline</text>
                <text x="754" y="46" text-anchor="end" fill="#6f778a" font-family="${mono}" font-size="11">Flask · PyTorch BERT</text>

                <!-- Stage 1 -->
                <rect x="48" y="102" width="198" height="136" rx="8" fill="#111520" stroke="#242a3a" stroke-width="1"/>
                <text x="66" y="128" fill="#7e8698" font-family="${mono}" font-size="10.5">01 · CLIENT INPUT</text>
                <text x="66" y="158" fill="#e6e2d8" font-family="${sans}" font-size="12.5">“Hi I’m Juan, my</text>
                <text x="66" y="180" fill="#ffb000" font-family="${mono}" font-size="12">ID #4921-88</text>
                <text x="66" y="202" fill="#e6e2d8" font-family="${sans}" font-size="12.5">where is BPLO?”</text>

                <line x1="254" y1="170" x2="292" y2="170" stroke="#475068" stroke-width="1.5"/>
                <polygon points="292,165 302,170 292,175" fill="#7e8698"/>

                <!-- Stage 2 -->
                <rect x="308" y="102" width="204" height="136" rx="8" fill="#111520" stroke="#363e54" stroke-width="1"/>
                <text x="326" y="128" fill="#ffb000" font-family="${mono}" font-size="10.5">02 · PII DATA FILTER</text>
                <text x="326" y="156" fill="#9ca3b8" font-family="${sans}" font-size="12">Regex + Entity Mask</text>
                <rect x="326" y="172" width="166" height="24" rx="4" fill="#0a0c12" stroke="#222736" stroke-width="1"/>
                <text x="336" y="188" fill="#4ade80" font-family="${mono}" font-size="10.5">[NAME] · [ID_NUM]</text>
                <text x="326" y="218" fill="#6f778a" font-family="${mono}" font-size="10.5">Stripped prior to log</text>

                <line x1="520" y1="170" x2="558" y2="170" stroke="#475068" stroke-width="1.5"/>
                <polygon points="558,165 568,170 558,175" fill="#7e8698"/>

                <!-- Stage 3 -->
                <rect x="574" y="102" width="178" height="136" rx="8" fill="#111520" stroke="#242a3a" stroke-width="1"/>
                <text x="592" y="128" fill="#7e8698" font-family="${mono}" font-size="10.5">03 · BERT MODEL</text>
                <text x="592" y="158" fill="#f2ede2" font-family="${sans}" font-size="12.5" font-weight="500">330+ LGU Cases</text>
                <text x="592" y="182" fill="#9ca3b8" font-family="${sans}" font-size="12">EN + Local Dialects</text>
                <text x="592" y="212" fill="#4ade80" font-family="${mono}" font-size="11">Confidence: 0.964</text>

                <!-- Request Trace Panel -->
                <rect x="48" y="270" width="704" height="184" rx="8" fill="#090b10" stroke="#1e2331" stroke-width="1"/>
                <text x="68" y="298" fill="#7e8698" font-family="${mono}" font-size="10.5">REQUEST TRACE</text>
                <line x1="68" y1="310" x2="732" y2="310" stroke="#1a1f2c" stroke-width="1"/>
                <text x="68" y="336" fill="#9ca3b8" font-family="${mono}" font-size="12">POST /api/chat  200 OK  (42ms)</text>
                <text x="68" y="362" fill="#4ade80" font-family="${mono}" font-size="12">pii.scrub      masked 2 sensitive entities before storage</text>
                <text x="68" y="388" fill="#f2ede2" font-family="${mono}" font-size="12">bert.classify  intent="BPLO_LOCATION" score=0.964</text>
                <text x="68" y="414" fill="#9ca3b8" font-family="${mono}" font-size="12">reply.emit     verified San Fernando City Hall directory</text>
                <rect x="68" y="432" width="664" height="6" rx="3" fill="#171b27"/>
                <rect x="68" y="432" width="632" height="6" rx="3" fill="#ffb000"/>
            </svg>
        `,
        'hitchhikers-map': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Hitchhikers Spatial Carpooling Map UI Preview">
                <rect width="800" height="500" fill="#080a0f"/>
                <rect x="24" y="20" width="752" height="460" rx="10" fill="#0d1018" stroke="#222736" stroke-width="1"/>
                <path d="M24 30 a10 10 0 0 1 10 -10 h732 a10 10 0 0 1 10 10 v34 h-752 z" fill="#111520"/>
                <line x1="24" y1="64" x2="776" y2="64" stroke="#1e2331" stroke-width="1"/>
                <circle cx="48" cy="42" r="4" fill="#4ade80"/>
                <text x="62" y="46" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">Hitchhikers · Route Overlap</text>
                <text x="754" y="46" text-anchor="end" fill="#6f778a" font-family="${mono}" font-size="11">OpenStreetMap Live</text>

                <!-- Subtle Map Canvas -->
                <rect x="256" y="64" width="520" height="416" fill="#090c13"/>
                <g stroke="#151b28" stroke-width="1">
                    <line x1="320" y1="64" x2="320" y2="480"/>
                    <line x1="440" y1="64" x2="440" y2="480"/>
                    <line x1="560" y1="64" x2="560" y2="480"/>
                    <line x1="680" y1="64" x2="680" y2="480"/>
                    <line x1="256" y1="148" x2="776" y2="148"/>
                    <line x1="256" y1="244" x2="776" y2="244"/>
                    <line x1="256" y1="340" x2="776" y2="340"/>
                    <line x1="256" y1="424" x2="776" y2="424"/>
                </g>

                <!-- Corridor Polylines -->
                <polyline points="310,418 394,344 484,312 566,226 696,126" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
                <polyline points="394,344 484,312 566,226" fill="none" stroke="#ffb000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>

                <!-- Waypoints -->
                <circle cx="310" cy="418" r="7" fill="#4ade80" stroke="#090c13" stroke-width="3"/>
                <text x="326" y="422" fill="#b6bdcc" font-family="${mono}" font-size="11">Origin · San Fernando</text>

                <circle cx="394" cy="344" r="7" fill="#ffb000" stroke="#090c13" stroke-width="3"/>
                <text x="410" y="356" fill="#f2ede2" font-family="${mono}" font-size="11">Pickup Match</text>

                <circle cx="566" cy="226" r="7" fill="#ffb000" stroke="#090c13" stroke-width="3"/>
                <text x="582" y="230" fill="#f2ede2" font-family="${mono}" font-size="11">Drop-off</text>

                <circle cx="696" cy="126" r="7" fill="#f2ede2" stroke="#090c13" stroke-width="3"/>
                <text x="596" y="108" fill="#b6bdcc" font-family="${mono}" font-size="11">Clark Destination</text>

                <!-- Left Route Sidebar -->
                <line x1="256" y1="64" x2="256" y2="480" stroke="#1e2331" stroke-width="1"/>
                <text x="42" y="96" fill="#6f778a" font-family="${mono}" font-size="10.5">MATCHED CORRIDORS (3)</text>

                <rect x="38" y="112" width="202" height="104" rx="8" fill="#141824" stroke="#363e54" stroke-width="1"/>
                <text x="52" y="138" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">San Fernando → Clark</text>
                <text x="52" y="160" fill="#ffb000" font-family="${mono}" font-size="11">88% overlap · 2 seats</text>
                <rect x="52" y="176" width="88" height="26" rx="5" fill="#f2ede2"/>
                <text x="96" y="193" text-anchor="middle" fill="#080a0f" font-family="${sans}" font-size="11.5" font-weight="600">Join route</text>

                <rect x="38" y="228" width="202" height="84" rx="8" fill="#0f121b" stroke="#1e2331" stroke-width="1"/>
                <text x="52" y="254" fill="#d4dae6" font-family="${sans}" font-size="13" font-weight="500">Angeles → Bacolor</text>
                <text x="52" y="276" fill="#7e8698" font-family="${mono}" font-size="11">74% overlap · 1 seat</text>
                <text x="52" y="296" fill="#6f778a" font-family="${mono}" font-size="10.5">ETA 12 mins</text>

                <!-- Telemetry Card -->
                <rect x="38" y="330" width="202" height="130" rx="8" fill="#0a0c12" stroke="#1e2331" stroke-width="1"/>
                <text x="52" y="356" fill="#6f778a" font-family="${mono}" font-size="10.5">SPATIAL METRICS</text>
                <text x="52" y="384" fill="#b6bdcc" font-family="${mono}" font-size="11.5">Distance   18.4 km</text>
                <text x="52" y="408" fill="#b6bdcc" font-family="${mono}" font-size="11.5">Detour     +1.2 km</text>
                <text x="52" y="434" fill="#4ade80" font-family="${mono}" font-size="11">API Status Healthy</text>
            </svg>
        `,
        'hitchhikers-docker': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Hitchhikers Docker Container Architecture Preview">
                <rect width="800" height="500" fill="#080a0f"/>
                <rect x="24" y="20" width="752" height="460" rx="10" fill="#0d1018" stroke="#222736" stroke-width="1"/>
                <path d="M24 30 a10 10 0 0 1 10 -10 h732 a10 10 0 0 1 10 10 v34 h-752 z" fill="#111520"/>
                <line x1="24" y1="64" x2="776" y2="64" stroke="#1e2331" stroke-width="1"/>
                <text x="46" y="46" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">Docker Compose · Multi-Service Stack</text>
                <text x="754" y="46" text-anchor="end" fill="#4ade80" font-family="${mono}" font-size="11">3 / 3 healthy</text>

                <rect x="48" y="96" width="218" height="184" rx="8" fill="#111520" stroke="#242a3a" stroke-width="1"/>
                <circle cx="68" cy="122" r="4" fill="#4ade80"/>
                <text x="80" y="126" fill="#f2ede2" font-family="${mono}" font-size="13" font-weight="600">web-client</text>
                <line x1="66" y1="142" x2="248" y2="142" stroke="#1e2331" stroke-width="1"/>
                <text x="66" y="170" fill="#9ca3b8" font-family="${mono}" font-size="11.5">port   3000:3000</text>
                <text x="66" y="198" fill="#9ca3b8" font-family="${mono}" font-size="11.5">map    Leaflet / OSM</text>
                <text x="66" y="226" fill="#9ca3b8" font-family="${mono}" font-size="11.5">view   Ride Board</text>
                <text x="66" y="256" fill="#6f778a" font-family="${mono}" font-size="10.5">status running</text>

                <rect x="291" y="96" width="218" height="184" rx="8" fill="#111520" stroke="#363e54" stroke-width="1"/>
                <circle cx="311" cy="122" r="4" fill="#ffb000"/>
                <text x="323" y="126" fill="#f2ede2" font-family="${mono}" font-size="13" font-weight="600">routing-api</text>
                <line x1="309" y1="142" x2="491" y2="142" stroke="#1e2331" stroke-width="1"/>
                <text x="309" y="170" fill="#9ca3b8" font-family="${mono}" font-size="11.5">port   8080:8080</text>
                <text x="309" y="198" fill="#9ca3b8" font-family="${mono}" font-size="11.5">match  Polyline</text>
                <text x="309" y="226" fill="#9ca3b8" font-family="${mono}" font-size="11.5">geo    Open Source</text>
                <text x="309" y="256" fill="#6f778a" font-family="${mono}" font-size="10.5">status running</text>

                <rect x="534" y="96" width="218" height="184" rx="8" fill="#111520" stroke="#242a3a" stroke-width="1"/>
                <circle cx="554" cy="122" r="4" fill="#4ade80"/>
                <text x="566" y="126" fill="#f2ede2" font-family="${mono}" font-size="13" font-weight="600">spatial-db</text>
                <line x1="552" y1="142" x2="734" y2="142" stroke="#1e2331" stroke-width="1"/>
                <text x="552" y="170" fill="#9ca3b8" font-family="${mono}" font-size="11.5">port   5432:5432</text>
                <text x="552" y="198" fill="#9ca3b8" font-family="${mono}" font-size="11.5">vol    pgdata</text>
                <text x="552" y="226" fill="#9ca3b8" font-family="${mono}" font-size="11.5">sync   Replicated</text>
                <text x="552" y="256" fill="#6f778a" font-family="${mono}" font-size="10.5">status healthy</text>

                <rect x="48" y="310" width="704" height="144" rx="8" fill="#090b10" stroke="#1e2331" stroke-width="1"/>
                <text x="68" y="340" fill="#ffb000" font-family="${mono}" font-size="12">$ docker compose up --build</text>
                <text x="68" y="368" fill="#4ade80" font-family="${mono}" font-size="12">✓ Running 3/3 containers healthy on hitchhikers-net</text>
                <text x="68" y="396" fill="#b6bdcc" font-family="${mono}" font-size="12">  Environment parity verified across dev, staging, and prod</text>
                <text x="68" y="424" fill="#7e8698" font-family="${mono}" font-size="12">  Geolocation tiles and route overlap matcher ready</text>
            </svg>
        `,
        'smilesys-tablet': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Smilesys iOS Tablet Vector PDF Annotation UI Preview">
                <rect width="800" height="500" fill="#080a0f"/>
                <!-- iPad Hardware Frame -->
                <rect x="40" y="20" width="720" height="460" rx="18" fill="#131622" stroke="#2c3346" stroke-width="1.5"/>
                <rect x="64" y="36" width="672" height="428" rx="10" fill="#0b0e16" stroke="#202636" stroke-width="1"/>

                <!-- Top Toolbar -->
                <path d="M64 46 a10 10 0 0 1 10 -10 h652 a10 10 0 0 1 10 10 v32 h-672 z" fill="#111520"/>
                <line x1="64" y1="78" x2="736" y2="78" stroke="#1e2331" stroke-width="1"/>
                <text x="84" y="61" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">Smilesys iPad</text>
                <text x="180" y="61" fill="#6f778a" font-family="${mono}" font-size="11">/ Patient Chart #0418</text>
                <rect x="598" y="45" width="122" height="24" rx="5" fill="#f2ede2"/>
                <text x="659" y="61" text-anchor="middle" fill="#080a0f" font-family="${sans}" font-size="11" font-weight="600">Export Vector PDF</text>

                <!-- Left Tool Rail -->
                <line x1="216" y1="78" x2="216" y2="464" stroke="#1e2331" stroke-width="1"/>
                <text x="84" y="108" fill="#6f778a" font-family="${mono}" font-size="10.5">VECTOR TOOLS</text>
                <rect x="82" y="122" width="116" height="32" rx="6" fill="#171b27" stroke="#363e54" stroke-width="1"/>
                <text x="140" y="142" text-anchor="middle" fill="#f2ede2" font-family="${sans}" font-size="11.5" font-weight="500">Touch Pen</text>
                <rect x="82" y="164" width="116" height="32" rx="6" fill="#0f121b" stroke="#1e2331" stroke-width="1"/>
                <text x="140" y="184" text-anchor="middle" fill="#8b93a5" font-family="${sans}" font-size="11.5">Highlight</text>
                <rect x="82" y="206" width="116" height="32" rx="6" fill="#0f121b" stroke="#1e2331" stroke-width="1"/>
                <text x="140" y="226" text-anchor="middle" fill="#8b93a5" font-family="${sans}" font-size="11.5">Eraser</text>

                <text x="84" y="274" fill="#6f778a" font-family="${mono}" font-size="10.5">INK</text>
                <circle cx="98" cy="296" r="8" fill="#ff5c7c" stroke="#f2ede2" stroke-width="1.5"/>
                <circle cx="126" cy="296" r="8" fill="#ffb000"/>
                <circle cx="154" cy="296" r="8" fill="#94a3b8"/>

                <text x="84" y="384" fill="#4ade80" font-family="${mono}" font-size="10.5">Oracle DB Synced</text>
                <text x="84" y="406" fill="#6f778a" font-family="${mono}" font-size="10.5">4 vector paths</text>

                <!-- Odontogram Canvas -->
                <text x="240" y="108" fill="#b6bdcc" font-family="${mono}" font-size="11">UPPER / LOWER ARCH ODONTOGRAM · PDF LAYER</text>

                <g fill="#121622" stroke="#2c3346" stroke-width="1.25">
                    <rect x="242" y="138" width="46" height="58" rx="6"/>
                    <rect x="300" y="138" width="46" height="58" rx="6"/>
                    <rect x="358" y="138" width="46" height="58" rx="6"/>
                    <rect x="416" y="138" width="46" height="58" rx="6"/>
                    <rect x="474" y="138" width="46" height="58" rx="6"/>
                    <rect x="532" y="138" width="46" height="58" rx="6"/>
                    <rect x="590" y="138" width="46" height="58" rx="6"/>
                    <rect x="648" y="138" width="46" height="58" rx="6"/>
                </g>

                <g fill="#121622" stroke="#2c3346" stroke-width="1.25">
                    <rect x="242" y="274" width="46" height="58" rx="6"/>
                    <rect x="300" y="274" width="46" height="58" rx="6"/>
                    <rect x="358" y="274" width="46" height="58" rx="6"/>
                    <rect x="416" y="274" width="46" height="58" rx="6"/>
                    <rect x="474" y="274" width="46" height="58" rx="6"/>
                    <rect x="532" y="274" width="46" height="58" rx="6"/>
                    <rect x="590" y="274" width="46" height="58" rx="6"/>
                    <rect x="648" y="274" width="46" height="58" rx="6"/>
                </g>

                <!-- Vector Touch Annotations -->
                <circle cx="381" cy="167" r="24" fill="none" stroke="#ff5c7c" stroke-width="2.5"/>
                <path d="M478 278 Q504 312 516 328 M516 278 Q488 308 478 328" fill="none" stroke="#ffb000" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M542 238 C568 220, 614 226, 658 206" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>

                <rect x="242" y="376" width="452" height="58" rx="6" fill="#0f121b" stroke="#1e2331" stroke-width="1"/>
                <text x="260" y="400" fill="#7e8698" font-family="${mono}" font-size="10.5">CLINICAL NOTE · STORED AS PDF VECTOR PATH</text>
                <text x="260" y="421" fill="#e6e2d8" font-family="${sans}" font-size="12">#13 Composite Restoration · #46 Crown Prep</text>
            </svg>
        `,
        'smilesys-sync': `
            <svg viewBox="0 0 800 500" class="stage-mockup-svg" role="img" aria-label="Smilesys C++ Desktop and Oracle DB Sync Preview">
                <rect width="800" height="500" fill="#080a0f"/>
                <rect x="24" y="20" width="752" height="460" rx="10" fill="#0d1018" stroke="#222736" stroke-width="1"/>
                <path d="M24 30 a10 10 0 0 1 10 -10 h732 a10 10 0 0 1 10 10 v34 h-752 z" fill="#111520"/>
                <line x1="24" y1="64" x2="776" y2="64" stroke="#1e2331" stroke-width="1"/>
                <text x="46" y="46" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">Smilesys Desktop (C++) · Oracle DB Sync</text>
                <text x="754" y="46" text-anchor="end" fill="#4ade80" font-family="${mono}" font-size="11">Synced · 0 errors</text>

                <!-- Patient Records Table -->
                <rect x="46" y="88" width="708" height="212" rx="8" fill="#0a0c12" stroke="#1e2331" stroke-width="1"/>
                <line x1="46" y1="124" x2="754" y2="124" stroke="#1e2331" stroke-width="1"/>
                <text x="68" y="110" fill="#6f778a" font-family="${mono}" font-size="11">PATIENT_ID    RECORD                       DEVICE         VECTOR PDF     SYNC</text>

                <text x="68" y="156" fill="#f2ede2" font-family="${mono}" font-size="12">PT-0418       Odontogram + Restoration     iPad Pro       Exported       OK</text>
                <line x1="68" y1="170" x2="732" y2="170" stroke="#161a24" stroke-width="1"/>
                <text x="68" y="196" fill="#f2ede2" font-family="${mono}" font-size="12">PT-0419       Orthodontic Follow-Up        Desktop C++    Archived       OK</text>
                <line x1="68" y1="210" x2="732" y2="210" stroke="#161a24" stroke-width="1"/>
                <text x="68" y="236" fill="#ffb000" font-family="${mono}" font-size="12">PT-0420       Root Canal Vector Notes      iPad Air       Pending        Syncing</text>
                <line x1="68" y1="250" x2="732" y2="250" stroke="#161a24" stroke-width="1"/>
                <text x="68" y="276" fill="#9ca3b8" font-family="${mono}" font-size="12">PT-0421       Annual Prophylaxis           Desktop C++    Exported       OK</text>

                <!-- Architecture Summary Cards -->
                <rect x="46" y="322" width="342" height="134" rx="8" fill="#111520" stroke="#222736" stroke-width="1"/>
                <text x="66" y="350" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">C++ Core Layer</text>
                <text x="66" y="380" fill="#9ca3b8" font-family="${sans}" font-size="12">• Low-level memory &amp; PDF stream writer</text>
                <text x="66" y="404" fill="#9ca3b8" font-family="${sans}" font-size="12">• Offline queue reconciliation engine</text>
                <text x="66" y="428" fill="#b6bdcc" font-family="${sans}" font-size="12">• Cross-platform desktop &amp; iOS bridge</text>

                <rect x="412" y="322" width="342" height="134" rx="8" fill="#111520" stroke="#222736" stroke-width="1"/>
                <text x="432" y="350" fill="#f2ede2" font-family="${sans}" font-size="13" font-weight="600">Oracle Database Sync</text>
                <text x="432" y="380" fill="#9ca3b8" font-family="${sans}" font-size="12">• Structured clinical schema verified</text>
                <text x="432" y="404" fill="#9ca3b8" font-family="${sans}" font-size="12">• Vector annotation blobs checksummed</text>
                <text x="432" y="428" fill="#4ade80" font-family="${mono}" font-size="11.5">Last commit: 0 errors</text>
            </svg>
        `
    };

    return mockups[mockupKey] || mockups['municipal-chat'];
}

const STAGE_AUTO_INTERVAL_MS = 4000;

export class StageController {
    constructor(audio) {
        this.audio = audio;
        this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
        this.prefersReducedMotion = this.reducedMotionQuery.matches;

        this.modalEl = document.getElementById('stage-modal');
        this.modalDialogEl = this.modalEl?.querySelector('.stage-modal-dialog');
        this.modalScrollEl = document.getElementById('stage-modal-scroll');
        this.modalContentEl = document.getElementById('stage-modal-content');
        this.modalSidebarBtns = Array.from(document.querySelectorAll('.modal-proj-btn[data-modal-stage]'));
        this.modalCodeEl = document.getElementById('stage-modal-code');
        this.modalCatEl = document.getElementById('stage-modal-cat');
        this.modalTitleEl = document.getElementById('stage-modal-title');
        this.modalSubtitleEl = document.getElementById('stage-modal-subtitle');
        this.modalOverviewEl = document.getElementById('stage-modal-overview');
        this.modalHighlightsEl = document.getElementById('stage-modal-highlights');
        this.modalTechEl = document.getElementById('stage-modal-tech');
        this.modalRepoSlotEl = document.getElementById('stage-modal-repo');

        this.viewportBoxEl = document.getElementById('stage-viewport');
        this.viewportEl = document.getElementById('stage-viewport-media');
        this.progressEl = document.getElementById('stage-progress');
        this.autoPlayBtn = document.getElementById('stage-autoplay');
        this.autoPlayLabelEl = document.getElementById('stage-autoplay-label');
        this.captureBadgeEl = document.getElementById('stage-capture-badge');
        this.captureCountEl = document.getElementById('stage-capture-count');
        this.captureCaptionEl = document.getElementById('stage-capture-caption');
        this.thumbsEl = document.getElementById('stage-thumbs');
        this.prevShotBtn = document.getElementById('stage-shot-prev');
        this.nextShotBtn = document.getElementById('stage-shot-next');
        this.closeBtn = document.getElementById('stage-modal-close');
        this.prevStageBtn = document.getElementById('stage-prev-btn');
        this.nextStageBtn = document.getElementById('stage-next-btn');
        this.prevStageLabelEl = document.getElementById('stage-prev-label');
        this.nextStageLabelEl = document.getElementById('stage-next-label');

        this.stageCards = Array.from(document.querySelectorAll('.stage-tab-card[data-stage-id]'));

        this.activeStageIndex = 0;
        this.activeShotIndex = 0;
        this.isOpen = false;
        this.lastTriggerEl = null;
        this.swapTimer = null;
        this.shotSwapTimer = null;
        this.closeTimer = null;
        this.openRaf = null;

        // 4-second auto-roll state
        this.autoRafId = null;
        this.autoLastTime = 0;
        this.autoElapsedMs = 0;
        this.userPaused = this.prefersReducedMotion;
        this.isHoveringViewport = false;
        this.isTabHidden = document.hidden;
        this.progressFills = [];

        if (!this.modalEl || this.stageCards.length === 0) return;
        this._bindEvents();
    }

    _canAutoAdvance() {
        const shots = STAGES[this.activeStageIndex]?.screenshots;
        return (
            this.isOpen &&
            Array.isArray(shots) &&
            shots.length > 1 &&
            !this.isTabHidden
        );
    }

    _startAutoLoop() {
        if (this.autoRafId !== null) return;
        this.autoLastTime = performance.now();
        this.autoRafId = window.requestAnimationFrame(this._tickAuto);
    }

    _stopAutoLoop() {
        if (this.autoRafId !== null) {
            window.cancelAnimationFrame(this.autoRafId);
            this.autoRafId = null;
        }
    }

    _tickAuto = (now) => {
        if (!this.isOpen) {
            this.autoRafId = null;
            return;
        }

        const dtMs = Math.min(now - this.autoLastTime, 48);
        this.autoLastTime = now;

        if (this._canAutoAdvance()) {
            this.autoElapsedMs += dtMs;
            if (this.autoElapsedMs >= STAGE_AUTO_INTERVAL_MS) {
                this.autoElapsedMs = 0;
                const shots = STAGES[this.activeStageIndex].screenshots;
                this.activeShotIndex = (this.activeShotIndex + 1) % shots.length;
                this._renderActiveShot(true);
            }
            this._syncProgressBars();
        }

        this.autoRafId = window.requestAnimationFrame(this._tickAuto);
    };

    _syncProgressBars() {
        const ratio = Math.max(0, Math.min(1, this.autoElapsedMs / STAGE_AUTO_INTERVAL_MS));
        this.progressFills.forEach((fill, idx) => {
            if (idx < this.activeShotIndex) {
                fill.style.transform = 'scaleX(1)';
            } else if (idx === this.activeShotIndex) {
                fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
            } else {
                fill.style.transform = 'scaleX(0)';
            }
        });
    }

    _updateAutoPlayUi() {
        if (!this.autoPlayBtn || !this.autoPlayLabelEl) return;
        const shots = STAGES[this.activeStageIndex]?.screenshots || [];
        const multi = shots.length > 1;
        this.autoPlayBtn.hidden = !multi;
        if (!multi) return;

        const isRunning = !this.userPaused;
        this.autoPlayBtn.setAttribute('aria-pressed', isRunning ? 'true' : 'false');
        this.autoPlayBtn.classList.toggle('is-active', isRunning);
        this.autoPlayLabelEl.textContent = isRunning ? 'Auto 4s' : 'Paused';
    }

    _clearSwapTimers() {
        window.clearTimeout(this.swapTimer);
        window.clearTimeout(this.shotSwapTimer);
        this.modalContentEl?.classList.remove('is-swapping');
        this.viewportEl?.classList.remove('is-swapping');
    }

    _clearVisibilityTimers() {
        window.clearTimeout(this.closeTimer);
        if (this.openRaf) {
            window.cancelAnimationFrame(this.openRaf);
            this.openRaf = null;
        }
    }

    _bindEvents() {
        this.stageCards.forEach((card) => {
            card.addEventListener('mouseenter', () => this.audio?.playMenuHover?.());
            card.addEventListener('click', () => {
                this.lastTriggerEl = card;
                this.openStageById(card.dataset.stageId);
            });
        });

        this.closeBtn?.addEventListener('click', () => this.close());

        // Pressing the outside border or backdrop returns to the main page
        let outsidePressStarted = false;
        this.modalEl?.addEventListener('pointerdown', (e) => {
            outsidePressStarted =
                !this.modalDialogEl ||
                !this.modalDialogEl.contains(e.target) ||
                e.target === this.modalDialogEl;
        });

        this.modalEl?.addEventListener('click', (e) => {
            if (!this.isOpen) return;
            const clickedOutsideOrBorder =
                !this.modalDialogEl ||
                !this.modalDialogEl.contains(e.target) ||
                e.target === this.modalDialogEl;
            if (clickedOutsideOrBorder && (outsidePressStarted || e.detail === 0)) {
                this.close();
            }
            outsidePressStarted = false;
        });

        this.modalSidebarBtns.forEach((btn) => {
            btn.addEventListener('mouseenter', () => this.audio?.playMenuHover?.());
            btn.addEventListener('click', () => {
                const idx = STAGES.findIndex((s) => s.id === btn.dataset.modalStage);
                if (idx < 0) return;
                if (idx !== this.activeStageIndex) {
                    this.switchStageInModal(idx);
                } else {
                    this.audio?.playMenuHover?.();
                    this.modalScrollEl?.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });

        this.prevShotBtn?.addEventListener('click', () => this.stepShot(-1, true));
        this.nextShotBtn?.addEventListener('click', () => this.stepShot(1, true));

        this.autoPlayBtn?.addEventListener('click', () => {
            this.userPaused = !this.userPaused;
            this.audio?.playMenuHover?.();
            this._updateAutoPlayUi();
        });

        this.viewportBoxEl?.addEventListener('pointerenter', (e) => {
            if (e.pointerType === 'mouse' && this.finePointerQuery.matches) {
                this.isHoveringViewport = true;
            }
        });

        this.viewportBoxEl?.addEventListener('pointerleave', () => {
            this.isHoveringViewport = false;
        });

        document.addEventListener('visibilitychange', () => {
            this.isTabHidden = document.hidden;
            if (!document.hidden && this.isOpen) {
                this.autoLastTime = performance.now();
            }
        });

        this.prevStageBtn?.addEventListener('click', () => {
            const nextIdx = (this.activeStageIndex - 1 + STAGES.length) % STAGES.length;
            this.switchStageInModal(nextIdx);
        });

        this.nextStageBtn?.addEventListener('click', () => {
            const nextIdx = (this.activeStageIndex + 1) % STAGES.length;
            this.switchStageInModal(nextIdx);
        });

        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                this.close(false, true);
                return;
            }

            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                this.stepShot(-1, false);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                this.stepShot(1, false);
            } else if (e.key === ' ') {
                const shots = STAGES[this.activeStageIndex]?.screenshots || [];
                if (shots.length <= 1) return;
                if (e.target && ['BUTTON', 'A'].includes(e.target.tagName)) return;
                e.preventDefault();
                this.userPaused = !this.userPaused;
                this._updateAutoPlayUi();
            }
        });
    }

    openStageById(stageId) {
        const idx = STAGES.findIndex((s) => s.id === stageId);
        if (idx >= 0) {
            this.openStageByIndex(idx);
        }
    }

    openStageByIndex(idx) {
        if (idx < 0 || idx >= STAGES.length) return;
        this._clearSwapTimers();
        this._clearVisibilityTimers();
        this.prefersReducedMotion = this.reducedMotionQuery.matches;
        this.activeStageIndex = idx;
        this.activeShotIndex = 0;
        this.autoElapsedMs = 0;
        this.userPaused = this.prefersReducedMotion;
        this.isHoveringViewport = false;

        this.audio?.playStageSelect?.();
        this._renderStageModal();

        this.modalEl.hidden = false;
        this.modalEl.scrollTop = 0;
        if (this.modalScrollEl) this.modalScrollEl.scrollTop = 0;
        this.isOpen = true;
        document.body.classList.add('stage-open');
        this._startAutoLoop();

        if (this.prefersReducedMotion) {
            this.modalEl.classList.add('is-open');
        } else {
            this.openRaf = window.requestAnimationFrame(() => {
                this.openRaf = null;
                this.modalEl?.classList.add('is-open');
            });
        }

        this.closeBtn?.focus({ preventScroll: true });
    }

    switchStageInModal(idx) {
        if (idx < 0 || idx >= STAGES.length) return;
        this._clearSwapTimers();
        this._clearVisibilityTimers();
        this.activeStageIndex = idx;
        this.activeShotIndex = 0;
        this.autoElapsedMs = 0;
        this.audio?.playStageSelect?.();

        const applyStage = () => {
            this._renderStageModal();
            this.modalEl.hidden = false;
            this.modalEl.classList.add('is-open');
            if (this.modalScrollEl) this.modalScrollEl.scrollTop = 0;
            this.isOpen = true;
            document.body.classList.add('stage-open');
            this.modalContentEl?.classList.remove('is-swapping');
            this._startAutoLoop();
        };

        if (this.prefersReducedMotion || !this.modalContentEl) {
            applyStage();
            return;
        }

        this.modalContentEl.classList.add('is-swapping');
        this.swapTimer = window.setTimeout(applyStage, 90);
    }

    _renderStageModal() {
        const stage = STAGES[this.activeStageIndex];
        this.modalSidebarBtns.forEach((btn) => {
            const isActive = btn.dataset.modalStage === stage.id;
            btn.classList.toggle('is-active', isActive);
            if (isActive) {
                btn.setAttribute('aria-current', 'true');
            } else {
                btn.removeAttribute('aria-current');
            }
        });

        const prevStage = STAGES[(this.activeStageIndex - 1 + STAGES.length) % STAGES.length];
        const nextStage = STAGES[(this.activeStageIndex + 1) % STAGES.length];
        if (this.prevStageLabelEl) this.prevStageLabelEl.textContent = prevStage.title;
        if (this.nextStageLabelEl) this.nextStageLabelEl.textContent = nextStage.title;

        this.modalCodeEl.textContent = stage.code;
        this.modalCatEl.textContent = stage.category;
        this.modalTitleEl.textContent = stage.title;
        this.modalSubtitleEl.textContent = stage.subtitle;
        this.modalOverviewEl.textContent = stage.overview;

        // Engineering Highlights
        this.modalHighlightsEl.innerHTML = '';
        stage.highlights.forEach((bullet) => {
            const li = document.createElement('li');
            li.textContent = bullet;
            this.modalHighlightsEl.appendChild(li);
        });

        // Stack items (dot-separated list matching main page Technical Skills)
        this.modalTechEl.innerHTML = '';
        stage.tech.forEach((tag) => {
            const li = document.createElement('li');
            li.textContent = tag;
            this.modalTechEl.appendChild(li);
        });

        // Conditional Live Demo & GitHub Links (or quiet private-repo status)
        this.modalRepoSlotEl.innerHTML = '';
        if (stage.liveUrl || stage.githubUrl) {
            if (stage.liveUrl) {
                const liveLink = document.createElement('a');
                liveLink.href = stage.liveUrl;
                liveLink.target = '_blank';
                liveLink.rel = 'noopener noreferrer';
                liveLink.className = 'btn-solid';
                liveLink.innerHTML = '<span>Live Demo</span><span aria-hidden="true">↗</span>';
                this.modalRepoSlotEl.appendChild(liveLink);
            }
            if (stage.githubUrl) {
                const repoLink = document.createElement('a');
                repoLink.href = stage.githubUrl;
                repoLink.target = '_blank';
                repoLink.rel = 'noopener noreferrer';
                repoLink.className = stage.liveUrl ? 'btn-ghost' : 'btn-solid';
                repoLink.innerHTML = '<span>View on GitHub</span><span aria-hidden="true">↗</span>';
                this.modalRepoSlotEl.appendChild(repoLink);
            }
        } else {
            const status = document.createElement('span');
            status.className = 'stage-private-status';
            status.innerHTML = '<span class="stage-private-dot" aria-hidden="true"></span><span>Private repository · Source restricted</span>';
            this.modalRepoSlotEl.appendChild(status);
        }

        // Segmented 4-second auto-scroll progress bar
        this.progressFills = [];
        if (this.progressEl) {
            this.progressEl.innerHTML = '';
            const multi = stage.screenshots.length > 1;
            this.progressEl.hidden = !multi;
            if (multi) {
                stage.screenshots.forEach((shot, idx) => {
                    const seg = document.createElement('button');
                    seg.type = 'button';
                    seg.className = 'exp-progress-seg';
                    seg.setAttribute('aria-label', `Go to view ${idx + 1}: ${shot.label}`);
                    const fill = document.createElement('span');
                    fill.className = 'exp-progress-fill';
                    seg.appendChild(fill);
                    seg.addEventListener('click', () => {
                        if (idx === this.activeShotIndex) return;
                        this.activeShotIndex = idx;
                        this.autoElapsedMs = 0;
                        this.audio?.playMenuHover?.();
                        this._renderActiveShot(true);
                    });
                    this.progressEl.appendChild(seg);
                    this.progressFills.push(fill);
                });
            }
        }

        // Gallery View Tabs
        this.thumbsEl.innerHTML = '';
        stage.screenshots.forEach((shot, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'stage-thumb-btn';
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', idx === this.activeShotIndex ? 'true' : 'false');
            btn.textContent = `0${idx + 1} · ${shot.label}`;
            btn.addEventListener('click', () => {
                if (idx === this.activeShotIndex) return;
                this.activeShotIndex = idx;
                this.autoElapsedMs = 0;
                this.audio?.playMenuHover?.();
                this._renderActiveShot(true);
            });
            this.thumbsEl.appendChild(btn);
        });

        this.autoElapsedMs = 0;
        this._updateAutoPlayUi();
        this._renderActiveShot(false);
    }

    _renderActiveShot(animate = false) {
        const stage = STAGES[this.activeStageIndex];
        const shots = stage.screenshots;
        const shot = shots[this.activeShotIndex] || shots[0];

        this.autoElapsedMs = 0;
        this._syncProgressBars();

        this.captureCountEl.textContent = `0${this.activeShotIndex + 1} / 0${shots.length}`;
        this.captureCaptionEl.textContent = shot.caption;

        const hasMultipleShots = shots.length > 1;
        if (this.prevShotBtn) this.prevShotBtn.hidden = !hasMultipleShots;
        if (this.nextShotBtn) this.nextShotBtn.hidden = !hasMultipleShots;

        const thumbButtons = this.thumbsEl.querySelectorAll('.stage-thumb-btn');
        thumbButtons.forEach((btn, idx) => {
            const isActive = idx === this.activeShotIndex;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        const mountMedia = () => {
            this.viewportEl.innerHTML = '';
            if (shot.src) {
                const img = document.createElement('img');
                img.src = shot.src;
                img.alt = `${stage.title} — ${shot.label}`;
                img.className = 'stage-viewport-img';
                img.addEventListener('error', () => {
                    this.viewportEl.innerHTML = renderMockupSvg(shot.mockupKey);
                    if (this.captureBadgeEl) this.captureBadgeEl.textContent = 'Preview';
                });
                this.viewportEl.appendChild(img);
                if (this.captureBadgeEl) this.captureBadgeEl.textContent = 'Live UI';
            } else {
                this.viewportEl.innerHTML = renderMockupSvg(shot.mockupKey);
                if (this.captureBadgeEl) this.captureBadgeEl.textContent = 'Preview';
            }
            this.viewportEl?.classList.remove('is-swapping');
        };

        if (!animate || this.prefersReducedMotion || !this.viewportEl) {
            mountMedia();
            return;
        }

        window.clearTimeout(this.shotSwapTimer);
        this.viewportEl.classList.add('is-swapping');
        this.shotSwapTimer = window.setTimeout(mountMedia, 85);
    }

    stepShot(delta, animate = true) {
        const shots = STAGES[this.activeStageIndex].screenshots;
        if (shots.length <= 1) return;
        this.activeShotIndex = (this.activeShotIndex + delta + shots.length) % shots.length;
        this.autoElapsedMs = 0;
        this.audio?.playMenuHover?.();
        this._renderActiveShot(animate);
    }

    close(silent = false, instant = false) {
        this._clearSwapTimers();
        this._clearVisibilityTimers();
        this._stopAutoLoop();
        const wasOpen = this.isOpen;
        this.isOpen = false;
        this.isHoveringViewport = false;

        document.body.classList.remove('stage-open');

        if (this.modalEl) {
            this.modalEl.classList.remove('is-open');
            if (instant || this.prefersReducedMotion) {
                this.modalEl.hidden = true;
            } else {
                this.closeTimer = window.setTimeout(() => {
                    if (!this.isOpen && this.modalEl) {
                        this.modalEl.hidden = true;
                    }
                }, 170);
            }
        }

        if (wasOpen && !silent) {
            this.audio?.playStageClose?.();
            this.lastTriggerEl?.focus({ preventScroll: true });
        }
    }
}
