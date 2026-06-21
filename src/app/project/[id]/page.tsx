import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/ui/ProjectDetails";

// Interface for project data matching Projects component
export interface ProjectData {
  id: string;
  name: string;
  type: string;
  image: string;
  description: string;
  sector: string;
  duration: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  challenge: string;
  architecture: string;
  results: string;
}

const projectDetails: Record<string, ProjectData> = {
  "nova-ai": {
    id: "nova-ai",
    name: "NOVA AI",
    type: "Cognitive AI Platform",
    image: "/nova_ai.png",
    description: "Enterprise AI analytics engine processing over 250M daily data streams with real-time vector embeddings and predictive intelligence.",
    sector: "Enterprise Market Intelligence",
    duration: "6 Months",
    stack: ["Python", "PyTorch", "FastAPI", "TypeScript", "Next.js", "Redis", "Docker"],
    metrics: [
      { label: "Daily Events Processed", value: "250M+" },
      { label: "Vector Inference Latency", value: "<45ms" },
      { label: "Precision Rate", value: "99.99%" }
    ],
    challenge: "The client required an analytics solution capable of aggregating, normalizing, and analyzing billions of high-frequency data points across fragmented global markets. Legacy infrastructure introduced significant latency, which delayed downstream vector search calculations and made real-time anomaly detection impossible to run at scale.",
    architecture: "We architected a parallelized ingestion pipeline utilizing Python and FastAPI. By deploying Redis as an in-memory stream buffer, incoming data is cached, deduplicated, and embedded in real-time. Embeddings are processed through custom PyTorch models, mapped to high-dimensional space, and indexed using a distributed vector search database cluster deployed on highly scalable container orchestration systems.",
    results: "The system successfully scales to process 250 million daily events. Embedding and query retrieval averages 42 milliseconds, enabling enterprise analysts and automated trading algorithms to identify anomaly patterns instantly, resulting in improved strategic response times and operational safety."
  },
  "aurel": {
    id: "aurel",
    name: "AUREL",
    type: "Spatial Architecture App",
    image: "/aurel_arch.png",
    description: "Immersive 3D spatial web application for a premier real estate firm, delivering 60 FPS architectural walkthroughs and interactive layout modifications.",
    sector: "Real Estate & Visual Design",
    duration: "4 Months",
    stack: ["Three.js", "WebGL", "TypeScript", "Next.js", "Framer Motion", "Tailwind CSS"],
    metrics: [
      { label: "Rendering Rate", value: "60 FPS" },
      { label: "Asset Load Times", value: "<1.5s" },
      { label: "Customer Engagement", value: "+40%" }
    ],
    challenge: "An architectural firm wanted to enable prospective buyers to configure and explore premium spatial layouts directly from their web browsers. Existing solutions relied on pre-rendered video loops or heavy application plugins, failing to capture realistic material properties, light reflections, or offer interactive customizations.",
    architecture: "We built an optimized 3D spatial rendering client using Three.js and custom GLSL shader nodes. To ensure smooth loading times on residential internet links, we designed a dynamic Level of Detail (LoD) loader that streams textures and polygon meshes dynamically. Lighting calculations are pre-calculated as custom texture maps and blended with real-time shadow mappings.",
    results: "AUREL delivers a seamless 60 FPS spatial walkthrough on desktop and mobile platforms. The dynamic loading architecture ensures initial canvas initialization under 1.5 seconds. The interactive configurator increased dwell time and boosted pre-sale customer conversions by over 40%."
  },
  "synq": {
    id: "synq",
    name: "SYNQ",
    type: "Fintech Data Core",
    image: "/synq_fintech.png",
    description: "High-throughput financial intelligence dashboard integrating global transactional ledger feeds, reducing anomaly detection latency to <45ms.",
    sector: "Fintech & Fraud Detection",
    duration: "5 Months",
    stack: ["Go", "Next.js", "TypeScript", "PostgreSQL", "AWS", "Kubernetes"],
    metrics: [
      { label: "Transactions Audited", value: "15M/hr" },
      { label: "Dashboard Latency", value: "<12ms" },
      { label: "Fraud Catch Rate", value: "99.98%" }
    ],
    challenge: "A leading payment gateway faced a rising volume of complex multi-entity fraud attacks. Their existing batch-analysis pipelines were too slow, lagging by up to 15 minutes, allowing fraudulent accounts to withdraw capital before the fraud was identified.",
    architecture: "We engineered a transactional telemetry layer. The stream ingestion backend, built in Go, handles high concurrent throughput and writes transaction metadata directly to a distributed event log. An anomaly analysis engine inspects each payload, querying historical user vector representations stored in cache clusters to verify behavioral coherence.",
    results: "The system is capable of auditing over 15 million transactions per hour in real-time. Live metrics are pushed to dynamic dashboard clients via WebSockets, resolving UI telemetry lag to less than 12ms. Fraud detection accuracy reached 99.98%, saving millions in potential transaction chargebacks."
  },
  "velora": {
    id: "velora",
    name: "VELORA",
    type: "Clinical Telemetry Interface",
    image: "/velora_health.png",
    description: "Clinical operating suite interface integrated with robotic-assisted surgery telemetry, handling high-fidelity data feeds with zero-jitter performance.",
    sector: "Clinical Robotics & Healthcare",
    duration: "8 Months",
    stack: ["TypeScript", "Next.js", "Go", "AWS", "Three.js", "Docker"],
    metrics: [
      { label: "Telemetry Jitter", value: "0 ms" },
      { label: "Data Stream Frequency", value: "120Hz" },
      { label: "Safety Compliance", value: "100%" }
    ],
    challenge: "A surgical robotics manufacturer needed a web-based client application to visualize live kinematic data from their robotic surgical arm. The visualization console required absolute real-time synchronization, zero frame-rate jitter, and strict safety guardrails, as any rendering latency could mislead clinical staff.",
    architecture: "We implemented a specialized, hardware-accelerated telemetry console. The client communicates with local edge servers via custom WebSockets. Video feed frames are processed with WebGL shaders to superimpose virtual overlays. To ensure predictable interface rendering under load, we isolated visual state updates from general application logic using Web Workers.",
    results: "Velora guarantees zero rendering jitter and zero dropped frames. Surgical movements are mapped in the 3D viewport at a fluid 120Hz update rate. The platform met all stringent safety and latency requirements, securing clinical approval for live operating suite visualization tests."
  },
  "orvex": {
    id: "orvex",
    name: "ORVEX",
    type: "Robotic IoT Orchestrator",
    image: "/orvex_robotics.png",
    description: "Industrial IoT automation dashboard monitoring 12,000+ telemetry points across automated factory assemblies to optimize floor planning.",
    sector: "Industrial Automation & IoT",
    duration: "7 Months",
    stack: ["Go", "TypeScript", "Next.js", "Kubernetes", "Three.js", "Docker", "AWS"],
    metrics: [
      { label: "Nodes Monitored", value: "12,000+" },
      { label: "Throughput Optimization", value: "+32%" },
      { label: "Actuator Latency", value: "<50ms" }
    ],
    challenge: "A smart-manufacturing facility with thousands of robotic assembly machines lacked a unified telemetry solution. Operators had to monitor isolated terminals, making it extremely difficult to trace cascading mechanical faults, optimize conveyor routing, or predict actuator failure.",
    architecture: "We built a unified digital twin dashboard. Go-based edge connectors process industrial protocol packets, normalizing sensor metrics before publishing them to a Kafka cluster. A React front-end renders an interactive 3D digital twin of the factory floor, visually overlaying temperature, cycles, and load metrics directly on the machine models using gradient mapping.",
    results: "Orvex coordinates data across 12,000 active nodes with sub-50ms latency. The centralized diagnostic view helped plant managers predict component failures before they occurred, increasing assembly throughput by 32% and reducing unplanned operational shutdowns."
  },
  "nexara": {
    id: "nexara",
    name: "NEXARA",
    type: "Enterprise SaaS Engine",
    image: "/nexara_saas.png",
    description: "Next-gen enterprise SaaS orchestration engine automating administrative resource routing and reducing task execution times by 40%.",
    sector: "Enterprise Resource Management",
    duration: "5 Months",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Redis", "Vercel", "OpenAI"],
    metrics: [
      { label: "Execution Speedup", value: "40%" },
      { label: "SLA Adherence", value: "99.99%" },
      { label: "Resource Efficiency", value: "2.5x" }
    ],
    challenge: "An enterprise logistics supplier struggled with resource scheduling, dispatch logistics, and SLA verification. Manual task scheduling and route calculations resulted in delivery delays, increased dispatcher burnout, and high operating costs.",
    architecture: "We built an AI-driven task orchestration and dispatch system. Using Next.js and PostgreSQL as the core application stack, we integrated an intelligent optimization model. A background processing layer analyzes incoming service requests, queries contractor availability, evaluates historical routes, and pushes assignments via mobile-responsive dashboards.",
    results: "Administrative scheduling processes were fully automated. Nexara successfully lowered overall dispatch execution times by 40%, maintained a 99.99% compliance rate with delivery SLAs, and enabled dispatchers to handle 2.5 times more tasks per shift."
  },
  "lumina": {
    id: "lumina",
    name: "LUMINA",
    type: "Immersive E-Commerce Platform",
    image: "/lumina_ecommerce.png",
    description: "High-conversion digital retail experience with 3D product simulation, dynamic styling nodes, and personal AI-driven purchasing guides.",
    sector: "Immersive Retail Tech",
    duration: "3 Months",
    stack: ["Next.js", "TypeScript", "Three.js", "Framer Motion", "Supabase", "Tailwind CSS"],
    metrics: [
      { label: "Interaction Model", value: "3D Spatial" },
      { label: "Avg Order Value Lift", value: "+28%" },
      { label: "Return Rate Reduction", value: "-18%" }
    ],
    challenge: "A luxury lifestyle brand wanted to replicate their high-end retail consults online. Generic grids of flat product photos failed to convey the premium craftsmanship, fit custom configurations, or engage affluent shoppers.",
    architecture: "We engineered a spatial retail client. Utilizing optimized CAD-to-Web workflows, we converted raw product models into highly optimized 3D assets. The page includes custom material shader models that realistically simulate fabrics, metallic finishes, and textures, paired with interactive contextual hotspots.",
    results: "LUMINA set a new standard for luxury e-commerce. Dwell times increased significantly as customers spent time configuring custom products, which drove a 28% increase in average order value and a 18% reduction in returns, as buyers understood product specifications before purchasing."
  }
};

export async function generateStaticParams() {
  return Object.keys(projectDetails).map((key) => ({
    id: key,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectDetails[id];

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} | ${project.type} Case Study`,
    description: `Technical case study for ${project.name} (${project.type}). Explore the challenge, high-performance systems architecture, and quantitative operational outcomes achieved by Istanyx.`,
    openGraph: {
      title: `${project.name} Case Study | Istanyx`,
      description: project.description,
      type: "article",
      url: `https://istanyx.dev/project/${project.id}`,
      images: [
        {
          url: project.image,
          width: 800,
          height: 600,
          alt: `${project.name} Visual Interface Mockup`,
        },
      ],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectDetails[id];

  if (!project) {
    notFound();
  }

  return <ProjectDetails project={project} />;
}
