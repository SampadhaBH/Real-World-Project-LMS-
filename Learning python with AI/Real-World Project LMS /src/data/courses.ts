export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface ProjectCourse {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  difficulty: Difficulty;
  durationWeeks: number;
  techStack: string[];
  githubTemplateUrl: string;
  outcomes: string[];
  checkpoints: {
    id: string;
    title: string;
    focus: string;
    autoChecks: string[];
  }[];
}

export const PROJECT_COURSES: ProjectCourse[] = [
  {
    id: "netflix-reco",
    slug: "netflix-recommendation-system",
    title: "Build a Netflix-Style Recommendation System",
    tagline: "Ship a production-grade, personalized movie recommender.",
    description:
      "Go from raw viewing data to a deployed recommendation API that feels like a mini-Netflix. You'll design data pipelines, experiment with models, and expose everything behind a clean product UI.",
    difficulty: "advanced",
    durationWeeks: 6,
    techStack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Airflow"],
    githubTemplateUrl:
      "https://github.com/example/realproject-netflix-recommendation-template",
    outcomes: [
      "Design and evaluate multiple recommendation strategies (collaborative filtering, content-based, hybrids).",
      "Build an end-to-end data pipeline with offline batch training and online serving.",
      "Expose a recommendation API that can plug into any frontend or product surface."
    ],
    checkpoints: [
      {
        id: "data-modeling",
        title: "Design the viewing history data model",
        focus: "Schema design & realistic seed data",
        autoChecks: [
          "Has a normalized schema for users, titles, and events.",
          "Includes seed scripts with at least 10k+ synthetic events."
        ]
      },
      {
        id: "baseline-model",
        title: "Ship a baseline recommendation model",
        focus: "Simple model, clear metrics baseline",
        autoChecks: [
          "Includes offline evaluation metrics (e.g. hit rate@k).",
          "Implements a reproducible training script."
        ]
      },
      {
        id: "serving-api",
        title: "Deploy a recommendation API",
        focus: "Production-grade serving & monitoring",
        autoChecks: [
          "Includes an endpoint `GET /recommendations/:userId`.",
          "Exposes minimal, clear logs and health checks."
        ]
      }
    ]
  },
  {
    id: "food-backend",
    slug: "food-delivery-backend",
    title: "Build a Food Delivery Backend",
    tagline:
      "Design the engine behind a Swiggy/Zomato-style delivery experience.",
    description:
      "You’ll build the API, DB schema, and operations logic powering a real-world food delivery app. Cover everything from order state machines to surge pricing and driver assignment.",
    difficulty: "intermediate",
    durationWeeks: 5,
    techStack: ["Node.js", "NestJS", "PostgreSQL", "Kafka", "Docker"],
    githubTemplateUrl:
      "https://github.com/example/realproject-food-delivery-backend-template",
    outcomes: [
      "Model complex entities like restaurants, menus, orders, and couriers.",
      "Implement an order lifecycle state machine with real constraints.",
      "Design APIs that are actually pleasant for a mobile team to use."
    ],
    checkpoints: [
      {
        id: "api-design",
        title: "Design the API surface",
        focus: "Resource modeling, versioning, error patterns",
        autoChecks: [
          "OpenAPI spec defined for core order endpoints.",
          "Consistent error envelope for all endpoints."
        ]
      },
      {
        id: "order-engine",
        title: "Implement order lifecycle engine",
        focus: "State machine & invariants",
        autoChecks: [
          "Impossible states (e.g. delivered → created) are prevented.",
          "All state transitions are auditable."
        ]
      }
    ]
  },
  {
    id: "ai-chatbot",
    slug: "ai-product-chatbot",
    title: "Build an AI Product Chatbot",
    tagline: "Ship a retrieval-augmented AI assistant with guardrails.",
    description:
      "Create an AI chatbot that can answer real customer questions grounded in your product docs. You’ll design retrieval, prompt strategies, evaluation, and safety guardrails.",
    difficulty: "intermediate",
    durationWeeks: 4,
    techStack: ["TypeScript", "Next.js", "PostgreSQL", "OpenAI", "LangChain"],
    githubTemplateUrl:
      "https://github.com/example/realproject-ai-chatbot-template",
    outcomes: [
      "Implement a retrieval-augmented generation (RAG) pipeline.",
      "Design prompts with clear, testable behaviors and constraints.",
      "Log, debug, and iteratively improve LLM responses over time."
    ],
    checkpoints: [
      {
        id: "ingestion",
        title: "Ingest and chunk product docs",
        focus: "Chunking, embeddings, and indexing",
        autoChecks: [
          "Includes at least one vector index with metadata filters.",
          "Docs ingestion can be re-run idempotently."
        ]
      },
      {
        id: "evaluation",
        title: "Set up chatbot evaluation harness",
        focus: "Prompt quality & regression protection",
        autoChecks: [
          "Includes at least 20 gold test questions.",
          "Evaluation script outputs a single health score."
        ]
      }
    ]
  }
];

