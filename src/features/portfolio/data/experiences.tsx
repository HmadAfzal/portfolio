import { BrainCircuitIcon } from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "nuexus",
    companyName: "Nuexus Technologies",
    positions: [
      {
        id: "1",
        title: "AI Engineer",
        employmentPeriod: { start: "06.2024", end: "03.2026" },
        employmentType: "Full-time",
        icon: <BrainCircuitIcon />,
        description: `- Delivered production AI systems including RAG pipelines, LLM-powered RESTful APIs, and intelligent document workflows for client projects in multiple industries, cutting the average delivery time by 40%.
- Led requirement gathering and solution scoping directly with clients across engagements, translating ambiguous business needs into scoped technical specifications.
- Architected domain-specific RAG and semantic search systems using LangChain and FAISS with NLP-driven retrieval, reducing retrieval latency by 65%.
- Fine-tuned Qwen, LLaMA, and other open-source LLMs using LoRA/QLoRA, reducing trainable parameters by roughly 90%, eliminating GPT-4 API dependency and significantly lowering client operational costs.
- Deployed FastAPI + Docker inference services with automated testing (pytest) and monitoring/logging, achieving sub-200 ms API response latency in production.
- Architected and deployed multi-agent workflows using LangChain and LangGraph with prompt engineering best practices, automating multi-step business processes, and reducing manual intervention.
        `,
        skills: ["LLM integration", "RAG", "LangGraph", "FastAPI", "Python"],
        isExpanded: true,
      },
    ],
  },
]