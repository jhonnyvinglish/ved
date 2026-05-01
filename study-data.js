// Study Concepts & Learning Paths — organized by role
const studyPaths = {
  'Frontend Developer': {
    icon: '🖥️', color: '#a78bfa',
    path: [
      { level: 'Foundation', topics: [
        { name: 'HTML5 Semantics', icon: '📄', desc: 'Semantic tags, accessibility, SEO-friendly markup', cards: [
          { q: 'What are semantic HTML elements?', a: 'Elements like <header>, <nav>, <main>, <article>, <section>, <footer> that describe their content meaning to browsers and screen readers, improving accessibility and SEO.' },
          { q: 'Why is accessibility important?', a: 'It ensures people with disabilities can use your site. Use ARIA labels, alt text, keyboard navigation, proper heading hierarchy, and sufficient color contrast (WCAG 2.1 AA).' },
        ]},
        { name: 'CSS Fundamentals', icon: '🎨', desc: 'Box model, flexbox, grid, responsive design', cards: [
          { q: 'Explain the CSS Box Model.', a: 'Every element is a box: content → padding → border → margin. box-sizing: border-box includes padding/border in width. Default is content-box.' },
          { q: 'Flexbox vs Grid?', a: 'Flexbox: 1D layout (row OR column). Grid: 2D layout (rows AND columns). Use flexbox for component alignment, grid for page layouts.' },
        ]},
        { name: 'JavaScript Basics', icon: '⚡', desc: 'ES6+, closures, promises, event loop', cards: [
          { q: 'What are closures?', a: 'A function that retains access to its outer scope variables even after the outer function returns. Used for data privacy, factories, and callbacks.' },
          { q: 'Explain the event loop.', a: 'JS is single-threaded. The event loop processes: call stack → microtasks (Promises) → macrotasks (setTimeout). This enables async behavior without threads.' },
        ]},
      ]},
      { level: 'Intermediate', topics: [
        { name: 'React / Vue / Angular', icon: '⚛️', desc: 'Component lifecycle, state management, hooks', cards: [
          { q: 'What is the Virtual DOM?', a: 'A lightweight JS copy of the real DOM. On state changes, React diffs the new virtual tree with the old one and batch-updates only changed real DOM nodes.' },
          { q: 'Explain React Hooks.', a: 'Functions like useState, useEffect, useContext that let functional components manage state and side effects without classes. Custom hooks enable reusable logic.' },
        ]},
        { name: 'TypeScript', icon: '📘', desc: 'Type system, interfaces, generics, utility types', cards: [
          { q: 'Why use TypeScript?', a: 'Static type checking catches bugs at compile time. Better IDE support, self-documenting code, safer refactoring, and improved team collaboration.' },
          { q: 'Interface vs Type?', a: 'Both define shapes. Interfaces can be extended/merged (declaration merging). Types support unions, intersections, and mapped types. Use interfaces for objects, types for complex compositions.' },
        ]},
        { name: 'Testing', icon: '🧪', desc: 'Unit, integration, E2E testing with Jest, Cypress', cards: [
          { q: 'Testing pyramid?', a: 'Many unit tests (fast, isolated), fewer integration tests (component interaction), fewest E2E tests (full user flows). Balance cost vs confidence.' },
          { q: 'What is TDD?', a: 'Test-Driven Development: Write failing test → Write minimal code to pass → Refactor. Ensures high coverage and guides design decisions.' },
        ]},
      ]},
      { level: 'Advanced', topics: [
        { name: 'Performance Optimization', icon: '🚀', desc: 'Core Web Vitals, lazy loading, code splitting', cards: [
          { q: 'What are Core Web Vitals?', a: 'LCP (Largest Contentful Paint < 2.5s), FID (First Input Delay < 100ms), CLS (Cumulative Layout Shift < 0.1). Google ranking factors.' },
          { q: 'Code splitting strategies?', a: 'Route-based splitting (React.lazy), component-level splitting, dynamic imports, vendor chunk separation. Reduces initial bundle size.' },
        ]},
        { name: 'System Design for FE', icon: '🏗️', desc: 'Micro-frontends, design systems, state architecture', cards: [
          { q: 'What are micro-frontends?', a: 'Breaking a monolithic frontend into independently deployable apps. Each team owns a vertical slice. Use Module Federation, iframes, or Web Components.' },
          { q: 'Design system architecture?', a: 'Token layer (colors, spacing) → Component library (Storybook) → Documentation → Versioning (semver) → Governance (contribution guidelines).' },
        ]},
      ]},
    ]
  },
  'Backend Developer': {
    icon: '⚙️', color: '#22d3ee',
    path: [
      { level: 'Foundation', topics: [
        { name: 'HTTP & APIs', icon: '🌐', desc: 'HTTP methods, status codes, REST principles', cards: [
          { q: 'RESTful API principles?', a: 'Resource-based URLs (nouns), HTTP methods (GET/POST/PUT/DELETE), stateless, proper status codes (200, 201, 400, 404, 500), pagination, versioning.' },
          { q: 'HTTP status codes?', a: '2xx: success (200 OK, 201 Created). 3xx: redirect. 4xx: client error (400 Bad Request, 401 Unauthorized, 404 Not Found). 5xx: server error.' },
        ]},
        { name: 'Databases', icon: '🗄️', desc: 'SQL vs NoSQL, queries, indexing, normalization', cards: [
          { q: 'SQL vs NoSQL?', a: 'SQL: structured, relational, ACID (PostgreSQL). NoSQL: flexible schema, horizontal scaling, eventual consistency (MongoDB, Redis). Choose based on data shape and scale needs.' },
          { q: 'What is database indexing?', a: 'B-tree/hash structures that speed up lookups at the cost of write speed and storage. Index frequently queried columns, foreign keys, WHERE/ORDER BY fields.' },
        ]},
        { name: 'Authentication', icon: '🔐', desc: 'JWT, OAuth 2.0, sessions, security best practices', cards: [
          { q: 'JWT vs Sessions?', a: 'JWT: stateless, scalable, stored client-side, contains claims. Sessions: stateful, server-side storage, simpler revocation. JWT suits microservices; sessions suit monoliths.' },
          { q: 'OAuth 2.0 flow?', a: 'Authorization Code flow: User → Auth server → Code → Exchange for token → Access resource. Used for third-party login (Google, GitHub). PKCE for SPAs.' },
        ]},
      ]},
      { level: 'Intermediate', topics: [
        { name: 'Node.js / Python / Java', icon: '🔧', desc: 'Runtime internals, async patterns, frameworks', cards: [
          { q: 'Node.js event loop?', a: 'Single-threaded with non-blocking I/O via libuv. Phases: timers → I/O callbacks → idle → poll → check → close. Enables high concurrency for I/O-bound tasks.' },
          { q: 'Async patterns?', a: 'Callbacks (callback hell) → Promises (chaining) → Async/Await (readable). Use Promise.all for parallel, Promise.allSettled for fault-tolerant parallel execution.' },
        ]},
        { name: 'Caching & Queues', icon: '📦', desc: 'Redis, RabbitMQ, caching strategies', cards: [
          { q: 'Caching strategies?', a: 'Cache-aside: app checks cache first. Write-through: write to cache + DB. Write-behind: write cache, async DB. TTL-based expiration. Invalidation is the hard part.' },
          { q: 'When to use message queues?', a: 'Async processing (emails, notifications), load leveling, decoupling services, event-driven architectures. Tools: RabbitMQ, Kafka, AWS SQS.' },
        ]},
      ]},
      { level: 'Advanced', topics: [
        { name: 'Microservices', icon: '🏛️', desc: 'Service mesh, saga pattern, event sourcing', cards: [
          { q: 'Saga pattern?', a: 'Manages distributed transactions: choreography (events) or orchestration (central coordinator). Each service does local transaction + compensation on failure.' },
          { q: 'Service mesh?', a: 'Infrastructure layer (Istio, Linkerd) handling service-to-service communication: load balancing, encryption, observability, circuit breaking. Sidecars proxy traffic.' },
        ]},
        { name: 'Scalability', icon: '📈', desc: 'Horizontal scaling, sharding, rate limiting', cards: [
          { q: 'Horizontal vs vertical scaling?', a: 'Vertical: bigger machine (limited). Horizontal: more machines (unlimited, complex). Use load balancers, stateless services, shared-nothing architecture.' },
          { q: 'Rate limiting algorithms?', a: 'Token bucket: refill tokens over time. Sliding window: count requests in time frame. Leaky bucket: constant drain rate. Use Redis for distributed state.' },
        ]},
      ]},
    ]
  },
  'Data Scientist': {
    icon: '📈', color: '#4ade80',
    path: [
      { level: 'Foundation', topics: [
        { name: 'Statistics & Probability', icon: '📊', desc: 'Distributions, hypothesis testing, Bayes theorem', cards: [
          { q: 'Central Limit Theorem?', a: 'Sample means approach a normal distribution as sample size increases (n≥30), regardless of population distribution. Enables confidence intervals and hypothesis tests.' },
          { q: 'P-value explained?', a: 'Probability of observing data as extreme as results, assuming null hypothesis is true. P < 0.05 typically means statistically significant. Not the probability H0 is true.' },
        ]},
        { name: 'Python for Data Science', icon: '🐍', desc: 'NumPy, Pandas, Matplotlib, data wrangling', cards: [
          { q: 'Pandas vs NumPy?', a: 'NumPy: fast numerical arrays, vectorized operations. Pandas: labeled DataFrames, data manipulation (merge, groupby, pivot). Pandas is built on NumPy.' },
          { q: 'Handling missing data?', a: 'Options: drop rows/columns, impute (mean, median, mode, KNN), flag missingness, use algorithms that handle NaN (XGBoost). Choice depends on % missing and mechanism (MCAR, MAR, MNAR).' },
        ]},
      ]},
      { level: 'Intermediate', topics: [
        { name: 'Machine Learning', icon: '🤖', desc: 'Supervised, unsupervised, model evaluation', cards: [
          { q: 'Bias-variance tradeoff?', a: 'High bias = underfitting (too simple). High variance = overfitting (too complex). Goal: minimize total error. Tools: cross-validation, regularization, ensemble methods.' },
          { q: 'Evaluation metrics?', a: 'Classification: accuracy, precision, recall, F1, AUC-ROC. Regression: MSE, RMSE, MAE, R². Use domain-appropriate metrics; accuracy misleads on imbalanced data.' },
        ]},
        { name: 'Feature Engineering', icon: '🔬', desc: 'Encoding, scaling, selection, dimensionality reduction', cards: [
          { q: 'Feature scaling methods?', a: 'StandardScaler: zero mean, unit variance (for linear models). MinMaxScaler: [0,1] range. RobustScaler: uses median (handles outliers). Tree models often don\'t need scaling.' },
          { q: 'Dimensionality reduction?', a: 'PCA: linear, preserves variance. t-SNE: nonlinear, for visualization. UMAP: faster than t-SNE, preserves global structure. Feature selection: filter, wrapper, embedded methods.' },
        ]},
      ]},
      { level: 'Advanced', topics: [
        { name: 'Deep Learning', icon: '🧠', desc: 'Neural networks, CNNs, RNNs, transformers', cards: [
          { q: 'Transformer architecture?', a: 'Self-attention mechanism processes all tokens in parallel (unlike RNNs). Multi-head attention, positional encoding, encoder-decoder structure. Foundation for BERT, GPT, ViT.' },
          { q: 'CNN vs RNN?', a: 'CNN: spatial patterns (images) via convolutional filters. RNN/LSTM: sequential data (text, time series) with memory. Transformers now dominate both domains.' },
        ]},
        { name: 'MLOps', icon: '🔄', desc: 'Model deployment, monitoring, A/B testing, pipelines', cards: [
          { q: 'ML pipeline stages?', a: 'Data ingestion → validation → feature engineering → training → evaluation → deployment → monitoring. Version everything: data, code, models. Tools: MLflow, Kubeflow, DVC.' },
          { q: 'Model monitoring?', a: 'Track: data drift (feature distributions), concept drift (target changes), model performance decay. Set alerts on metrics. Automate retraining with triggers.' },
        ]},
      ]},
    ]
  },
  'Data Analyst': {
    icon: '📉', color: '#f472b6',
    path: [
      { level: 'Foundation', topics: [
        { name: 'SQL Mastery', icon: '🗃️', desc: 'Joins, aggregations, window functions, CTEs', cards: [
          { q: 'Types of SQL joins?', a: 'INNER: matching rows. LEFT: all left + matching right. RIGHT: all right + matching left. FULL OUTER: all rows. CROSS: cartesian product. Use aliases for readability.' },
          { q: 'Window functions?', a: 'Perform calculations across related rows: ROW_NUMBER(), RANK(), LEAD(), LAG(), SUM() OVER(PARTITION BY...). Unlike GROUP BY, they don\'t collapse rows.' },
        ]},
        { name: 'Excel & Google Sheets', icon: '📊', desc: 'Pivot tables, VLOOKUP, data validation, macros', cards: [
          { q: 'VLOOKUP vs INDEX-MATCH?', a: 'VLOOKUP: simpler but only searches right. INDEX-MATCH: flexible, searches any direction, handles column insertions. XLOOKUP (newer) replaces both.' },
          { q: 'Pivot tables?', a: 'Summarize large datasets by dragging fields into rows, columns, values, and filters. Aggregate with SUM, COUNT, AVERAGE. Essential for quick data exploration.' },
        ]},
      ]},
      { level: 'Intermediate', topics: [
        { name: 'Data Visualization', icon: '📈', desc: 'Tableau, Power BI, chart selection, storytelling', cards: [
          { q: 'Choosing the right chart?', a: 'Comparison: bar chart. Trend: line chart. Composition: pie/stacked bar. Distribution: histogram. Relationship: scatter plot. Always label axes and title clearly.' },
          { q: 'Data storytelling?', a: 'Structure: context → insight → action. Lead with the "so what?" Use annotations, color to highlight key points. Tailor complexity to audience.' },
        ]},
      ]},
      { level: 'Advanced', topics: [
        { name: 'Statistical Analysis', icon: '📐', desc: 'A/B testing, regression, cohort analysis', cards: [
          { q: 'A/B testing process?', a: 'Hypothesis → Sample size calculation → Random assignment → Run experiment → Check significance (p < 0.05) → Consider practical significance. Watch for novelty and selection bias.' },
          { q: 'Cohort analysis?', a: 'Group users by shared characteristic (signup date, channel) and track metrics over time. Reveals retention trends, lifetime value, and feature adoption patterns.' },
        ]},
      ]},
    ]
  },
  'Marketing Manager': {
    icon: '📣', color: '#fbbf24',
    path: [
      { level: 'Foundation', topics: [
        { name: 'Digital Marketing Basics', icon: '🌐', desc: 'SEO, SEM, social media, content strategy', cards: [
          { q: 'SEO vs SEM?', a: 'SEO: organic search optimization (content, backlinks, technical). SEM: paid search ads (Google Ads, bidding on keywords). SEO is long-term; SEM is immediate but costs per click.' },
          { q: 'Content marketing funnel?', a: 'Awareness: blog posts, social media. Consideration: case studies, webinars. Decision: testimonials, free trials. Retention: newsletters, community. Measure conversion at each stage.' },
        ]},
        { name: 'Analytics & Metrics', icon: '📊', desc: 'GA4, KPIs, attribution models, funnel analysis', cards: [
          { q: 'Key marketing metrics?', a: 'CAC (Customer Acquisition Cost), LTV (Lifetime Value), ROAS (Return on Ad Spend), CTR, conversion rate, churn rate. LTV:CAC ratio > 3:1 is healthy.' },
          { q: 'Attribution models?', a: 'Last-click: credit to final touchpoint. First-click: credit to first. Linear: equal credit. Time decay: more to recent. Data-driven: ML-based. No single model is "correct."' },
        ]},
      ]},
      { level: 'Intermediate', topics: [
        { name: 'Growth Strategy', icon: '🚀', desc: 'Product-led growth, viral loops, retention', cards: [
          { q: 'Product-led growth?', a: 'Product is the main driver of acquisition and expansion. Free tier → in-product onboarding → usage triggers upgrade. Examples: Slack, Dropbox, Notion. Measure PQLs (Product Qualified Leads).' },
          { q: 'Retention strategies?', a: 'Onboarding optimization, personalized emails, feature discovery nudges, community building, loyalty programs, win-back campaigns. Retention > acquisition in ROI.' },
        ]},
      ]},
      { level: 'Advanced', topics: [
        { name: 'Brand & Strategy', icon: '🎯', desc: 'Positioning, competitive analysis, go-to-market', cards: [
          { q: 'Go-to-market strategy?', a: 'Define ICP (Ideal Customer Profile), value proposition, pricing, channels, messaging. Launch plan: beta → limited release → full launch. Measure awareness, trials, and conversion.' },
          { q: 'Competitive positioning?', a: 'Map competitors on key dimensions. Find whitespace. Articulate unique value prop. Use frameworks: Porter\'s 5 forces, SWOT, perceptual maps. Revisit quarterly.' },
        ]},
      ]},
    ]
  },
  'DevOps Engineer': {
    icon: '🔧', color: '#fb923c',
    path: [
      { level: 'Foundation', topics: [
        { name: 'Linux & Networking', icon: '🐧', desc: 'CLI, permissions, TCP/IP, DNS, firewalls', cards: [
          { q: 'Essential Linux commands?', a: 'File: ls, cd, cp, mv, rm, chmod, chown. Process: ps, top, kill. Network: curl, netstat, ss, dig. Text: grep, awk, sed, tail. Package: apt/yum.' },
          { q: 'DNS resolution process?', a: 'Browser cache → OS cache → Recursive resolver → Root nameserver → TLD nameserver (.com) → Authoritative nameserver → IP address returned. TTL controls caching.' },
        ]},
        { name: 'Docker & Containers', icon: '🐳', desc: 'Images, containers, Dockerfile, Docker Compose', cards: [
          { q: 'Dockerfile best practices?', a: 'Use multi-stage builds, minimize layers, order from least to most changed, use .dockerignore, don\'t run as root, pin base image versions, cache dependencies layer.' },
          { q: 'Container vs VM?', a: 'Containers share host kernel (lightweight, fast startup, less isolation). VMs have own OS via hypervisor (heavy, strong isolation). Containers for apps; VMs for different OS needs.' },
        ]},
      ]},
      { level: 'Intermediate', topics: [
        { name: 'CI/CD Pipelines', icon: '🔄', desc: 'GitHub Actions, Jenkins, deployment strategies', cards: [
          { q: 'CI/CD best practices?', a: 'Fast feedback (<10 min). Trunk-based development. Automated testing gates. Environment parity. Feature flags for decoupling deploy from release. Rollback strategy.' },
          { q: 'Deployment strategies?', a: 'Rolling: gradual replacement. Blue-green: full parallel environment swap. Canary: small % of traffic first. A/B: feature-based routing. Choose based on risk tolerance.' },
        ]},
        { name: 'Kubernetes', icon: '☸️', desc: 'Pods, services, deployments, Helm, scaling', cards: [
          { q: 'Key K8s concepts?', a: 'Pod: smallest unit (1+ containers). Service: stable networking. Deployment: declarative updates. ConfigMap/Secret: configuration. Ingress: HTTP routing. HPA: auto-scaling.' },
          { q: 'Helm charts?', a: 'Package manager for K8s. Charts are templated YAML bundles. values.yaml for configuration. Enables versioning, rollback, and sharing of complex deployments.' },
        ]},
      ]},
      { level: 'Advanced', topics: [
        { name: 'Infrastructure as Code', icon: '📜', desc: 'Terraform, CloudFormation, Ansible, Pulumi', cards: [
          { q: 'Terraform workflow?', a: 'Write .tf files → terraform init → plan (preview) → apply (create) → state stored remotely (S3). Modules for reuse. Workspaces for environments. State locking for teams.' },
          { q: 'IaC best practices?', a: 'Version control everything. Use modules. Separate state per environment. Code review infra changes. Drift detection. Immutable infrastructure (replace, don\'t patch).' },
        ]},
      ]},
    ]
  },
};
