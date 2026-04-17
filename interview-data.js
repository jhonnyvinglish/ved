// Interview Question Bank with ideal answers and evaluation criteria
const interviewDB = {
  'Frontend Developer': {
    icon: '🖥️',
    technical: {
      junior: [
        { q: "What's the difference between let, const, and var?", ideal: "var is function-scoped and hoisted; let is block-scoped and not hoisted; const is block-scoped and cannot be reassigned. Use const by default, let when reassignment is needed, avoid var.", criteria: ['Explains scoping differences','Mentions hoisting','Recommends best practices'] },
        { q: "Explain the CSS Box Model.", ideal: "Every element is a box with content, padding, border, and margin layers. box-sizing: border-box includes padding and border in the element's total width/height, making layouts more predictable.", criteria: ['Names all 4 layers','Explains box-sizing','Practical usage'] },
        { q: "What is the DOM and how do you manipulate it?", ideal: "The DOM is a tree representation of HTML that browsers create. You can manipulate it with methods like getElementById, querySelector, createElement, appendChild, and modern frameworks abstract this via virtual DOM.", criteria: ['Defines DOM correctly','Lists manipulation methods','Mentions performance'] },
      ],
      mid: [
        { q: "Explain closures in JavaScript with an example.", ideal: "A closure is a function that retains access to its outer scope even after the outer function returns. Example: a counter factory function where the inner function increments a private variable. Used for data privacy, callbacks, and currying.", criteria: ['Clear definition','Provides concrete example','Mentions practical uses'] },
        { q: "How does React's virtual DOM improve performance?", ideal: "React maintains a lightweight virtual DOM copy. On state changes, it creates a new virtual tree, diffs it with the old one (reconciliation), and batches only the minimal real DOM updates needed. This avoids expensive full DOM reflows.", criteria: ['Explains diffing algorithm','Mentions reconciliation','Discusses batching'] },
        { q: "Describe your approach to optimizing web performance.", ideal: "Key strategies: code splitting and lazy loading, image optimization (WebP, srcset), caching with service workers, minimizing render-blocking resources, tree shaking, using CDN, measuring with Lighthouse/Web Vitals.", criteria: ['Multiple optimization techniques','Mentions measurement tools','Discusses loading strategies'] },
      ],
      senior: [
        { q: "How would you architect a micro-frontend system?", ideal: "Use module federation or iframe-based isolation. Each team owns a vertical slice. Share a design system via NPM packages. Handle routing with a shell app. Consider shared state via custom events or a lightweight pub/sub. Address versioning and deployment independence.", criteria: ['Architecture approach','Team ownership model','Communication patterns','Deployment strategy'] },
        { q: "Explain your strategy for large-scale state management.", ideal: "Choose based on complexity: local state for component-level, Context for theme/auth, Redux/Zustand for complex global state. Normalize data, use selectors for derived state, implement optimistic updates. Consider server state tools like React Query to reduce client state.", criteria: ['Tiered approach','Normalization strategy','Server vs client state','Performance considerations'] },
      ]
    },
    behavioral: {
      junior: [
        { q: "Tell me about a project you're proud of.", ideal: "Use STAR: describe the Situation/context, your Task/role, the Actions you took (technologies, decisions), and measurable Results (metrics, feedback). Show passion and learning.", criteria: ['Uses STAR framework','Specific details','Shows growth mindset'] },
      ],
      mid: [
        { q: "Describe a time you disagreed with a technical decision.", ideal: "Explain the context, your concern with data/reasoning, how you communicated respectfully, the resolution process, and what you learned. Show you can disagree constructively while respecting team decisions.", criteria: ['Professional communication','Data-driven argument','Respectful resolution'] },
      ],
      senior: [
        { q: "How do you mentor junior developers effectively?", ideal: "Pair programming sessions, code review with teaching comments, creating safe spaces for questions, setting progressive challenges, sharing context behind architectural decisions, and encouraging ownership of features.", criteria: ['Concrete mentoring methods','Growth-oriented approach','Empathy and patience'] },
      ]
    },
    'system-design': {
      junior: [{ q: "How would you design a responsive navigation component?", ideal: "Mobile-first approach with hamburger menu. Use CSS media queries, flexbox/grid. Handle accessibility with ARIA labels, keyboard navigation. Consider sticky positioning and scroll behavior.", criteria: ['Mobile-first thinking','Accessibility','CSS approach'] }],
      mid: [{ q: "Design a real-time collaborative text editor frontend.", ideal: "Use WebSockets for real-time sync. Implement operational transformation or CRDTs for conflict resolution. Show cursor positions of other users. Handle offline mode with local storage and sync queue.", criteria: ['Real-time communication','Conflict resolution','Offline handling'] }],
      senior: [{ q: "Design a design system for a large organization.", ideal: "Token-based system (colors, spacing, typography). Component library with docs (Storybook). Versioning strategy with semantic versioning. Contribution guidelines, automated visual regression testing, and adoption metrics.", criteria: ['Token architecture','Governance model','Testing strategy','Adoption plan'] }],
    }
  },
  'Backend Developer': {
    icon: '⚙️',
    technical: {
      junior: [
        { q: "What is the difference between SQL and NoSQL databases?", ideal: "SQL databases are relational with fixed schemas and ACID compliance (PostgreSQL, MySQL). NoSQL offers flexible schemas and horizontal scaling (MongoDB, Redis, Cassandra). Choose SQL for complex queries and transactions, NoSQL for scalability and unstructured data.", criteria: ['Defines both types','Mentions ACID vs eventual consistency','When to use each'] },
        { q: "Explain RESTful API design principles.", ideal: "REST uses HTTP methods (GET, POST, PUT, DELETE) on resource-based URLs. Follow conventions: plural nouns for endpoints, proper status codes, pagination, versioning, and statelessness. Use JSON for request/response bodies.", criteria: ['HTTP methods','Resource naming','Status codes'] },
      ],
      mid: [
        { q: "How do you handle authentication and authorization?", ideal: "Authentication: verify identity via JWT tokens or OAuth 2.0/OpenID Connect. Authorization: role-based (RBAC) or attribute-based (ABAC) access control. Store passwords with bcrypt. Use refresh tokens, HTTPS, and rate limiting.", criteria: ['Auth vs authz distinction','Token strategy','Security best practices'] },
        { q: "Explain database indexing and when to use it.", ideal: "Indexes are data structures (B-tree, hash) that speed up lookups at the cost of write performance and storage. Use on frequently queried columns, foreign keys, and WHERE/ORDER BY fields. Avoid over-indexing. Use EXPLAIN to analyze query plans.", criteria: ['How indexes work','Trade-offs','When to use/avoid'] },
      ],
      senior: [
        { q: "Design a rate limiting system for a distributed API.", ideal: "Use token bucket or sliding window algorithm. Implement with Redis for distributed state. Consider per-user and per-endpoint limits. Return 429 status with Retry-After header. Handle edge cases: burst traffic, graceful degradation, and bypass for internal services.", criteria: ['Algorithm choice','Distributed state','Edge cases','HTTP standards'] },
      ]
    },
    behavioral: {
      junior: [{ q: "How do you handle a production bug under pressure?", ideal: "Stay calm, assess severity, communicate with stakeholders, check logs/monitoring, reproduce the issue, implement a fix or rollback, write a post-mortem with preventive measures.", criteria: ['Calm approach','Communication','Root cause analysis'] }],
      mid: [{ q: "Tell me about a time you improved a system's reliability.", ideal: "Use STAR method. Describe the reliability issue (downtime, data loss), your analysis, the solution (monitoring, redundancy, testing), and measurable improvement in uptime/error rates.", criteria: ['Measurable impact','Systematic approach','Prevention focus'] }],
      senior: [{ q: "How do you drive technical decisions across teams?", ideal: "Write RFCs/design docs for visibility. Build consensus through data and prototypes. Consider trade-offs openly. Get buy-in from stakeholders. Document decisions with ADRs (Architecture Decision Records).", criteria: ['Documentation','Consensus building','Strategic thinking'] }],
    },
    'system-design': {
      junior: [{ q: "Design a URL shortener service.", ideal: "Generate unique short codes (base62 encoding of auto-increment ID or hash). Store mapping in a database. Handle redirects with 301/302. Consider analytics tracking, expiration, and custom aliases.", criteria: ['ID generation strategy','Storage design','Redirect handling'] }],
      mid: [{ q: "Design a notification system.", ideal: "Message queue (Kafka/RabbitMQ) for async processing. Support multiple channels (email, push, SMS). User preference management. Template system. Rate limiting per user. Retry with exponential backoff. Analytics dashboard.", criteria: ['Async architecture','Multi-channel','Reliability'] }],
      senior: [{ q: "Design a distributed task scheduling system.", ideal: "Use a priority queue with consistent hashing for distribution. Leader election for coordination. Persistent storage for task state. Handle failures with dead letter queues. Support cron and one-time tasks. Monitoring and alerting.", criteria: ['Distribution strategy','Fault tolerance','Consistency model','Observability'] }],
    }
  },
  'Data Scientist': {
    icon: '📈',
    technical: {
      junior: [
        { q: "Explain the bias-variance tradeoff.", ideal: "Bias is error from oversimplifying (underfitting). Variance is error from over-sensitivity to training data (overfitting). The goal is to minimize total error by finding the sweet spot. Techniques: cross-validation, regularization, ensemble methods.", criteria: ['Defines bias and variance','Explains underfitting/overfitting','Mentions solutions'] },
        { q: "What is the difference between supervised and unsupervised learning?", ideal: "Supervised learning uses labeled data to predict outcomes (classification, regression). Unsupervised finds patterns in unlabeled data (clustering, dimensionality reduction). Semi-supervised and self-supervised are hybrid approaches.", criteria: ['Clear distinction','Examples of each','Mentions hybrid approaches'] },
      ],
      mid: [
        { q: "How do you handle imbalanced datasets?", ideal: "Techniques: SMOTE/oversampling minority class, undersampling majority, class weights in loss function, ensemble methods (balanced random forest), threshold tuning. Use F1-score/AUC-ROC instead of accuracy for evaluation.", criteria: ['Multiple techniques','Evaluation metrics','Practical experience'] },
      ],
      senior: [
        { q: "How would you design an ML pipeline for production?", ideal: "Data ingestion → validation → feature engineering → training → evaluation → deployment → monitoring. Use MLflow/Kubeflow for orchestration. Version data and models. A/B test in production. Monitor for data drift and model degradation. Automate retraining.", criteria: ['End-to-end pipeline','MLOps tools','Monitoring strategy','Automation'] },
      ]
    },
    behavioral: {
      junior: [{ q: "How do you explain a complex model to a non-technical stakeholder?", ideal: "Use analogies and visualizations. Focus on business impact, not math. Show feature importance. Use concrete examples. Quantify uncertainty. Tailor the depth to the audience.", criteria: ['Communication skills','Business focus','Visual aids'] }],
      mid: [{ q: "Describe a project where your initial approach failed.", ideal: "Use STAR. Be honest about the failure. Explain what you learned, how you pivoted (different algorithm, more data, reframed problem), and the final outcome. Show resilience and growth.", criteria: ['Honesty','Learning mindset','Adaptation'] }],
      senior: [{ q: "How do you build a data-driven culture in an organization?", ideal: "Democratize data access with self-serve tools. Train teams on data literacy. Embed data scientists in product teams. Establish metrics frameworks. Share wins and case studies. Build trust through transparency.", criteria: ['Strategic vision','Enablement approach','Change management'] }],
    },
    'system-design': {
      junior: [{ q: "Design a recommendation system for a music app.", ideal: "Collaborative filtering (user-user or item-item similarity). Content-based filtering using audio features. Hybrid approach. Cold start: use popularity or onboarding quiz. Serve recommendations via precomputed lists updated periodically.", criteria: ['Algorithm choice','Cold start handling','Architecture'] }],
      mid: [{ q: "Design a real-time fraud detection system.", ideal: "Stream processing (Kafka + Flink). Feature store for real-time and batch features. Ensemble of rule-based and ML models. Low-latency inference (<100ms). Human review queue for borderline cases. Feedback loop for model improvement.", criteria: ['Real-time architecture','Model serving','Feedback loop'] }],
      senior: [{ q: "Design an experimentation platform for A/B testing at scale.", ideal: "Statistical engine (frequentist + Bayesian). Traffic allocation with consistent hashing. Guardrail metrics. Sequential testing for early stopping. Feature flags integration. Interaction detection between experiments. Self-serve dashboard for product teams.", criteria: ['Statistical rigor','Scale considerations','Self-serve design','Interaction handling'] }],
    }
  },
  'DevOps Engineer': {
    icon: '🔧',
    technical: {
      junior: [
        { q: "What is CI/CD and why is it important?", ideal: "CI (Continuous Integration) automatically builds and tests code on every commit. CD (Continuous Delivery/Deployment) automates releasing to production. Benefits: faster feedback, fewer bugs, consistent deployments. Tools: Jenkins, GitHub Actions, GitLab CI.", criteria: ['Defines CI vs CD','Lists benefits','Mentions tools'] },
      ],
      mid: [
        { q: "Explain containerization vs virtualization.", ideal: "VMs virtualize hardware with a hypervisor, each with its own OS (heavy, slower). Containers share the host kernel, isolating only the app and dependencies (lightweight, fast). Docker for containers, Kubernetes for orchestration.", criteria: ['Key differences','Resource implications','Orchestration mention'] },
      ],
      senior: [
        { q: "How do you implement zero-downtime deployments?", ideal: "Strategies: blue-green deployment, canary releases, rolling updates. Use load balancer to shift traffic. Health checks before promoting. Database migrations must be backward-compatible. Feature flags for decoupling deploy from release.", criteria: ['Multiple strategies','Database considerations','Feature flags'] },
      ]
    },
    behavioral: {
      junior: [{ q: "How do you prioritize multiple urgent incidents?", ideal: "Assess severity and business impact. Use incident priority matrix. Communicate status to stakeholders. Fix the highest-impact issue first or delegate if possible. Document everything for post-mortem.", criteria: ['Prioritization framework','Communication','Documentation'] }],
      mid: [{ q: "Describe a time you automated a painful manual process.", ideal: "Use STAR. Identify the manual bottleneck, quantify time wasted, design the automation solution, implement with proper testing, measure the improvement (hours saved, error reduction).", criteria: ['Problem identification','Measurable impact','Implementation quality'] }],
      senior: [{ q: "How do you build a reliability culture across engineering?", ideal: "Implement SLOs/SLIs, blameless post-mortems, error budgets, chaos engineering. Train teams on incident response. Create runbooks. Make reliability a shared responsibility, not just ops.", criteria: ['SRE principles','Cultural change','Shared responsibility'] }],
    },
    'system-design': {
      junior: [{ q: "Design a CI/CD pipeline for a web application.", ideal: "Trigger on git push. Steps: lint → unit test → build → integration test → deploy to staging → manual approval → deploy to production. Use Docker for consistent environments. Store artifacts. Rollback strategy.", criteria: ['Pipeline stages','Environment consistency','Rollback plan'] }],
      mid: [{ q: "Design a centralized logging system.", ideal: "ELK Stack (Elasticsearch, Logstash, Kibana) or alternatives (Grafana Loki). Structured JSON logging. Log levels. Centralized collection with agents. Retention policies. Alerting on error patterns. Correlation IDs for distributed tracing.", criteria: ['Tool selection','Structured logging','Alerting','Correlation'] }],
      senior: [{ q: "Design a multi-region disaster recovery system.", ideal: "Active-active or active-passive across regions. Database replication (sync for critical, async for others). DNS failover with health checks. RPO/RTO targets. Regular DR drills. Data consistency strategy. Cost optimization.", criteria: ['Architecture pattern','RPO/RTO','Testing strategy','Data consistency'] }],
    }
  },
  'Full Stack': {
    icon: '🚀',
    technical: {
      junior: [
        { q: "Walk me through how a URL becomes a rendered page.", ideal: "DNS lookup → TCP connection → TLS handshake → HTTP request → server processes → HTML response → browser parses HTML → builds DOM → fetches CSS/JS → builds CSSOM → render tree → layout → paint → composite.", criteria: ['Network steps','Browser rendering pipeline','Correct order'] },
      ],
      mid: [
        { q: "How do you decide between SSR and CSR?", ideal: "SSR for SEO-critical pages, faster first paint, and content-heavy sites. CSR for interactive apps, dashboards, and authenticated content. Consider SSG for static content. Hybrid approaches (Next.js) offer the best of both.", criteria: ['Trade-offs of each','Use case examples','Hybrid solutions'] },
      ],
      senior: [
        { q: "How do you ensure data consistency in a microservices architecture?", ideal: "Use saga pattern (choreography or orchestration) for distributed transactions. Event sourcing for audit trails. Eventual consistency with compensation. Idempotent operations. Outbox pattern for reliable event publishing.", criteria: ['Saga pattern','Event sourcing','Idempotency','Practical patterns'] },
      ]
    },
    behavioral: {
      junior: [{ q: "How do you learn new technologies quickly?", ideal: "Build a small project, read official docs, follow tutorials, contribute to open source, teach others. Balance breadth (awareness) with depth (expertise). Stay curious and maintain a learning journal.", criteria: ['Practical approach','Self-motivation','Continuous learning'] }],
      mid: [{ q: "Tell me about a time you had to balance speed vs quality.", ideal: "Use STAR. Discuss the trade-off analysis, how you communicated risks, the decision made (with technical debt tracking), and follow-up plan to address shortcuts.", criteria: ['Trade-off analysis','Communication','Technical debt awareness'] }],
      senior: [{ q: "How do you align technical roadmap with business goals?", ideal: "Understand business metrics and OKRs. Translate technical investments into business language. Propose incremental delivery. Use data to prioritize. Regular sync with product and leadership. Balance innovation with reliability.", criteria: ['Business acumen','Communication','Strategic thinking'] }],
    },
    'system-design': {
      junior: [{ q: "Design a simple blog platform.", ideal: "Frontend: React/Next.js with SSR for SEO. Backend: REST API with Node.js. Database: PostgreSQL for posts/users. Auth: JWT. Features: CRUD posts, comments, tags. Image upload to cloud storage.", criteria: ['Full stack thinking','Technology choices','Feature scope'] }],
      mid: [{ q: "Design a real-time chat application.", ideal: "WebSocket server for real-time messaging. Message queue for reliability. Database for persistence (messages, users, rooms). Read receipts, typing indicators. File sharing via cloud storage. Push notifications for mobile.", criteria: ['Real-time architecture','Persistence','Feature completeness'] }],
      senior: [{ q: "Design a multi-tenant SaaS platform.", ideal: "Tenant isolation (shared DB with tenant_id vs separate DBs). Authentication with org-level SSO. Role-based access per tenant. Custom domains. Usage metering and billing. Data export/portability. Scalable infrastructure per tenant tier.", criteria: ['Isolation strategy','Auth architecture','Billing/metering','Scalability'] }],
    }
  },
  'Product Manager': {
    icon: '📋',
    technical: {
      junior: [
        { q: "How do you prioritize features on a product roadmap?", ideal: "Use frameworks like RICE (Reach, Impact, Confidence, Effort) or MoSCoW. Consider business goals, user feedback, data insights, and technical dependencies. Communicate trade-offs transparently. Revisit priorities quarterly.", criteria: ['Uses prioritization framework','Data-driven approach','Stakeholder communication'] },
      ],
      mid: [
        { q: "How do you measure the success of a product feature?", ideal: "Define success metrics before launch (leading and lagging indicators). Track adoption (DAU, activation), engagement (time spent, actions), retention, and revenue impact. Use cohort analysis and A/B tests. Set guardrail metrics to catch regressions.", criteria: ['Pre-defined metrics','Multiple metric types','A/B testing','Guardrails'] },
      ],
      senior: [
        { q: "How do you build a product strategy from scratch?", ideal: "Start with market research and competitive analysis. Define target users via personas. Articulate vision and unique value proposition. Set OKRs. Create phased roadmap (now-next-later). Validate with MVPs. Build feedback loops. Align org around the strategy.", criteria: ['Market analysis','Vision articulation','Phased execution','Validation approach'] },
      ]
    },
    behavioral: {
      junior: [{ q: "How do you gather and synthesize user feedback?", ideal: "Multiple channels: user interviews, surveys, analytics, support tickets, social media. Synthesize by clustering themes, quantifying frequency, and prioritizing by impact. Share insights via regular reports to the team.", criteria: ['Multiple channels','Synthesis method','Sharing insights'] }],
      mid: [{ q: "Describe handling disagreements between engineering and design.", ideal: "Facilitate conversation focused on user outcomes, not opinions. Use data and user research. Find compromises that satisfy core constraints. Escalate with clear trade-off documentation if needed. Build long-term trust through collaboration.", criteria: ['Facilitation skills','User-centered resolution','Relationship building'] }],
      senior: [{ q: "How do you manage stakeholder expectations across the org?", ideal: "Regular roadmap reviews. Transparent about trade-offs and timelines. Use data to support decisions. Build trust through consistent delivery. Create alignment docs. Manage up and across. Say no with rationale.", criteria: ['Transparency','Trust building','Strategic communication','Saying no'] }],
    },
    'system-design': {
      junior: [{ q: "Design the user flow for a food delivery app.", ideal: "Home → browse/search restaurants → view menu → add to cart → checkout (address, payment) → order confirmation → real-time tracking → delivery → rating/review. Consider: filters, reordering, promotions.", criteria: ['Complete user flow','Edge cases','UX considerations'] }],
      mid: [{ q: "Design a metrics dashboard for a SaaS product.", ideal: "Key metrics: MRR, churn rate, NPS, DAU/MAU, feature adoption. Segmentation by plan/cohort. Time series with drill-down. Alerts for anomalies. Export capabilities. Role-based access (execs vs PMs vs engineers).", criteria: ['Metric selection','Visualization approach','User segmentation'] }],
      senior: [{ q: "Design a product-led growth strategy for a B2B tool.", ideal: "Free tier with viral features. In-product onboarding with time-to-value optimization. Usage-based upgrade triggers. Self-serve purchasing. Community building. PLG metrics: activation rate, PQL conversion, expansion revenue.", criteria: ['PLG principles','Conversion strategy','Metrics framework','Community'] }],
    }
  }
};
