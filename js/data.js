const roadmapData = {
    // -------------------------------------------------------------------------
    // 0. ORIENTATION
    // -------------------------------------------------------------------------
    "orientation-philosophy": {
        "title": "Engineering Philosophy",
        "category": "Orientation",
        "hero_quote": "Depth over Breadth.\nSystems over Syntax.",
        "description": "Welcome to the Engineering Growth Platform.",
        "skills": [
            {
                "title": "Frontend is the User’s Reality",
                "subskills": [
                    { "name": "Core Layers", "desc": "Semantic HTML, Advanced CSS, JS Internals, Browser Rendering." },
                    { "name": "Then Move To", "desc": "React, Next.js, Performance Optimization." },
                    { "name": "Key Principle", "desc": "Frameworks are tools. JavaScript is the engine." }
                ]
            },
            {
                "title": "Backend is the Brain of the System",
                "subskills": [
                    { "name": "Flow Architecture", "desc": "Flask → Django → FastAPI" },
                    { "name": "Why Flask First", "desc": "Teaches request lifecycle, API intuition, no magic." },
                    { "name": "Why Django Next", "desc": "Large-scale architecture, ORM, Auth, Production patterns." },
                    { "name": "Why FastAPI Last", "desc": "Async-first, High performance, Type-safe modern design." },
                    { "name": "Engineering Principle", "desc": "First understand control → then scale → then optimize." }
                ]
            },
            {
                "title": "Data is More Valuable Than Code",
                "subskills": [
                    { "name": "Sequence", "desc": "SQL → Cloud Databases → Caching" },
                    { "name": "Core Skills", "desc": "Joins, Indexing, Query optimization, Transactions, Modeling." },
                    { "name": "Then Learn", "desc": "Firebase / Managed DBs, Redis caching, Backup strategies." },
                    { "name": "Principle", "desc": "Bad database design destroys scalability." }
                ]
            },
            {
                "title": "If It Isn't Deployed — It Doesn't Exist",
                "subskills": [
                    { "name": "Understand", "desc": "Hosting, Env vars, CI/CD, Monitoring, Backups." },
                    { "name": "Progression", "desc": "Vercel → Render → Docker → AWS" },
                    { "name": "Principle", "desc": "Engineers ship. Beginners run localhost." }
                ]
            },
            {
                "title": "Advanced Engineering Skills",
                "subskills": [
                    { "name": "Include", "desc": "Docker, Microservices, API Gateways, System Design, Message Queues." },
                    { "name": "Principle", "desc": "Think in systems, not files." }
                ]
            },
            {
                "title": "The Next Evolution of Software Engineers",
                "subskills": [
                    { "name": "AI/ML Engineering Path", "desc": "Modern engineers are expected to understand AI-assisted systems." },
                    { "name": "Explore", "desc": "👉 Explore AI/ML Roadmap →" }
                ]
            }
        ],
        "journey_map": [
            "Frontend", "Backend", "Database", "Deployment", "Advanced Skills", "AI/ML"
        ],
        "why_roadmap": [
            { "title": "Systems Thinking", "desc": "Prioritizing the 'why' and 'how' over just syntax and snippets." },
            { "title": "Industry Focused", "desc": "Learning paths designed around what actual engineering teams require." },
            { "title": "Real Workflows", "desc": "Beyond tutorials — understanding the full lifecycle of a feature." },
            { "title": "Clear Path", "desc": "A logical progression from basic builder to advanced system designer." }
        ],
        "mindset_cards": [
            { "title": "Build systems, not pages", "desc": "Architecture matters more than individual views." },
            { "title": "Understand flow, not syntax", "desc": "Syntax is a search away; flow is an engineering skill." },
            { "title": "Deployment is part of dev", "desc": "If it's not live, it's just code on your machine." },
            { "title": "Debugging is engineering", "desc": "The best engineers are the best at finding why things break." }
        ],
        "project_flow": ["Idea", "Frontend", "Backend API", "Database", "Deployment", "Monitoring"],
        "skill_dependencies": [
            {
                "category": "Frontend",
                "chain": ["HTML", "CSS", "JS", "React", "Next.js"]
            },
            {
                "category": "Backend",
                "chain": ["Flask", "APIs", "Auth", "Django", "FastAPI"]
            },
            {
                "category": "Database",
                "chain": ["SQL", "ORM", "Cloud DB", "Scaling"]
            }
        ],
        "engineer_levels": [
            { "level": "Level 1", "name": "Builder", "desc": "Focus on UI and basic logic implementation." },
            { "level": "Level 2", "name": "Engineer", "desc": "Focus on reliability, testing, and backend flow." },
            { "level": "Level 3", "name": "System Designer", "desc": "Focus on scalability, performance, and architecture." },
            { "level": "Level 4", "name": "AI Engineer", "desc": "Focus on intelligent systems and agentic workflows." }
        ],
        "real_world_skills": [
            "Debugging strategy", "Reading logs", "API testing", "Git workflow", "Writing clean README", "Performance thinking"
        ],
        "architecture_thinking": ["Client", "API", "Service", "Database", "Cloud"],
        "closing_meaning": "This roadmap is designed to give clarity and direction toward real engineering mastery."
    },

    // -------------------------------------------------------------------------
    // 1. FRONTEND ENGINEERING (RESTORED FULL CONTENT)
    // -------------------------------------------------------------------------
    "frontend-philosophy": {
        "title": "Frontend Philosophy",
        "category": "Frontend Engineering",
        "step": 1,
        "hero_quote": "Frontend is not design.\nIt is system communication.",
        "description": "",
        "principles": [
            { "title": "Not Just Pretty", "desc": "Frontend engineering is often misunderstood as just 'making things look pretty'." },
            { "title": "Distributed Systems", "desc": "Building apps that run on untrusted, resource-constrained devices (browsers)." },
            { "title": "Perception Control", "desc": "You control the perception of performance, security, and accessibility." }
        ],
        "system_view": { "type": "diagram", "nodes": ["User Action", "Browser Event", "State Update", "Re-render", "DOM Paint"] },
        "skills": [
            {
                "title": "Core Engineering Principles",
                "subskills": [
                    { "name": "Clarity over Decoration", "desc": "A confused user is a lost user. Animation and style should serve the user's goal, not the developer's ego." },
                    { "name": "Performance", "desc": "The most beautiful site is useless if it takes 5 seconds to load. Performance is a feature, not an afterthought." },
                    { "name": "Accessibility", "desc": "The web is for everyone. Semantic HTML isn't just 'nice to have'; it's the baseline for professional engineering." }
                ]
            }
        ],
        "resources": [
            { "title": "Frontend Projects", "author": "Javascript Mastery", "img": "saasf.png", "url": "https://youtube.com/playlist?list=PL6QREj8te1P4-o8tvI3RF5NOEe0Amzd30&si=PgL7tNzsiDhM7ADz" },
            { "title": "React Projects", "author": "Javascript Mastery", "img": "rp.png", "url": "https://youtube.com/playlist?list=PL6QREj8te1P6wX9m5KnicnDVEucbOPsqR&si=hMvf5fAP60-AciQg" }

        ]
    },
    "frontend-html": {
        "title": "HTML Mastery",
        "category": "Frontend Engineering",
        "step": 2,
        "hero_quote": "HTML is the skeleton of the web.",
        "description": "",
        "principles": [
            { "title": "Foundations First", "desc": "It is tempting to rush to React, but 90% of accessibility issues stem from bad HTML." },
            { "title": "More Than Tags", "desc": "HTML is not just tags; it is the Document Object Model (DOM)." },
            { "title": "Machine Readable", "desc": "Assistive technology and search engines parse the DOM, not your CSS." }
        ],
        "system_view": { "type": "text", "content": "Semantics -> Accessibility -> SEO" },
        "skills": [
            {
                "title": "Semantic Architecture",
                "subskills": [
                    { "name": "Document Outline", "desc": "Using H1-H6 and Section/Article tags to create a logical hierarchy that machines can read." },
                    { "name": "Landmark Roles", "desc": "Defining 'Main', 'Nav', and 'Footer' so screen readers can jump directly to content." },
                    { "name": "DOM Tree", "desc": "Understanding parent-child relationships and how the browser constructs the visual tree." }
                ]
            }
        ],
        "resources": [
            { "title": "HTML Full Course  ", "author": "Sagar", "img": "html sagar.png", "url": "https://youtu.be/zysUIv0-xak?si=lE2yFe2MXmf3ZLLM" },
            { "title": "HTML Crash Course", "author": "BroCode", "img": "brocode html.png", "url": "https://youtu.be/HD13eq_Pmp8?si=EWjzbl9FkfwroT5X" },
            { "title": "Constraint Validation API", "author": "Web Dev Simplified", "img": "https://img.youtube.com/vi/fNcJuPIZ2WE/maxresdefault.jpg", "url": "https://www.youtube.com/watch?v=fNcJuPIZ2WE" }

        ]
    },
    "frontend-css": {
        "title": "CSS Architecture",
        "category": "Frontend Engineering",
        "step": 3,
        "hero_quote": "CSS is not styling.\nIt is layout engineering.",
        "description": "CSS is often mocked for being fragile, but that is because it is a powerful constraint-solving system.",
        "principles": [
            { "title": "Constraint Solver", "desc": "CSS is a powerful constraint-solving system, not just a paintbrush." },
            { "title": "The Box Model", "desc": "Everything is a box. Mastering padding, border, and margin is non-negotiable." },
            { "title": "Cascading", "desc": "Understanding inheritance and specificity prevents 'fragile code'." },
            { "title": "Render Pipeline", "desc": "Knowing how browser paints pixels (Reflow vs Repaint)." }
        ],
        "system_view": { "type": "diagram", "nodes": ["Parse CSS", "Recalculate Style", "Layout (Reflow)", "Paint", "Composite"] },
        "skills": [
            {
                "title": "Layout Systems",
                "subskills": [
                    { "name": "Flexbox Mental Model", "desc": "Understanding cross-axis alignment, flex-grow/shrink factors, and space distribution." },
                    { "name": "CSS Grid Architecture", "desc": "Creating comprehensive 2D layouts with named areas and implicit tracks." },
                    { "name": "Logical Properties", "desc": "Building international layouts using 'block-start' instead of 'top' for RTL support." }
                ]
            }
        ],
        "resources": [
            { "title": "CSS CRASH COURSE", "author": "Sagar", "img": "css sagar.png", "url": "https://youtu.be/ksD9g8cT8lI?si=onC9DuOL2Ou9wmmH" },
            { "title": "CSS ESSENTIALS ONE SHOT", "author": "BroCode", "img": "css brocode.png", "url": "https://youtu.be/wRNinF7YQqQ?si=KSJbUMtlxNLmyNeQ" }

        ]
    },
    "frontend-js": {
        "title": "JavaScript Internals",
        "category": "Frontend Engineering",
        "step": 4,
        "hero_quote": "JavaScript is a runtime system.",
        "description": "",
        "principles": [
            { "title": "Beyond Syntax", "desc": "Anyone can write a script. Engineers understand the engine." },
            { "title": "Memory Heap", "desc": "Where objects are stored and how garbage collection works." },
            { "title": "Call Stack", "desc": "Debugging complex race conditions requires understanding the stack." },
            { "title": "Event Loop", "desc": "How JS handles async concurrency despite being single-threaded." }
        ],
        "system_view": { "type": "diagram", "nodes": ["Call Stack", "Web APIs", "Callback Queue", "Event Loop", "Execution"] },
        "skills": [
            {
                "title": "Execution Model",
                "subskills": [
                    { "name": "The Call Stack", "desc": "Understanding LIFO (Last In, First Out) execution and stack overflow errors." },
                    { "name": "The Event Loop", "desc": "How JS handles async concurrency despite being single-threaded." },
                    { "name": "Closures & Scope", "desc": "How functions retain access to their lexical scope even after execution." }
                ]
            }
        ],
        "resources": [
            { "title": "JS CRASH COURSE", "author": "BroCode", "img": "js brocode.png", "url": "https://youtu.be/lfmg-EJ8gm4?si=0zFADTxIOvGykeqx" },
            { "title": "Javascript Playlist", "author": "Apna College", "img": "jsac.png", "url": "https://youtube.com/playlist?list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW&si=oBkBh9oZXEuTlW80" }

        ]
    },
    "frontend-modern": {
        "title": "Modern Engineering",
        "category": "Frontend Engineering",
        "step": 5,
        "hero_quote": "At scale, frontend becomes architecture.",
        "description": "",
        "principles": [
            { "title": "Scripts to Systems", "desc": "We move from writing scripts to architecting complex systems." },
            { "title": "Maintainability", "desc": "Code is read more than it is written. Optimize for reading." },
            { "title": "State Management", "desc": "Allocating data ownership correctly (Local vs Global)." },
            { "title": "Security", "desc": "Preventing XSS and ensuring secure data transmission." }
        ],
        "skills": [
            {
                "title": "Patterns",
                "subskills": [
                    { "name": "Component Design", "desc": "Applying Atomic Design (Atoms, Molecules, Organisms) to create reusable UIs." },
                    { "name": "State Management", "desc": "Knowing when to use Local State vs Context vs Global Stores (Redux/Zustand)." },
                    { "name": "Security (XSS/CSP)", "desc": "Preventing Cross-Site Scripting and configuring Content Security Policies." }
                ]
            }
        ],
        "resources": [
            { "title": "WEB SECURITY", "author": "Dmitriy Zhiganov", "img": "ws.png", "url": "https://youtu.be/-GfSbk_VqSk?si=KT7tro2FFNOCQ8de" },
            { "title": "RESPONSIVE WEB", "author": "Sherians", "img": "r.png", "url": "https://youtu.be/J_r6hBo9lO4?si=AXqEtkYRQAhaMHmb" },
            { "title": "LEARN THROUGH PROJECTS", "author": "WS CUBE", "img": "project.png", "url": "https://youtu.be/HVjjoMvutj4?si=B-rwqEb3Lfr7PJHu" }

        ]
    },
    "frontend-react": {
        "title": "React Architecture",
        "category": "Frontend Engineering",
        "step": 6,
        "hero_quote": "Predictable UI systems.",
        "description": "",
        "principles": [
            { "title": "Paradigm Shift", "desc": "React is not just a library; it is a way of thinking (Declarative UI)." },
            { "title": "Virtual DOM", "desc": "Minimizing expensive real DOM operations for performance." },
            { "title": "Predictability", "desc": "One-way data flow makes debugging easier." },
            { "title": "Testability", "desc": "Components as pure functions are easier to test." }
        ],
        "system_view": { "type": "diagram", "nodes": ["State Change", "Virtual DOM", "Diff Algorithm", "Reconciliation", "Real DOM"] },
        "skills": [
            {
                "title": "Core",
                "subskills": [
                    { "name": "Lifecycle & Effects", "desc": "Mastering the component lifecycle (Mount, Update, Unmount) and `useEffect`." },
                    { "name": "Hooks Mental Model", "desc": "Understanding closures in hooks and the Rules of Hooks." },
                    { "name": "Custom Hooks", "desc": "Extracting reusable logic into domain-specific hooks." }
                ]
            }
        ],
        "resources": [
            { "title": "REACT CRASH COURSE", "author": "React Docs", "img": "react.png", "url": "https://youtu.be/TtPXvEcE11E?si=AbaCQaY_THpvvt0F" },
            { "title": "BEST REACT PLAYLIST", "author": "Chai Aur Code", "img": "reactp.png", "url": "https://youtube.com/playlist?list=PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige&si=uSNFn1J_9d-3sxEA" }

        ]
    },
    "frontend-next": {
        "title": "Next.js & Production",
        "category": "Frontend Engineering",
        "step": 7,
        "hero_quote": "Frameworks remove friction.",
        "description": "",
        "principles": [
            { "title": "Server Side", "desc": "Moving logic to the server solves SPA performance issues." },
            { "title": "SEO", "desc": "Search enginges need content. specific rendering strategies (SSR/SSG)." },
            { "title": "Edge Computing", "desc": "Running logic closer to the user for speed." },
            { "title": "Fullstack", "desc": "Blurring the line between frontend and backend." }
        ],
        "skills": [
            {
                "title": "Rendering Architectures",
                "subskills": [
                    { "name": "SSR (Server Side)", "desc": "Rendering pages on demand for dynamic data." },
                    { "name": "SSG (Static Gen)", "desc": "Pre-rendering pages at build tune for speed." },
                    { "name": "ISR (Incremental)", "desc": "Updating static pages in the background without rebuilds." }
                ]
            }
        ],
        "resources": [
            { "title": "Next.js CRASH COURSE", "author": "CodeWithAntonio", "img": "next.png", "url": "https://youtu.be/843nec-IvW0?si=FznDHfKRBcUdVW-6" },
            { "title": "Express.js CRASH COURSE", "author": "Freecodecamp", "img": "e.png", "url": "https://youtu.be/Oe421EPjeBE?si=EcSCcpTyrsCogEip" }

        ]
    },

    // -------------------------------------------------------------------------
    // 2. BACKEND ENGINEERING (ELITE UPGRADE)
    // -------------------------------------------------------------------------
    "backend-philosophy": {
        "title": "Backend Philosophy",
        "category": "Backend Engineering",
        "step": 1,
        "hero_quote": "Backend engineering is the\nscience of reliability.",
        "description": "The backend is responsible for data integrity, system behavior, performance, security, and scalability. It is the bedrock of the product.",
        "system_view": { "type": "diagram", "nodes": ["Client", "API", "Business Logic", "Cache", "Database", "Response"] },
        "principles": [
            { "title": "Latency compounds", "desc": "Slow backend = dead product." },
            { "title": "Bad schemas destroy scale", "desc": "Data outlives code." },
            { "title": "Security must be proactive", "desc": "Never trust input." },
            { "title": "Observability is survival", "desc": "You cannot fix what you cannot see." },
            { "title": "Simplicity scales", "desc": "Complex systems fail in complex ways." }
        ],
        "skills": [],
        "resources": [
            { "title": "Backend Engineering Projects", "author": "Hussein Nasser", "img": "dpp.png", "url": "https://youtube.com/playlist?list=PL_SWATNcLmYmlMmEIb18iZldUEwAOONke&si=5qMfrjt3hShmTDlO" },
            { "title": "Node.js essentials for backend", "author": "AT&T Archives", "img": "node.png", "url": "https://youtube.com/playlist?list=PL78RhpUUKSwfeSOOwfE9x6l5jTjn5LbY3&si=2FjHwVk-fLSR3JgA" }

        ]
    },
    "backend-flask": {
        "title": "Stage 1: System Foundations (Flask)",
        "category": "Backend Engineering",
        "step": 2,
        "hero_quote": "Before mastering large frameworks,\nunderstand how the machine works.",
        "description": "",
        "principles": [
            { "title": "Transparency", "desc": "Flask exposes the raw request lifecycle. Nothing is hidden." },
            { "title": "Explicit Routing", "desc": "You define every route and middleware explicitly." },
            { "title": "Systems Thinking", "desc": "Engineers who understand systems outperform those who memorize frameworks." },
            { "title": "Debugging", "desc": "Understanding raw behavior creates elite debugging skills." }
        ],
        "system_view": { "type": "diagram", "nodes": ["Browser", "Flask", "Service Layer", "ORM", "Database"] },
        "comparisons": [
            {
                "title": "Why Flask First?",
                "items": [
                    { "key": "Transparency", "val": "Exposes the raw request lifecycle." },
                    { "key": "Clarity", "val": "You learn routing and middleware explicitly." },
                    { "key": "Debugging", "val": "Understanding raw behavior creates elite debugging skills." },
                    { "key": "Transferable", "val": "Once fundamentals are strong, Django is easy." }
                ]
            }
        ],
        "skills": [
            {
                "title": "Application Architecture",
                "subskills": [
                    { "name": "Project Structuring", "desc": "Organizing code for maintainability." },
                    { "name": "Blueprints", "desc": "Modular application design." },
                    { "name": "Config Management", "desc": "Handling environments (Dev/Prod) securely." }
                ]
            },
            {
                "title": "Request Lifecycle",
                "subskills": [
                    { "name": "WSGI", "desc": "The interface between web server and Python." },
                    { "name": "Routing", "desc": "URL dispatching mechanics." },
                    { "name": "Request/Response", "desc": "Headers, body, and status codes." }
                ]
            },
            {
                "title": "API Engineering",
                "subskills": [
                    { "name": "REST Design", "desc": "Resource-oriented architecture." },
                    { "name": "Serialization", "desc": "Transforming objects to JSON." },
                    { "name": "Status Codes", "desc": "Communicating outcome semantically." }
                ]
            }
        ],
        "resources": [
            { "title": "Flask Full Course", "author": "FreeCodeCamp", "img": "flask.png", "url": "https://youtube.com/playlist?list=PL7yh-TELLS1EyAye_UMnlsTGKxg8uatkM&si=zwVnjpmQiHuOq1I6" },
            { "title": "REST APIs with Flask", "author": "Miguel Grinberg", "img": "https://img.youtube.com/vi/GMppyAPbLYk/maxresdefault.jpg", "url": "https://www.youtube.com/watch?v=GMppyAPbLYk" },
            { "title": "Python Full Stack", "author": "FreeCodeCamp", "img": "f.png", "url": "https://youtube.com/playlist?list=PLWKjhJtqVAbnqBxcdjVGgT3uVR10bzTEB&si=jJzh_9Tm_0t6WRe3" }

        ]
    },
    "backend-advanced": {
        "title": "Stage 2: Advanced Concepts",
        "category": "Backend Engineering",
        "step": 3,
        "hero_quote": "Framework knowledge builds apps.\nSystem knowledge builds companies.",
        "description": "",
        "principles": [
            { "title": "Amateurs vs Pros", "desc": "Separate 'making it work' from 'making it safe and scalable'." },
            { "title": "Maintainability", "desc": "Designing for the future, not just for today." },
            { "title": "Reliability", "desc": "Systems must survive partial failures." },
            { "title": "Scale", "desc": "Handling 10x traffic without rewriting everything." }
        ],
        "system_view": { "type": "diagram", "nodes": ["Load Balancer", "App Servers", "Cache", "Database"] },
        "skills": [
            {
                "title": "Architectural Patterns",
                "subskills": [
                    { "name": "Service Layer", "desc": "Decoupling business logic from the web framework." },
                    { "name": "Repository Pattern", "desc": "Abstracting data access logic." },
                    { "name": "Dependency Injection", "desc": "Writing testable, decoupled code." }
                ]
            },
            {
                "title": "Reliability & Scale",
                "subskills": [
                    { "name": "Background Jobs", "desc": "Offloading logic to Celery/Redis." },
                    { "name": "Caching", "desc": "Redis concepts and invalidation strategies." },
                    { "name": "Rate Limiting", "desc": "Protecting API availability." }
                ]
            }
        ],
        "resources": [
            { "title": "Software Architechture", "author": "ByteByteGo", "img": "saf.png", "url": "https://youtube.com/playlist?list=PL4JxLacgYgqTgS8qQPC17fM-NWMTr5GW6&si=HypDXPEg131cM4Yh" },
            { "title": "DevOps", "author": "ArjanCodes", "img": "d.png", "url": "https://youtu.be/H5FAxTBuNM8?si=i1PAr6cRvs9D3g0J" }

        ]
    },
    "backend-django": {
        "title": "Stage 3: Django (Scale)",
        "category": "Backend Engineering",
        "step": 4,
        "hero_quote": "Django is not for learning backend.\nIt is for shipping reliable systems.",
        "description": "",
        "principles": [
            { "title": "Batteries Included", "desc": "Focus on product logic, not plumbing (Auth, Admin, ORM)." },
            { "title": "Speed to Market", "desc": "Django is optimized for deadlines and shipping." },
            { "title": "Standardization", "desc": "A consistent structure that any Django developer can jump into." },
            { "title": "Security Defaults", "desc": "Secure by default against common vulnerabilities." }
        ],
        "system_view": { "type": "diagram", "nodes": ["Client", "Django", "ORM", "Database"] },
        "comparisons": [
            {
                "title": "Flask vs Django",
                "items": [
                    { "key": "Flask", "val": "Optimization for Understanding and Flexibility." },
                    { "key": "Django", "val": "Optimization for Speed and Standard Structure." },
                    { "key": "Auth", "val": "Flask: Roll your own. Django: Built-in." },
                    { "key": "Admin", "val": "Flask: Build it. Django: Free." }
                ]
            }
        ],
        "skills": [
            {
                "title": "Django Architecture",
                "subskills": [
                    { "name": "Models & ORM", "desc": "Declarative database schemas." },
                    { "name": "Middleware", "desc": "Global request processing hooks." },
                    { "name": "Signals", "desc": "Event-driven internal communication." }
                ]
            },
            {
                "title": "Production Features",
                "subskills": [
                    { "name": "Auth Systems", "desc": "Users, Groups, and Permissions." },
                    { "name": "Admin Panel", "desc": "Instant internal tools." },
                    { "name": "Security", "desc": "CSRF, XSS, and SQLi protection defaults." }
                ]
            }
        ],
        "resources": [
            { "title": "Django Full Course", "author": " corey shefer", "img": "django.png", "url": "https://youtube.com/playlist?list=PL-osiE80TeTtoQCKZ03TU5fNfx2UY6U4p&si=CaY5cuJ4WP8PdHKw" },
            { "title": "Django Crash Course ", "author": "Very Academy", "img": "dpy.png", "url": "https://youtu.be/jBzwzrDvZ18?si=OeS8yvJ5HBlb2-YL" }

        ]
    },

    // -------------------------------------------------------------------------
    // 6. FASTAPI (High-Performance APIs)
    // -------------------------------------------------------------------------
    "backend-fastapi": {
        "title": "Stage 4: FastAPI (High-Performance APIs)",
        "category": "Backend Engineering",
        "step": 5,
        "hero_quote": "Why Modern Teams Use FastAPI\n• Built on ASGI for asynchronous execution\n• Extremely fast request handling\n• Automatic API documentation\n• Strong typing with Pydantic\n• Ideal for microservices and AI backends\n\nIf Django optimizes developer productivity, FastAPI optimizes runtime performance.",
        "description": "Built for engineers who care about speed, concurrency, and production-grade APIs.",
        "skills": [
            {
                "title": "Async Foundations",
                "subskills": [
                    { "name": "Async vs Sync", "desc": "Understand non-blocking architecture." },
                    { "name": "Event Loop & Coroutines", "desc": "Learn how concurrency actually works." },
                    { "name": "Await & Background Tasks", "desc": "Prevent request bottlenecks." },
                    { "name": "I/O vs CPU Bound", "desc": "Know when async helps." }
                ]
            },
            {
                "title": "API Engineering",
                "subskills": [
                    { "name": "Pydantic Models", "desc": "Strict validation with zero boilerplate." },
                    { "name": "Dependency Injection", "desc": "Build modular services." },
                    { "name": "Request / Response Schemas", "desc": "Eliminate runtime surprises." },
                    { "name": "Exception Handling", "desc": "Design predictable failures." },
                    { "name": "API Versioning", "desc": "Protect production clients." }
                ]
            },
            {
                "title": "Security Layer",
                "subskills": [
                    { "name": "OAuth2 / JWT", "desc": "High speed means nothing without protection." },
                    { "name": "Role-Based Authorization", "desc": "Granular access control." },
                    { "name": "Rate Limiting", "desc": "Prevent abuse." },
                    { "name": "CORS Configuration", "desc": "Secure cross-origin requests." },
                    { "name": "Input Validation", "desc": "Trust no one." }
                ]
            },
            {
                "title": "Production Stack",
                "subskills": [
                    { "name": "Uvicorn / ASGI", "desc": "What actually runs your app." },
                    { "name": "Gunicorn Workers", "desc": "Horizontal scaling." },
                    { "name": "PostgreSQL Integration", "desc": "Async drivers." },
                    { "name": "Redis Caching", "desc": "Reduce DB load." },
                    { "name": "Docker Deployment", "desc": "Environment consistency." }
                ]
            }
        ],
        "system_view": { "type": "diagram", "nodes": ["Client", "API Gateway", "FastAPI", "Workers", "DB"] },
        "comparisons": [
            {
                "title": "Framework Comparison",
                "items": [
                    { "key": "Flask", "val": "Flexibility" },
                    { "key": "Django", "val": "Structure" },
                    { "key": "FastAPI", "val": "Performance" }
                ]
            }
        ],
        "resources": [
            { "title": "FastAPI Full Course", "author": "Architecture", "img": "fastapi.png", "url": "https://youtu.be/7t2alSnE2-I?si=HryUNFLDB5eUHzM4" }
        ]
    },

    // -------------------------------------------------------------------------
    // 3. DATABASE ENGINEERING (ELITE)
    // -------------------------------------------------------------------------
    "database-philosophy": {
        "title": "Database Philosophy",
        "category": "Database Engineering",
        "step": 1,
        "hero_quote": "Your database is your system’s memory.\nDesign it poorly, and your future collapses.",
        "description": "Backend engineers must respect data modeling. Code can be refactored easily; migrating 10TB of poorly modeled data is a nightmare.",
        "system_view": { "type": "text", "content": "Data > Code" },
        "principles": [
            { "title": "Schema is Architecture", "desc": "It defines what your system can represent." },
            { "title": "Normalization", "desc": "Reduce redundancy to prevent anomalies." },
            { "title": "Consistency", "desc": "ACID guarantees are expensive but worth it." }
        ],
        "skills": [],
        "resources": [
            { "title": "Database Realtime Projects", "author": "Zero Analyst", "img": "rsql.png", "url": "https://youtube.com/playlist?list=PLF2u7Zn-dIxbeais0AkBxUqdWM1hnSJDS&si=t_vexI8ICjCwe_gq" },
            { "title": "Firebase Projects", "author": "Devknus", "img": "fp.png", "url": "https://youtube.com/playlist?list=PLP6ZQp0XC38k9lF_cMvbs08avLsxS7iuQ&si=sKbWmAlxLOsrskWS" }

        ]
    },
    "database-sql": {
        "title": "SQL Mastery",
        "category": "Database Engineering",
        "step": 2,
        "hero_quote": "Schema design is architecture.",
        "description": "",
        "principles": [
            { "title": "Structured Data", "desc": "Forces engineers to think clearly about their domain." },
            { "title": "Normalization", "desc": "Reducing redundancy to prevent data anomalies." },
            { "title": "Performance Internal", "desc": "Understanding B-Trees and indexing strategies." },
            { "title": "Complex Querying", "desc": "Retrieving exactly what you need in one go." }
        ],
        "system_view": { "type": "diagram", "nodes": ["App", "Query", "Index", "Disk"] },
        "skills": [
            {
                "title": "Data Modeling",
                "subskills": [
                    { "name": "Normalization", "desc": "3NF to reduce redundancy." },
                    { "name": "Entity Relationships", "desc": "One-to-Many, Many-to-Many mechanics." }
                ]
            },
            {
                "title": "Query & Perf",
                "subskills": [
                    { "name": "Joins", "desc": "Inner, Outer, Left, Right execution." },
                    { "name": "Indexing Strategy", "desc": "B-Trees and composite indexes." },
                    { "name": "Query Plans", "desc": "Reading EXPLAIN outputs." }
                ]
            }
        ],
        "resources": [
            { "title": "SQL Crash Course", "author": "Brocode", "img": "sql.png", "url": "https://youtu.be/5OdVJbNCSso?si=_i2gcNC6cPqqyXKU" },
            { "title": "SQL Full Course", "author": "Brocode", "img": "sqlp.png", "url": "https://youtube.com/playlist?list=PLZPZq0r_RZOMskz6MdsMOgxzheIyjo-BZ&si=zZwG2EDYvlxTnWnq" },

            { "title": "Database Design Guide", "author": "Caleb Curry", "img": "https://img.youtube.com/vi/ztHopE5Wnpc/maxresdefault.jpg", "url": "https://www.youtube.com/watch?v=ztHopE5Wnpc" }
        ]
    },
    "database-cloud": {
        "title": "Cloud Databases",
        "category": "Database Engineering",
        "step": 3,
        "hero_quote": "Modern systems separate\ncompute from storage.",
        "description": "",
        "principles": [
            { "title": "Managed Services", "desc": "When to use AWS RDS vs running your own container." },
            { "title": "Workload Matching", "desc": "Choosing the right engine (Relational vs NoSQL vs Key-Value)." },
            { "title": "Scalability", "desc": "Horizontal vs Vertical scaling patterns." },
            { "title": "Availability", "desc": "Replicas and backups for disaster recovery." }
        ],
        "system_view": { "type": "diagram", "nodes": ["App Servers", "Managed DB", "Replicas"] },
        "comparisons": [
            {
                "title": "Engine Selection",
                "items": [
                    { "key": "Firebase", "val": "Realtime apps & Rapid Prototyping." },
                    { "key": "AWS RDS", "val": "Production relational workloads (Postgres)." },
                    { "key": "MongoDB", "val": "Flexible schemas & Document storage." },
                    { "key": "DynamoDB", "val": "High Scale Key-Value lookups." }
                ]
            }
        ],
        "skills": [],
        "resources": [
            { "title": "Firebase Explained", "author": "Freecodecamp", "img": "fire.png", "url": "https://youtu.be/fgdpvwEWJ9M?si=A0WNB8sWld3bTCOq" },
            { "title": "MongoDB FULL Course", "author": "Engineering Digest", "img": "m.png", "url": "https://youtube.com/playlist?list=PLA3GkZPtsafZydhN4nP0h7hw7PQuLsBv1&si=qsleB0inasa5f4gN" },
            { "title": "AWS", "author": "edureka", "img": "aws.png", "url": "https://youtu.be/k1RI5locZE4?si=mWO31MHH42Nmca4B" }

        ]
    },

    // -------------------------------------------------------------------------
    // 4. DEPLOYMENT (NEW SECTION)
    // -------------------------------------------------------------------------
    "deployment-philosophy": {
        "title": "Deployment Philosophy",
        "category": "Deployment",
        "step": 1,
        "hero_quote": "A project is not real\nuntil it is deployed.",
        "description": "",
        "principles": [
            { "title": "Real World", "desc": "Deployment transforms code into a usable system." },
            { "title": "The Bridge", "desc": "It bridges the gap between 'working on localhost' and 'serving the world'." },
            { "title": "Automation", "desc": "Humans make mistakes. Scripts do not." },
            { "title": "Zero Downtime", "desc": "Deploy without breaking active users." }
        ],
        "system_view": { "type": "text", "content": "Local -> Build -> Ship -> Run" },
        "principles": [
            { "title": "Reproducibility", "desc": "It must work on any machine (Docker)." },
            { "title": "Automation", "desc": "Humans make mistakes. Scripts do not." },
            { "title": "Zero Downtime", "desc": "Deploy without breaking active users." }
        ],
        "skills": [],
        "resources": [
            { "title": "Production Grade Deployment", "author": "Project", "img": "devopsp.png", "url": "https://youtu.be/OW4ZtXL6Vyc?si=zuce-FlO7PU3ei-O" },
            { "title": "Deplyment in oneshot", "author": "Chai aur Code", "img": "fsd.png", "url": "https://youtu.be/vzVbqXVID-Y?si=mLo251WUN2oO5Aaz" }

        ]
    },
    "deployment-hosting": {
        "title": "Modern Hosting & Deployment",
        "category": "Deployment",
        "step": 2,
        "hero_quote": "Shipping software is a core engineering skill.",
        "description": "Writing code is only half the job — deployment is what makes systems usable in the real world. We focus on reliability, automation, and security.",
        "hide_view_controls": true,

        // SECTION 1: PRINCIPLES (Cards)
        "principles": [
            { "title": "Reliability", "desc": "Systems must remain accessible without downtime." },
            { "title": "Scalability", "desc": "Choose platforms that grow with your product." },
            { "title": "Automation", "desc": "Manual deployment is fragile. Engineers automate." },
            { "title": "Security", "desc": "Secrets belong in env vars — never inside code." }
        ],

        // SECTION 2: HOSTING GRID
        "hosting_platforms": [
            {
                "name": "Vercel",
                "best_for": "React, Next.js, Frontend",
                "reason": "Instant deployments, global CDN, extremely fast performance.",
                "difficulty": "Beginner → Intermediate",
                "free_tier": "Excellent"
            },
            {
                "name": "Render",
                "best_for": "Flask, Django, Node",
                "reason": "Production-style infrastructure without DevOps complexity.",
                "difficulty": "Intermediate",
                "free_tier": "Very strong"
            },
            {
                "name": "Netlify",
                "best_for": "Static sites",
                "reason": "Seamless GitHub integration and fast builds.",
                "difficulty": "Beginner",
                "free_tier": "Good"
            },
            {
                "name": "PythonAnywhere",
                "best_for": "Simple Flask Apps",
                "reason": "Python-first environment with simple setup.",
                "difficulty": "Beginner",
                "free_tier": "Okay"
            },
            {
                "name": "GitHub Pages",
                "best_for": "Documentation / Portfolio",
                "reason": "Free hosting directly from your repo.",
                "difficulty": "Beginner",
                "free_tier": "Free"
            },
            {
                "name": "Fly.io",
                "best_for": "Global Apps",
                "reason": "Runs services close to users worldwide (Edge).",
                "difficulty": "Advanced",
                "free_tier": "Limited"
            }
        ],

        // SECTION 3: SYSTEM VIEW
        "system_view": { "type": "diagram", "nodes": ["Local Dev", "Git Push", "Build Process", "Cloud Infra", "Live App"] },

        // SECTION 4 & 5: GUIDES (TIMELINES)
        "deployment_guides": [
            {
                "title": "Frontend Deployment (Vercel)",
                "steps": [
                    { "name": "Push Code", "desc": "Maintain a clean repo structure on GitHub." },
                    { "name": "Import Repo", "desc": "Connect Vercel to GitHub. Framework settings auto-detect." },
                    { "name": "Configure Build", "desc": "Add environment variables (API keys) if required." },
                    { "name": "Deploy", "desc": "Observe build logs. Engineers read logs, they don't ignore them." },
                    { "name": "Production URL", "desc": "Connect a custom domain when ready." }
                ],
                "tip": "Never expose API keys in frontend code.",
                "resources": [
                    { "title": "Deploy React to Vercel", "author": "Vercel", "img": "vercel.png", "url": "https://youtu.be/E8xaV6fiTaA?si=IUtDDfW_F0KSNBty" },
                    { "title": "Github Dekstop", "author": "Vercel", "img": "git.png", "url": "https://youtu.be/chgtytPZTYs?si=JTaJuqmfGBzrbG1A" },
                    { "title": "Github Hosting", "author": "gith.png", "img": "gith.png", "url": "https://youtu.be/-tNcdd7Xy2k?si=1q5xe8b1oTzhMtf3" }

                ]
            },
            {
                "title": "Backend Deployment (Render)",
                "steps": [
                    { "name": "Prepare Repo", "desc": "Include requirements.txt and a Procfile/Start Command." },
                    { "name": "Create Web Service", "desc": "Connect GitHub repo to Render." },
                    { "name": "Build Command", "desc": "pip install -r requirements.txt" },
                    { "name": "Start Command", "desc": "gunicorn app:app (Production Server)", "tip": "Gunicorn is a production-grade server." },
                    { "name": "Env Variables", "desc": "Add secrets in platform settings." },
                    { "name": "Deploy", "desc": "Monitor logs for boot errors." }
                ],
                "resources": [
                    { "title": "Deploy on Render", "author": "Tech With Tim", "img": "render.png", "url": "https://youtu.be/vwoUriuqcio?si=gib_U56ZKPJrUsK-" }

                ]
            }
        ],

        // SECTION 6: DECISION PATHS (New V12)
        "decision_paths": {
            "title": "Choosing the Right Deployment Path",
            "subtitle": "Not every project needs the same infrastructure.\nStrong engineers select platforms based on system requirements — not trends.",
            "cards": [
                {
                    "type": "Portfolio / Documentation",
                    "platform": "GitHub Pages",
                    "why": "Fast, reliable hosting for static websites with zero backend complexity."
                },
                {
                    "type": "React or Next.js Applications",
                    "platform": "Vercel",
                    "why": "Optimized for frontend frameworks with global CDN and instant deployments."
                },
                {
                    "type": "Flask / Django APIs",
                    "platform": "Render",
                    "why": "Supports backend services with production-style infrastructure."
                },
                {
                    "type": "Beginner Python Apps",
                    "platform": "PythonAnywhere",
                    "why": "Simplifies deployment when learning server-side fundamentals."
                },
                {
                    "type": "Containerized Applications",
                    "platform": "Fly.io or AWS",
                    "why": "Designed for scalable systems that require deeper infrastructure control."
                }
            ]
        },

        // SECTION 7: PRODUCTION READINESS (New V12)
        "production_readiness": {
            "title": "Before You Deploy to Production",
            "subtitle": "Deployment is not just about going live — it is about staying reliable.",
            "cards": [
                {
                    "icon": "🔒",
                    "title": "Environment Variables",
                    "explanation": "Store secrets like API keys and database credentials securely outside your code.",
                    "why_matters": "Prevents security breaches."
                },
                {
                    "icon": "floppy_disk",
                    "title": "Database Backups",
                    "explanation": "Enable automated backups so your data can be restored if something fails.",
                    "why_matters": "Protects against irreversible data loss."
                },
                {
                    "icon": "bug",
                    "title": "Error Tracking",
                    "explanation": "Use tools like Sentry to monitor crashes and exceptions in real time.",
                    "why_matters": "Engineers fix issues before users notice them."
                },
                {
                    "icon": "chart_with_upwards_trend",
                    "title": "Uptime Monitoring",
                    "explanation": "Set alerts if your application becomes unreachable.",
                    "why_matters": "Reliability builds user trust."
                }
            ]
        },



        "final_micro_line": "Reliable deployment is what separates experiments from real software."
    },

    // -------------------------------------------------------------------------
    // 5. ADVANCED ENGINEERING (New V13)
    // -------------------------------------------------------------------------
    "advanced-engineering": {
        "title": "Advanced Engineering",
        "category": "Advanced Engineering",
        "hide_view_controls": true,
        "hero_quote": "This layer separates developers from engineers.\nYou are no longer learning tools — you are learning how large systems survive scale.",
        "description": "",

        "progress_path": ["Developer", "Advanced Developer", "Engineer", "Senior Engineer", "Architect"],

        "tiers": [
            {
                "title": "Designing Systems That Scale",
                "descriptor": "Understand how millions of users interact with software simultaneously.",
                "items": ["System Design Fundamentals", "Load Balancing", "CAP Theorem", "Caching Strategies", "Event-Driven Architecture"]
            },
            {
                "title": "Making Software Fast",
                "descriptor": "Performance is a feature — not an afterthought.",
                "items": ["Redis", "Query Optimization", "Indexing", "CDN", "Lazy Loading"]
            },
            {
                "title": "Engineering for Failure",
                "descriptor": "Production systems are defined by how they behave when things go wrong.",
                "items": ["Observability", "Logging", "Monitoring", "Circuit Breakers", "Retry Patterns"]
            },
            {
                "title": "Shipping Like Elite Teams",
                "descriptor": "Great engineers don't just build — they ship safely and repeatedly.",
                "items": ["CI/CD", "Infrastructure as Code", "Docker Best Practices", "Kubernetes (Conceptual Only)", "Blue-Green Deployment"]
            }
        ],

        "curated_resources": {
            "title": "Curated Engineering Intelligence",
            "label": "High-signal knowledge. Zero fluff.",
            "items": [
                {
                    "title": "Git and Github",
                    "img": "gg.png",
                    "tag": "Git & Github",
                    "duration": "3 hrs",
                    "difficulty": "Medium",
                    "url": "https://youtu.be/q8EevlEpQ2A?si=068y2YH5tcVjOe9G"
                },
                {
                    "title": "Docker",
                    "img": "docker.png",
                    "tag": "PERFORMANCE",
                    "duration": "2 hrs",
                    "difficulty": "Upper-Intermediate",
                    "url": "https://youtu.be/exmSJpJvIPs?si=36fl3kzdifZ1q84x"
                },
                {
                    "title": "System Design",
                    "img": "system design.png",
                    "tag": "SCALING",
                    "duration": "60 Min",
                    "difficulty": "Advanced",
                    "url": "https://youtube.com/playlist?list=PLA3GkZPtsafZdyC5iucNM_uhqGJ5yFNUM&si=K96nKf90vjnSqgQT"
                },
                {
                    "title": "CI/CD with GitHub Actions",
                    "img": "https://img.youtube.com/vi/R8_veQiYBjI/maxresdefault.jpg",
                    "tag": "DEVOPS",
                    "duration": "45 Min",
                    "difficulty": "Upper-Intermediate",
                    "url": "https://www.youtube.com/watch?v=R8_veQiYBjI"
                },
                {
                    "title": "API",
                    "img": "api.png",
                    "tag": "TESTING",
                    "duration": "3 hrs",
                    "difficulty": "Upper-Intermediate",
                    "url": "https://youtu.be/WXsD0ZgxjRw?si=bhGaBsbdPZykECtP"
                },
                {
                    "title": "Microservices",
                    "img": "micro.png",
                    "tag": "RELIABILITY",
                    "duration": "2 hrs",
                    "difficulty": "Advanced",
                    "url": "https://youtu.be/0iB5IPoTDts?si=7qhmm_cqnSw2eQE4"
                },
                // NEW CARDS
                {
                    "title": "Security",
                    "img": "security.png",
                    "tag": "SCALING",
                    "duration": "45 Min",
                    "difficulty": "Advanced",
                    "url": "https://youtube.com/playlist?list=PLJq-63ZRPdBt-RFGwsJO9Pv6A8ZwYHua9&si=gpb_hkGem5Fkp5GM"
                },

                {
                    "title": "Kubernetes Explained Simply",
                    "img": "https://img.youtube.com/vi/d6WC5n9G_sM/maxresdefault.jpg",
                    "tag": "DEVOPS",
                    "duration": "3 hrs",
                    "difficulty": "Advanced",
                    "url": "https://www.youtube.com/watch?v=d6WC5n9G_sM"
                }
            ]
        },

        "final_micro_line": "Most developers stop at frameworks. Engineers understand systems."
    },

    // -------------------------------------------------------------------------
    // 7. AI / ML ENGINEERING
    // -------------------------------------------------------------------------
    "ai-ml-engineering": {
        "title": "AI / ML Engineering Roadmap",
        "category": "AI / ML Engineering",
        "step": 1,
        "hero_quote": "From Software Engineer → Intelligent Systems Builder.",
        "description": "The next evolution of software engineering is integrating intelligence into systems.",
        "skills": [
            {
                "title": "Python & Data Foundation",
                "subskills": [
                    { "name": "Python Mastery", "desc": "Advanced Python, memory management, async patterns." },
                    { "name": "OOP", "desc": "Object-Oriented design for scalable ML systems." },
                    { "name": "List, List-Comprehension, Sets & Dictionary", "desc": "Imp topics." },
                    { "name": "Data Handling", "desc": "Pandas, NumPy, and efficient data processing." },
                    { "name": "Visualization", "desc": "Matplotlib, Seaborn for data insights." },
                    { "name": "Data Preprocessing", "desc": "Cleaning, normalization, and feature engineering." }
                ]
            },
            {
                "title": "Mathematics for ML",
                "subskills": [
                    { "name": "Linear Algebra", "desc": "Vectors, Matrices, Eigenvalues." },
                    { "name": "Probability", "desc": "Distributions, Bayesian inference." },
                    { "name": "Statistics", "desc": "Hypothesis testing, A/B testing." },
                    { "name": "Calculus", "desc": "Gradient descent, optimization." },
                    { "name": "Concept", "desc": "Math is the language of machine learning." }
                ]
            },
            {
                "title": "Machine Learning Core",
                "subskills": [
                    { "name": "Supervised Learning", "desc": "Regression, Classification." },
                    { "name": "Scikit-learn & Kaggle", "desc": "Libraries." },
                    { "name": "Algorithms", "desc": "Logistic Regression, Decision Trees, KNN, Naive Bayes." },
                    { "name": "Unsupervised", "desc": "K-Means, DBSCAN, PCA." },
                    { "name": "Additional concepts", "desc": "Precision, Recall, F1 score, bias/variance tradeoff." },
                    { "name": "Reinforcement Learning", "desc": "Agents, environments, rewards." }
                ]
            },
            {
                "title": "Deep Learning",
                "subskills": [
                    { "name": "Neural Networks", "desc": "Perceptrons, backpropagation." },
                    { "name": "CNN", "desc": "Computer Vision architectures." },
                    { "name": "RNN / LSTM / FNN", "desc": "Sequential data and time series." },
                    { "name": "Transformers", "desc": "Attention mechanisms (The foundation of LLMs)." },
                    { "name": "Frameworks", "desc": "PyTorch vs TensorFlow vs Keras." }
                ]
            },
            {
                "title": "Generative AI",
                "subskills": [
                    { "name": "LLMs", "desc": "Large Language Models architecture and fine-tuning." },
                    { "name": "RAG", "desc": "Retrieval-Augmented Generation systems." },
                    { "name": "GANs", "desc": "Generative Adversarial Networks." },
                    { "name": "Agentic AI", "desc": "Building autonomous AI agents." },
                    { "name": "APIs & Tools", "desc": "OpenAI, Anthropic, LangChain." }
                ]
            }
        ],
        "production_readiness": {
            "title": "You are not an AI Engineer until you ship projects.",
            "subtitle": "Theory is useless without application.",
            "cards": [
                { "icon": "chart_with_upwards_trend", "title": "Recommendation System", "explanation": "Build a movie or product recommender.", "why_matters": "Core business value." },
                { "icon": "lock", "title": "Medical AI", "explanation": "Disease detection from images.", "why_matters": "High-stakes accuracy." },
                { "icon": "floppy_disk", "title": "Finance Prediction", "explanation": "Stock price or fraud detection.", "why_matters": "Time-series mastery." },
                { "icon": "bug", "title": "GenAI Assistant", "explanation": "Chatbot with RAG capabilities.", "why_matters": "Modern AI interaction." }
            ]
        },
        "resources": [
            { "title": "Python Crash Course", "author": "Sagar", "img": "py.png", "url": "https://youtu.be/gPvYox9JIYI?si=fjZtL6UisY7Oglfo" },
            { "title": "Numpy", "author": "Brocode", "img": "numpy.png", "url": "https://youtube.com/playlist?list=PLZPZq0r_RZOMldEsyG8-3BebUNbTFVfmY&si=StZLzhtmQG0tQILF" },
            { "title": "Mathplotlib", "author": "Brocode", "img": "mathp.png", "url": "https://youtube.com/playlist?list=PLZPZq0r_RZONpa_Xg1MmyjmctJjL4l3Ay&si=7o0HfeydTCJR3E98" },
            { "title": "Pandas", "author": "Brocode", "img": "pandas.png", "url": "https://youtube.com/playlist?list=PLZPZq0r_RZONoiL6kRbNM9nPiUM0eErWG&si=gMbkJyM5n4FNBASb" },
            { "title": "Seaborn", "author": "KGP Talkie", "img": "sea.png", "url": "https://youtu.be/GcXcSZ0gQps?si=cqkeZm4xw7QuOADs" },
            { "title": "Maths ML", "author": "Data Dissection", "img": "mathsml.png", "url": "https://youtube.com/playlist?list=PLlpUUtQ9RrF76jvALwrTp0oOGfk0EGC3s&si=IokDzPRoUCEMOkA3" },
            { "title": "OpenCV", "author": "Sagar", "img": "ocv.png", "url": "https://youtu.be/yQu_3e7MAr0?si=YvPYz2_apjy_b6L4" },
            { "title": "Machine Learning Course", "author": "Krish Naik", "img": "ml.png", "url": "https://youtube.com/playlist?list=PLZoTAELRMXVPjaAzURB77Kz0YXxj65tYz&si=Eb4AxpdVVn7v7ztI" },
            { "title": "Deep Learning Course", "author": "Krish Naik", "img": "dl.png", "url": "https://youtube.com/playlist?list=PLZoTAELRMXVPiyueAqA_eQnsycC_DSBns&si=s2bRKbGTue8g4111" },
            { "title": "Deep Learning Crash Course", "author": "Krish Naik", "img": "dlcc.png", "url": "https://youtu.be/d2kxUVwWWwU?si=LjwQo70GC8JRBXjn" },
            { "title": "PyTorch for Deep Learning", "author": "Daniel Bourke", "img": "https://img.youtube.com/vi/V_xro1bcAuA/maxresdefault.jpg", "url": "https://youtu.be/V_xro1bcAuA?si=ot4qOdvqzzfNKRae" },
            { "title": "TensorFlow Developer", "author": "Google", "img": "https://img.youtube.com/vi/tPYj3fFJGjk/maxresdefault.jpg", "url": "https://youtu.be/tPYj3fFJGjk?si=6EB80WRwSMSAp0RY" },
            { "title": "Transformers Course", "author": "Standford", "img": "t.png", "url": "https://youtube.com/playlist?list=PLoROMvodv4rOCXd21gf0CF4xr35yINeOy&si=VDUZyy4xhn0wPZ7d" },
            { "title": "NLP Course", "author": "Krish Naik", "img": "nlp.png", "url": "https://youtube.com/playlist?list=PLZoTAELRMXVNNrHSKv36Lr3_156yCo6Nn&si=tfCkWw_lMfC9L52I" },
            { "title": "Advanced NLP", "author": "statquest", "img": "anlp.png", "url": "https://youtube.com/playlist?list=PLblh5JKOoLUIxGDQs4LFFD--41Vzf-ME1&si=w-PNav9t3O8pvN7h" },
            { "title": "Hugging Face Course", "author": "Hugging face", "img": "hf.png", "url": "https://youtube.com/playlist?list=PLo2EIpI_JMQvWfQndUesu0nPBAtZ9gP1o&si=Jx5ohThNdcIBAo6Y" },
            { "title": "Neural Networks Course", "author": "3blue1brown", "img": "nn.png", "url": "https://youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&si=0lVXHq49xhC7gfcB" },
            { "title": "RAG Course", "author": "Krish Naik", "img": "rag.png", "url": "https://youtube.com/playlist?list=PLZoTAELRMXVM8Pf4U67L4UuDRgV4TNX9D&si=PhY_emZfDR5qZvfq" },
            { "title": "GAN Course", "author": "Aladdin Persson", "img": "gan.png", "url": "https://youtube.com/playlist?list=PLhhyoLH6IjfwIp8bZnzX8QR30TRcHO8Va&si=i8zvGzi4H2ZQ09zL" },
            { "title": "Keras for Deep Learning", "author": "Daniel Bourke", "img": "keras.png", "url": "https://youtu.be/qFJeN9V1ZsI?si=Qs1V3JiW5k6N3n6X" },
            { "title": "GenAI and LLMs", "author": "Venkata Reddy", "img": "llm.png", "url": "https://youtube.com/playlist?list=PL2hXNYim5xvop-LH93T2P75Y-09GIyHG6&si=3rdoKoIaT55AYuS2" },
            { "title": "GenAI and LLMs", "author": "Freecodecamp", "img": "genai.png", "url": "https://youtu.be/nJ25yl34Uqw?si=qmNZ5NWrd1bc4aev" },
            { "title": "Agentic AI Course", "author": "Edureka", "img": "aai1.png", "url": "https://www.youtube.com/live/-rUKr8JDits?si=SJmr8MYbT_BV5vHD" },
            { "title": "Agentic AI Course Project", "author": "Freecodecamp", "img": "aai2.png", "url": "https://youtu.be/YtHdaXuOAks?si=Xwc4xzfqLJA3r87P" },
            { "title": "API Projects", "author": "APIPYTHON", "img": "apip.png", "url": "https://youtube.com/playlist?list=PLBeeFF3JmXWBgBgL9tVrnSBgHEF69J2RU&si=g_GXESM8kXGikJf1" }
        ],
        "final_micro_line": "The future belongs to those who allow machines to learn."
    },

    "ai-ml-full-roadmap": {
        "title": "AI/ML Engineering – Complete Roadmap",
        "category": "AI / ML Engineering",
        "hero_quote": "End-to-end AI Engineer path:\nPython → ML → DL → GenAI → Agentic AI → Data Engineering.",
        "description": "Comprehensive structured syllabus for mastering modern AI/ML development.",
        "full_modules": [
            {
                "title": "Module 1: Fundamentals of Python",
                "units": [
                    { "title": "UNIT 1: The Basics of Python Programming", "bullets": ["Understanding Problem Solving", "Why Python", "IDE (Integrated Development Environment)", "Anaconda & Jupyter Notebook", "First Python Program"] },
                    { "title": "UNIT 2: Variables and Operators", "bullets": ["Arithmetic Operators", "Assignment Operators", "Boolean & Logical Operators", "Comparison Operators", "Bitwise Operator"] },
                    { "title": "UNIT 3: Built-in Functions", "bullets": ["Round & Divmod", "Isinstance & Pow", "Input, Int, Float", "Len, Min, Max", "Sorted & Help"] },
                    { "title": "UNIT 4: Control Flow", "bullets": ["If Condition", "If else", "If-Elif-else", "Nested if"] },
                    { "title": "UNIT 5: Concepts of Loops", "bullets": ["While Loop", "Break & Continue", "For Loop & Range", "Nested Loops"] },
                    { "title": "UNIT 6: User-Defined Functions", "bullets": ["Introduction & Doc String", "Input Arguments & Order", "Return Statement", "*args and **kwargs", "Lambda function"] },
                    { "title": "UNIT 7: Python Strings", "bullets": ["Indexing & Slicing", "Methods (strip, lower, upper, replace, split)", "Methods (title, find, isalnum, isalpha)", "Multiline & Substrings", "Loops in string"] },
                    { "title": "UNIT 8: Python List", "bullets": ["Indexing & Slicing", "Methods (Append, Extend, Insert)", "Methods (Remove, Pop, Clear, Count)", "Loops & Conditional statements in List"] },
                    { "title": "UNIT 9: Python Tuples", "bullets": ["Concatenation & Nesting", "Length, Count, Indexing", "Tuple Constructor", "Unpacking Tuples"] },
                    { "title": "UNIT 10: Python Sets", "bullets": ["Methods (add, update, remove, union)", "Methods (intersection, difference)", "Isdisjoint, Issuperset, Issubset", "Loops in sets"] },
                    { "title": "UNIT 11: Python Dictionary", "bullets": ["Methods (len, keys, values, items)", "Methods (get, update, pop, popitem)", "Nested Dictionaries", "Loops in dictionary"] },
                    { "title": "UNIT 12: Object Oriented Programming", "bullets": ["OOPS Basic concept & Classes", "Polymorphism & Encapsulation", "Inheritance (Single, Multilevel, Multiple)", "Abstraction & Decorators", "Class & Static methods", "Magic/Dunder/Property decorators"] },
                    { "title": "UNIT 13: Files Handling", "bullets": ["Working with Files", "Reading & Writing files", "Buffered Read and Write", "Logging & Debugger"] },
                    { "title": "UNIT 14: Exception Handling", "bullets": ["Try, Except, Else, Finally", "Custom Exception Handling", "General Use Exceptions", "Best Practices"] }
                ]
            },
            {
                "title": "Module 2: Python Libraries",
                "units": [
                    { "title": "UNIT 1: NumPy", "bullets": ["Nd Array Object & Data Types", "Array Creation & Attributes", "Indexing, Slicing, Broadcasting", "Array Manipulation & Binary Ops", "Math, Arithmetic, Statistical Functions", "Linear Algebra &Matrix Library"] },
                    { "title": "UNIT 2: Pandas", "bullets": ["Reading Data Systems", "Data Frame Operations", "Re-Indexing & Iteration", "Sorting & Visualization", "Window Functions & Time Functionality", "Categorical Data & Visualization Tools"] },
                    { "title": "UNIT 3: Matplotlib", "bullets": ["Bar, Scatter, Histogram", "Pie, Stem, Box, Area Plots", "Subplots & Savefig", "Text & Axis customization"] },
                    { "title": "UNIT 4: Seaborn", "bullets": ["Heatmap, Count, Violin Plots", "Pair, Strip, Box, Factor Plots", "Cat, Styling, Facet Grid", "Line, Histogram, Bar Plots"] },
                    { "title": "UNIT 5: Plotly", "bullets": ["Bubble, Bar, Pie Charts", "Creating maps", "Time Series"] }
                ],
                "projects": ["Google Image Scrapping", "Covid-19 Impacts Analysis", "Movie-Recommendation System", "WhatsApp Chats Analysis", "Smart Price Comparison Tool"]
            },
            {
                "title": "Module 3: Statistics",
                "units": [
                    { "title": "Core Concepts", "bullets": ["Introduction & Types of Statistics", "Levels of Measurement", "Central Tendency (Python)", "Dispersion & Skewness", "Covariance & Correlation"] },
                    { "title": "Probability", "bullets": ["PDF, PMF, CDF", "Bernoulli, Binomial, Poisson Distribution", "Normal/Gaussian & Uniform Distribution", "Z Stats & Central Limit Theorem"] },
                    { "title": "Hypothesis Testing", "bullets": ["Estimates & P-value", "Z-Test & T-Test", "Type 1 & Type 2 Errors", "Confidence Intervals", "Chi Square & F-Test", "Anova (Types & Assumptions)"] }
                ]
            },
            {
                "title": "Module 4 & 5: Feature Engineering & EDA",
                "units": [
                    { "title": "Feature Engineering", "bullets": ["AI vs ML vs DL vs DS", "Supervised/Unsupervised/Reinforcement", "Train/Test/Validation", "Overfitting & Underfitting", "Handling Missing Values & Imbalanced Data", "SMOTE & Interpolation", "Outliers & Feature Scaling", "PCA & Data Encoding"] },
                    { "title": "Exploratory Data Analysis", "bullets": ["Red Wine Data Analysis", "Student Performance Indicator", "Forest Fires EDA", "Flight Price EDA", "Google Playstore EDA"] }
                ]
            },
            {
                "title": "Module 6 & 7: Machine Learning",
                "units": [
                    { "title": "Supervised - I (Regression)", "bullets": ["Simple, Multiple, Polynomial Linear Regression", "R-squared, MSE, MAE, RMSE", "Ridge, Lasso, Elastic Net Regression", "Algerian Forest Fire Model Training"] },
                    { "title": "Supervised - II (Classification)", "bullets": ["Logistic Regression & Regularization", "Confusion Matrix, Accuracy, Precision, Recall", "Decision Tree (Classifier & Regressor)", "SVM (SVC, SVR, Kernels)", "Naive Bayes Variants"] },
                    { "title": "Supervised - III (Ensemble & Boosting)", "bullets": ["Bagging & Random Forest", "OOB Score", "Boosting (Gradient, Xgboost)", "KNN Classification & Regression"] },
                    { "title": "Unsupervised", "bullets": ["PCA Implementation", "Clustering (K-Means, Hierarchical, DBSCAN)", "Silhouette Score", "Anomaly Detection (Isolation Forest, LOF)", "Time Series (ARIMA, ACF/PACF, stationary)"] }
                ],
                "projects": ["Weather Prediction", "Diabetes Prediction", "Medical Prediction", "Diamond Price Prediction"]
            },
            {
                "title": "Module 8 & 9: Deep Learning & NLP",
                "units": [
                    { "title": "Neural Networks", "bullets": ["Perceptron & Activation Functions", "Forward & Back Propagation", "ANN with Keras & Callbacks", "Batch Normalization & Regularization", "TensorFlow & PyTorch Basics"] },
                    { "title": "Computer Vision (CNN)", "bullets": ["CNN Foundations", "Archs: LeNet, AlexNet, VGG, ResNet", "Object Detection: RCNN, Fast RCNN, Faster RCNN", "YOLO (v2-v5)", "GANs (DCGAN, StyleGAN, WGAN)"] },
                    { "title": "Natural Language Processing", "bullets": ["Text Processing & Regex", "Tokenization, Lemmatization, Embeddings", "Word2Vec, NLTK, Gensim", "RNN, LSTM, Bi-LSTM"] }
                ],
                "projects": ["Credit Card Fault Detection", "Smart Voice Response System", "Voice-to-Text Converter"]
            },
            {
                "title": "Module 10 & 11: Computer Vision & GenAI",
                "units": [
                    { "title": "OpenCV", "bullets": ["Object Detection & Scene Recognition", "Image Segmentation", "Object Tracking", "Image Classification", "Image to Text"] },
                    { "title": "Generative AI", "bullets": ["Traditional vs GenAI", "Data Augmentation", "GANs & Image Synthesis", "Transformers & Attention Mechanism", "LLM Roles", "Sequential Data (RNN/LSTM)", "Hugging Face & Transformers Library"] }
                ],
                "projects": ["Text Transformation (Summarization/Translation)", "Text-to-Speech Conversion", "Telegram Chatbot with LLM"]
            },
            {
                "title": "Module 12 & 13: Agentic AI & Tools",
                "units": [
                    { "title": "Agentic AI", "bullets": ["Autonomy & Adaptability", "Agent Lifecycle & Types", "Single vs Multi-Agent Models", "Decision-Making Mechanisms", "LLMs as Brains", "RAG (Retrieval-Augmented Generation)", "LangChain Framework", "OLLAMA & Langflow", "DataStax Vector DBs"] },
                    { "title": "AI Tools", "bullets": ["Prompt Engineering", "ChatGPT, Gemini, Grok, Claude", "NotebookLM, Perplexity", "Gamma AI (Presentations)", "MidJourney, Leonardo, Freepik, Krea", "OpenAI Sora, Google AI Studio", "Notion AI, Nano Banana, DeepSeek, Meta AI"] }
                ],
                "projects": ["RAG AI Agent", "Plant Disease Detection Agent", "Personal AI Assistant Agent"]
            },
            {
                "title": "Module 14-18: Data Eng & Career",
                "units": [
                    { "title": "SQL Mastery", "bullets": ["Fundamentals & DDL/DML", "Constraints & Joins", "Subqueries & Grouping", "Projects (IPL, E-commerce)"] },
                    { "title": "Power BI & Tableau", "bullets": ["Data Visualization & Charting", "Advanced KPI Dashboards", "Interactive Storytelling"] },
                    { "title": "Excel & Career", "bullets": ["Advanced Excel Functions", "Placement Prep (Resume, ATS, Portfolio, Interviews)"] }
                ]
            }
        ]
    }
};

const navigationStructure = [
    {
        category: "Orientation",
        items: [
            { id: "orientation-philosophy", label: "Philosophy" },
        ]
    },
    {
        category: "Frontend Engineering",
        items: [
            { id: "frontend-philosophy", label: "Philosophy" },
            { id: "frontend-html", label: "HTML" },
            { id: "frontend-css", label: "CSS" },
            { id: "frontend-js", label: "JS Runtime" },
            { id: "frontend-modern", label: "Modern" },
            { id: "frontend-react", label: "React" },
            { id: "frontend-next", label: "Next.js" }
        ]
    },
    {
        category: "Backend Engineering",
        items: [
            { id: "backend-philosophy", label: "Philosophy" },
            { id: "backend-flask", label: "Stage 1: Flask" },
            { id: "backend-advanced", label: "Stage 2: Advanced" },
            { id: "backend-django", label: "Stage 3: Django" },
            { id: "backend-fastapi", label: "Stage 4: FastAPI" }
        ]
    },
    {
        category: "Database Engineering",
        items: [
            { id: "database-philosophy", label: "Philosophy" },
            { id: "database-sql", label: "SQL Mastery" },
            { id: "database-cloud", label: "Cloud DBs" }
        ]
    },
    {
        category: "Deployment",
        items: [
            { id: "deployment-philosophy", label: "Philosophy" },
            { id: "deployment-hosting", label: "Modern Hosting" }
        ]
    },
    {
        category: "Advanced Engineering",
        items: [
            { id: "advanced-engineering", label: "Advanced Skills" }
        ]
    },
    {
        category: "AI / ML Engineering",
        items: [
            { id: "ai-ml-engineering", label: "Roadmap" },
            { id: "ai-ml-full-roadmap", label: "Full Syllabus" }
        ]
    }
];
