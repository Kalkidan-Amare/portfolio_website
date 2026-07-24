import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ai-rural-agent-network",
    name: "Kifiya Rural Agent Network",
    tagline:
      "A distributed agent platform bringing AI-assisted financial services to rural, low-connectivity regions.",
    status: "production",
    year: "2024",
    domain: "Distributed Systems · AI · Financial Inclusion",
    problem:
      "Rural agents needed reliable, low-latency access to AI-assisted workflows on unreliable networks — where a single slow or failed request breaks trust with end users.",
    solution:
      "An event-driven backend that queues, retries, and reconciles work so agents get responsive behavior even when connectivity is intermittent. AI inference sits behind a gateway that caches, batches, and degrades gracefully.",
    architecture: [
      "API gateway with auth, rate limiting, and request shaping",
      "Kafka event bus decoupling ingestion from AI processing",
      "Redis for hot-path caching and idempotency keys",
      "Stateless workers scaled horizontally behind a queue",
    ],
    challenges:
      "Correctness under partial failure: making retries idempotent, keeping the system consistent when messages arrive out of order, and keeping latency predictable while offloading heavy inference.",
    stack: ["Go", "Kafka", "Redis", "PostgreSQL", "Docker", "gRPC"],
    metrics: [
      { label: "Users reached", value: "600K+" },
      { label: "p99 read latency", value: "< 120ms" },
      { label: "Delivery guarantee", value: "At-least-once" },
    ],
    links: { github: "https://github.com/kalkidan" },
    featured: true,
    caseStudy: {
      overview:
        "A field agent in a rural district opens the app to complete a customer transaction. Their connection drops mid-request. The Rural Agent Network is the backend that makes that moment feel seamless anyway — accepting the work, processing it asynchronously through an AI-assisted pipeline, and reconciling the result the instant connectivity returns. It serves financial workflows to agents supporting hundreds of thousands of end users.",
      constraints: [
        "Networks are intermittent and high-latency — the system cannot assume a request completes in one round trip.",
        "Financial correctness is non-negotiable: no double-processing, no lost transactions.",
        "AI inference is expensive and must not sit on the user's critical path.",
        "Agents run on modest devices; the client has to stay thin.",
      ],
      requirements: [
        "Accept work optimistically and guarantee it is processed exactly once end-to-end.",
        "Keep read-path latency predictable (p99 under ~120ms) regardless of inference load.",
        "Survive partial failure of any single service without data loss.",
        "Scale horizontally as agent count grows, with no shared mutable state on the hot path.",
      ],
      systemDesign:
        "Requests enter through an API gateway that handles auth, rate limiting, and request shaping, then are written to a Kafka topic as immutable events. Stateless workers consume from Kafka, run the AI-assisted processing, and write results back to PostgreSQL. Redis fronts the read path with cached results and idempotency keys so a retried request never produces a second side effect. Because the write path is a log and the workers are stateless, the system scales by adding partitions and worker replicas — nothing on the hot path holds state.",
      flow: [
        "Agent client",
        "API Gateway (auth · rate limit)",
        "Kafka topic (immutable event log)",
        "Stateless workers (AI processing)",
        "PostgreSQL (system of record)",
        "Redis (idempotency + read cache)",
      ],
      techChoices: [
        { tech: "Go", why: "Cheap concurrency and low memory footprint for high-throughput stateless workers." },
        { tech: "Kafka", why: "A durable, ordered log is the natural backbone for at-least-once, replayable processing." },
        { tech: "Redis", why: "Sub-millisecond idempotency-key checks and hot-path caching to keep p99 flat under load." },
        { tech: "PostgreSQL", why: "Strong consistency and transactional guarantees for the financial system of record." },
        { tech: "gRPC", why: "Typed, efficient service-to-service calls with backpressure-friendly streaming." },
      ],
      engineeringDecisions: [
        "Model every request as an immutable event first, then process — so failures become replays, not lost work.",
        "Carry an idempotency key from the client through Kafka into Redis, making retries safe at every layer.",
        "Keep AI inference off the synchronous path; the client gets an acknowledgement, the result follows.",
        "Make workers fully stateless so scaling is a matter of adding replicas and partitions.",
      ],
      tradeoffs: [
        {
          decision: "At-least-once delivery with idempotent consumers",
          gained: "No lost transactions even under network and broker failure",
          cost: "Every consumer must be written to tolerate duplicates — more discipline per handler",
        },
        {
          decision: "Asynchronous AI processing",
          gained: "Predictable, low read latency independent of inference cost",
          cost: "Eventual consistency — results are not instantaneous, requiring reconciliation UX",
        },
      ],
      scalability:
        "Throughput scales with Kafka partitions and stateless worker replicas. Redis absorbs read spikes so PostgreSQL is never the bottleneck for reads. Because state lives only in the log and the database, adding capacity is horizontal and boring — the way scaling should be.",
      security:
        "Auth and rate limiting are enforced once at the gateway. Services trust verified tokens rather than re-implementing auth. Inputs are validated at the boundary, secrets stay server-side, and the financial system of record is write-guarded behind idempotent, auditable operations.",
      performance:
        "Idempotency-key lookups and cached reads live in Redis, keeping p99 read latency under ~120ms even while inference workers are saturated. Batching at the inference gateway amortizes model cost across requests. The event log lets slow consumers fall behind and catch up without back-pressuring users.",
      deployment:
        "Every service ships as a container. CI runs checks on each push and produces the images; rollout is orchestrated with health checks so a bad version never takes traffic. Structured logs, metrics, and health endpoints make production behavior observable rather than a guess.",
      lessons: [
        "Idempotency is a system property, not a single service's job — it has to be carried end-to-end to actually hold.",
        "Modeling work as an immutable event first turns terrifying failure modes into ordinary replays.",
        "The cheapest latency win was refusing to put expensive work on the user's critical path.",
      ],
      futureWork: [
        "Exactly-once semantics via transactional outbox where the domain justifies the added cost.",
        "Per-region inference caching to cut cold-path latency further.",
        "Automated chaos testing of broker and worker failure in CI.",
      ],
      timeline: [
        { phase: "Discovery", detail: "Mapped connectivity realities and the true correctness requirements with field teams." },
        { phase: "Architecture", detail: "Chose an event-log backbone and idempotent, stateless processing." },
        { phase: "Build", detail: "Implemented gateway, Kafka pipeline, workers, and Redis idempotency layer." },
        { phase: "Hardening", detail: "Added observability, load tested the read path, tuned p99." },
        { phase: "Production", detail: "Rolled out to agents serving 600K+ end users." },
      ],
      snippet: {
        title: "Idempotent consumer — a duplicate event is a no-op",
        language: "go",
        code: `func (w *Worker) Handle(ctx context.Context, evt Event) error {
    // The idempotency key travels with the event from the client.
    ok, err := w.redis.SetNX(ctx, "idem:"+evt.Key, 1, 24*time.Hour).Result()
    if err != nil {
        return fmt.Errorf("idempotency check: %w", err)
    }
    if !ok {
        // Already processed — safe to ack and move on.
        return nil
    }

    if err := w.process(ctx, evt); err != nil {
        // Release the key so the retry can re-run cleanly.
        w.redis.Del(ctx, "idem:"+evt.Key)
        return err
    }
    return nil
}`,
      },
    },
  },
  {
    slug: "explainable-ai-credit-scoring",
    name: "Explainable AI Credit Scoring",
    tagline:
      "A credit-scoring engine that produces decisions people can actually understand and contest.",
    status: "research",
    year: "2024",
    domain: "AI · Explainability · Fintech",
    problem:
      "Credit models that can't explain themselves are unusable in regulated, high-stakes financial inclusion contexts — applicants and reviewers both need to know why.",
    solution:
      "A scoring service that pairs a predictive model with an explanation layer, exposing feature-level reasoning through a clean API so downstream products can show transparent, auditable decisions.",
    architecture: [
      "Model-serving service with versioned model artifacts",
      "Explanation layer producing per-decision feature attributions",
      "Audit log capturing inputs, outputs, and rationale",
      "REST API consumed by product and review tooling",
    ],
    challenges:
      "Balancing predictive quality against explanation fidelity, and designing the system so explanations are reproducible and auditable rather than post-hoc guesses.",
    stack: ["Python", "Explainable AI", "FastAPI", "PostgreSQL", "Docker"],
    metrics: [
      { label: "Decisions", value: "Auditable" },
      { label: "Explanations", value: "Per-feature" },
      { label: "Model artifacts", value: "Versioned" },
    ],
    links: { github: "https://github.com/kalkidan" },
    featured: true,
    caseStudy: {
      overview:
        "In financial inclusion, a credit decision is not just a number — it is something an applicant has a right to understand and a reviewer has a duty to justify. This engine treats explanation as a first-class output alongside the score: every decision ships with reproducible, feature-level reasoning and a full audit trail.",
      constraints: [
        "Decisions must be explainable to non-technical applicants and auditable by reviewers.",
        "Explanations must be reproducible — the same inputs and model version always yield the same rationale.",
        "The model will be retrained; explanations must remain tied to the exact version that made each decision.",
      ],
      requirements: [
        "Return a score and a per-feature explanation in a single API response.",
        "Version model artifacts so any historical decision can be reproduced exactly.",
        "Persist an immutable audit record of inputs, outputs, and rationale.",
        "Keep the serving path fast enough for interactive product use.",
      ],
      systemDesign:
        "A FastAPI service loads a versioned model artifact and pairs it with an explanation layer that computes feature attributions for each prediction. Every request writes an immutable audit record — inputs, model version, score, and attributions — to PostgreSQL. Because the model version is stamped on every decision, historical explanations are fully reproducible even after the model is retrained and redeployed.",
      flow: [
        "Product / review client",
        "REST API (FastAPI)",
        "Versioned model artifact",
        "Explanation layer (feature attribution)",
        "Audit log (PostgreSQL)",
      ],
      techChoices: [
        { tech: "Python", why: "The natural ecosystem for the modeling and explainability tooling." },
        { tech: "FastAPI", why: "Typed, fast, async serving with automatic schema validation at the boundary." },
        { tech: "PostgreSQL", why: "Durable, queryable audit store for reproducible decision records." },
        { tech: "Docker", why: "Pins the model runtime and dependencies so a decision is reproducible anywhere." },
      ],
      engineeringDecisions: [
        "Treat the explanation as a required field of the response, not an optional debugging aid.",
        "Stamp the model version on every decision so explanations survive retraining.",
        "Write an immutable audit record for every decision, not just a sample.",
        "Validate inputs strictly at the API boundary to keep garbage out of the audit log.",
      ],
      tradeoffs: [
        {
          decision: "Compute explanations inline with every prediction",
          gained: "Every decision is transparent by construction, never reconstructed after the fact",
          cost: "Extra compute per request — mitigated with caching and efficient attribution",
        },
        {
          decision: "Immutable, per-decision audit records",
          gained: "Full reproducibility and regulatory defensibility",
          cost: "Storage growth that has to be planned and archived over time",
        },
      ],
      scalability:
        "The serving path is stateless and horizontally scalable behind a load balancer. The audit store is append-only, which partitions and archives cleanly as volume grows. Explanation computation is the cost center, so it is cached where inputs repeat and kept efficient per request.",
      security:
        "Inputs are validated and typed at the API boundary. Model artifacts and secrets are never exposed to clients. The audit log is write-once, giving a tamper-evident record of exactly what was decided and why.",
      performance:
        "Async serving keeps the interactive path responsive. Feature attributions are computed efficiently and cached for repeated inputs, so explanation fidelity does not come at the cost of an unusable latency budget.",
      deployment:
        "The service and its pinned model runtime ship as a container, so a decision made in production can be reproduced byte-for-byte in review. Model versions are promoted deliberately, never silently.",
      lessons: [
        "Explainability is an architecture decision, not a library you bolt on at the end.",
        "Versioning the model on every decision is what makes 'reproducible' actually true after a retrain.",
        "An immutable audit log turns 'trust us' into 'here is exactly what happened'.",
      ],
      futureWork: [
        "Counterfactual explanations — telling an applicant what would change the outcome.",
        "Fairness dashboards that track attribution drift across demographic slices over time.",
        "Formal model-governance workflow for promotion and rollback.",
      ],
      timeline: [
        { phase: "Research", detail: "Studied explainability methods and their fidelity/latency trade-offs." },
        { phase: "Design", detail: "Made explanation and versioning first-class parts of the API contract." },
        { phase: "Build", detail: "Implemented serving, attribution, and the immutable audit store." },
        { phase: "Validation", detail: "Verified reproducibility across model versions and retrains." },
      ],
      snippet: {
        title: "Score and explanation are one contract",
        language: "python",
        code: `@app.post("/score", response_model=Decision)
async def score(application: Application) -> Decision:
    model = registry.load(MODEL_VERSION)          # pinned, versioned artifact
    prob = model.predict_proba(application.features)
    attributions = explainer.attribute(model, application.features)

    decision = Decision(
        score=prob,
        model_version=MODEL_VERSION,
        explanation=attributions,                 # per-feature, always returned
    )
    await audit.record(application, decision)      # immutable, reproducible
    return decision`,
      },
    },
  },
  {
    slug: "ade",
    name: "Ade",
    tagline: "A product built end-to-end — from requirement gathering to production deployment.",
    status: "active",
    year: "2024",
    domain: "Full-Stack · Product",
    problem:
      "A real product need that required owning every layer: data model, backend services, frontend experience, and the deployment pipeline behind them.",
    solution:
      "Architected and shipped the system solo across the stack, with a clean service boundary, typed APIs, and an automated deploy pipeline so iteration stays fast.",
    architecture: [
      "Typed API layer with validation at the boundary",
      "Relational data model designed for the domain",
      "CI/CD pipeline with automated checks on every push",
      "Containerized services for reproducible environments",
    ],
    challenges:
      "Making pragmatic architecture choices for a small team — enough structure to scale, without over-engineering an early product.",
    stack: ["Spring Boot", "Next.js", "PostgreSQL", "Docker", "GitHub Actions"],
    links: { github: "https://github.com/kalkidan" },
    featured: true,
    caseStudy: {
      overview:
        "Ade is a product I took from a rough idea all the way to something running in production — owning requirements, data modeling, backend, frontend, and the pipeline that ships it. It is the clearest example of my end-to-end ownership: no layer was handed to me.",
      constraints: [
        "Small team — the architecture had to be maintainable by very few people.",
        "Early product — requirements would move, so the design had to absorb change.",
        "Fast iteration was essential; a slow path to production would kill momentum.",
      ],
      requirements: [
        "A clean boundary between backend and frontend with a typed contract.",
        "A data model that fits the domain and can evolve without painful migrations.",
        "Automated checks and deploys so shipping is a push, not a ceremony.",
        "Reproducible environments across local, CI, and production.",
      ],
      systemDesign:
        "A Spring Boot backend exposes a typed, validated API consumed by a Next.js frontend. The relational schema is modeled around the domain's real access patterns. Everything is containerized for parity across environments, and a GitHub Actions pipeline runs checks and ships on every push. The design deliberately favors clarity over cleverness — the right amount of structure for a product still finding its shape.",
      flow: [
        "Next.js frontend",
        "Typed REST API",
        "Spring Boot services (validation + logic)",
        "PostgreSQL",
        "GitHub Actions (CI/CD)",
      ],
      techChoices: [
        { tech: "Spring Boot", why: "Mature, structured backend framework I can move fast in without sacrificing rigor." },
        { tech: "Next.js", why: "A modern frontend with server rendering and a great DX for a small team." },
        { tech: "PostgreSQL", why: "Reliable relational store with room to grow into the domain." },
        { tech: "GitHub Actions", why: "CI/CD that lives next to the code — no extra infrastructure to maintain." },
      ],
      engineeringDecisions: [
        "Keep a single typed contract between frontend and backend to catch integration errors early.",
        "Automate checks and deploys from day one so quality scales with velocity.",
        "Choose boring, well-understood tools so the small team spends time on the product, not the stack.",
        "Model the schema for real access patterns rather than speculative flexibility.",
      ],
      tradeoffs: [
        {
          decision: "Monolith-first backend over microservices",
          gained: "Simplicity and speed appropriate to the team and product stage",
          cost: "Some future decomposition work if specific parts need independent scaling",
        },
      ],
      scalability:
        "The design is deliberately simple now, with clear seams where it can be decomposed later if a component needs to scale independently. Simple systems are the ones that survive to the point where scaling is actually the problem.",
      security:
        "Validation happens at the API boundary, secrets stay in the environment, and containerized environments keep production configuration out of the codebase.",
      performance:
        "Server rendering keeps the frontend fast, and the relational model is indexed for the queries that actually run. Performance work is driven by measurement, not speculation.",
      deployment:
        "A push triggers CI checks and a containerized deploy — the pipeline ships, not a person. Reproducible images mean what passes CI is what runs in production.",
      lessons: [
        "The right architecture for an early product is the simplest one that leaves clear seams for later.",
        "Automating the path to production early pays for itself almost immediately.",
        "Owning every layer makes the trade-offs between them obvious — and better.",
      ],
      futureWork: [
        "Decompose the highest-traffic module into its own service if load justifies it.",
        "Add end-to-end tests to the pipeline as the product surface stabilizes.",
      ],
      timeline: [
        { phase: "Requirements", detail: "Gathered and framed the problem directly with stakeholders." },
        { phase: "Architecture", detail: "Chose a pragmatic, evolvable stack for a small team." },
        { phase: "Build", detail: "Implemented backend, frontend, and the CI/CD pipeline." },
        { phase: "Production", detail: "Shipped and iterated with a push-to-deploy workflow." },
      ],
    },
  },
  {
    slug: "safemic",
    name: "SafeMic",
    tagline: "Privacy-conscious audio tooling with a focus on secure, reliable capture.",
    status: "active",
    year: "2023",
    domain: "Systems · Security",
    problem:
      "Handling audio safely means being deliberate about capture, storage, and access — with security considered from the first line of code.",
    solution:
      "A service designed with security by default: minimal data retention, encrypted handling, and clear access boundaries.",
    architecture: [
      "Secure capture and storage pipeline",
      "Access-controlled service boundaries",
      "Defensive input validation throughout",
    ],
    challenges: "Getting the security model right without making the product painful to use.",
    stack: ["Python", "Docker", "Linux", "REST"],
    links: { github: "https://github.com/kalkidan" },
    featured: false,
    caseStudy: {
      overview:
        "SafeMic is audio tooling built on the premise that handling someone's voice is a responsibility. Security and privacy were design inputs from the first commit — minimal retention, encrypted handling, and access boundaries that make the safe path the default path.",
      constraints: [
        "Audio is sensitive data — retention and access must be minimized by design.",
        "Security cannot come at the cost of a product people actually want to use.",
      ],
      requirements: [
        "Encrypt audio in handling and storage.",
        "Retain the minimum data necessary, for the minimum time.",
        "Enforce clear access boundaries between components.",
      ],
      systemDesign:
        "A capture-and-storage pipeline encrypts data early and hands it between access-controlled service boundaries. Every input is validated defensively. The architecture assumes hostile input and minimizes the blast radius of any single component.",
      flow: [
        "Capture client",
        "Validated ingest (REST)",
        "Encrypted processing",
        "Access-controlled storage",
      ],
      techChoices: [
        { tech: "Python", why: "Fast to build the pipeline in, with strong libraries for the audio and crypto work." },
        { tech: "Docker", why: "Isolated, reproducible runtime with a minimal surface." },
        { tech: "Linux", why: "Predictable, hardenable host environment." },
      ],
      engineeringDecisions: [
        "Encrypt early and keep data encrypted through the pipeline.",
        "Default to minimal retention rather than storing everything 'just in case'.",
        "Validate every input as if it were hostile.",
      ],
      tradeoffs: [
        {
          decision: "Minimal retention by default",
          gained: "Dramatically reduced risk surface and clearer privacy story",
          cost: "Less historical data available for future features — an acceptable trade for trust",
        },
      ],
      scalability:
        "The pipeline is stateless where it can be, so capacity scales horizontally without complicating the security model.",
      security:
        "This is the heart of the project: encryption in handling and storage, least-privilege access between components, defensive validation everywhere, and a deliberate minimization of what is retained.",
      performance:
        "Encryption and validation are kept efficient so the security posture does not degrade the capture experience.",
      deployment:
        "Containerized deployment on a hardened Linux host with a minimal footprint.",
      lessons: [
        "Security by default is a series of small early decisions, not a late audit.",
        "The best data-breach mitigation is data you never retained.",
      ],
      futureWork: [
        "Formal threat model documentation.",
        "Key rotation automation.",
      ],
      timeline: [
        { phase: "Design", detail: "Set the security and privacy model before writing feature code." },
        { phase: "Build", detail: "Implemented the encrypted, access-controlled pipeline." },
      ],
    },
  },
  {
    slug: "ecogym",
    name: "EcoGym",
    tagline: "A full-stack product connecting people to fitness spaces and habits.",
    status: "active",
    year: "2023",
    domain: "Full-Stack · Product",
    problem:
      "Bringing a consumer product idea to life required a clean backend, a responsive frontend, and a deployment story that a small team could maintain.",
    solution:
      "Built the product across the stack with a maintainable architecture and an emphasis on a fast, accessible user experience.",
    architecture: [
      "REST API with clear resource modeling",
      "Responsive frontend consuming typed endpoints",
      "Containerized deployment",
    ],
    challenges: "Keeping scope focused while still delivering a polished, complete experience.",
    stack: ["Django", "React", "PostgreSQL", "Docker"],
    links: { github: "https://github.com/kalkidan" },
    featured: false,
    caseStudy: {
      overview:
        "EcoGym is a consumer product I built across the full stack — a clean Django backend, a responsive React frontend, and a deployment story a small team can actually maintain. The focus was delivering a complete, polished experience without over-scoping.",
      constraints: [
        "Consumer-facing, so the experience has to be fast and accessible.",
        "Small team — maintainability matters as much as features.",
      ],
      requirements: [
        "A cleanly modeled REST API.",
        "A responsive frontend consuming typed endpoints.",
        "A deployment path that is simple to operate.",
      ],
      systemDesign:
        "A Django backend exposes clearly modeled REST resources consumed by a responsive React frontend. The whole thing is containerized for consistent environments. Scope was kept deliberately tight so the parts that shipped were genuinely polished.",
      flow: [
        "React frontend",
        "REST API",
        "Django services",
        "PostgreSQL",
      ],
      techChoices: [
        { tech: "Django", why: "Batteries-included backend that gets a product to real users quickly." },
        { tech: "React", why: "Component model that keeps a responsive UI maintainable." },
        { tech: "PostgreSQL", why: "Solid relational foundation for the domain." },
        { tech: "Docker", why: "Consistent environments from local to production." },
      ],
      engineeringDecisions: [
        "Model REST resources clearly so the frontend contract stays obvious.",
        "Keep scope tight to ship a polished experience rather than a broad, rough one.",
        "Prioritize a fast, accessible UI from the start.",
      ],
      tradeoffs: [
        {
          decision: "Tight initial scope",
          gained: "A complete, polished core experience",
          cost: "Fewer features at launch — deliberately deferred",
        },
      ],
      scalability:
        "The API and frontend are separable and containerized, giving clear room to scale each independently as usage grows.",
      security: "Standard boundary validation, environment-managed secrets, and container isolation.",
      performance: "A responsive frontend and an indexed relational model keep the core flows quick.",
      deployment: "Containerized deployment keeps environments consistent and operation simple.",
      lessons: [
        "A tightly scoped product that feels finished beats a broad one that feels rough.",
        "Clear resource modeling keeps the frontend/backend contract honest.",
      ],
      futureWork: [
        "Expand the feature set now that the core is solid.",
        "Add caching for the busiest read endpoints.",
      ],
      timeline: [
        { phase: "Scope", detail: "Defined a tight, shippable core experience." },
        { phase: "Build", detail: "Implemented backend, frontend, and containerized deploy." },
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectSlugs = projects.map((p) => p.slug);
