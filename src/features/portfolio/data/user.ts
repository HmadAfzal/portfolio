import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Hammad",
  lastName: "Afzal",
  displayName: "Hammad Afzal",
  username: "HmadAfzal",
  gender: "male",
  pronouns: "he/him",
  bio: "Building Production-Ready AI Systems",
  taglines: [
    "Building Production-Ready AI Systems",
    "AI/ML Engineer.",
    "LLMs, RAG and Python backends.",
  ],
  address: "Bahawalpur, Pakistan",
  phoneNumberB64: "KzkyMjc5MTQwMjE0", // optional: E.164 number, base64 encoded
  emailB64: "aG1hZGFmemFsMDBAZ21haWwuY29t", // optional: base64 encoded email
  website: "https://example.com", // TODO: your domain
  jobTitle: "AI/ML Engineer",
  jobs: [{ title: "AI/ML Engineer", company: "", website: "" }], // add a company to render "title @ company"
  about: `- I\u2019m an AI/Machine Learning Engineer with 2 years of production experience building Generative AI systems, RAG pipelines, agentic workflows, and LLM-powered APIs.
- Delivered AI solutions at Nuexus Technologies, working independently and with cross-functional teams to improve workflows and reduce operational overhead.
- Published Gnix on PyPI (2k+ downloads)
- Currently finishing a B.S. in Artificial Intelligence at the Islamia University of Bahawalpur.
`,
  // Drop images into /public and point to them, e.g. "/avatar.webp"
  avatar: "/avatar.jpeg",
  avatarOutline: undefined,
  avatarMonochrome: undefined,
  ogImage: undefined,
  ogVideo: undefined,
  namePronunciationUrl: undefined,
  timeZone: "Asia/Karachi",
  keywords: ["Hammad Afzal", "HmadAfzal", "AI Engineer", "LLM", "RAG", "Python"],
  dateCreated: "2026-12-06", // YYYY-MM-DD
}
