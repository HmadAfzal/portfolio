import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "privora",
    title: "Privora",
    period: { start: "2026" },
    link: "https://privora.tech",
    skills: ["RAG", "Self-hosted", "Code intelligence"],
    description: "Self-hosted RAG codebase intelligence platform. Point Privora at your GitHub repositories, ask questions in plain English, and get answers with exact source citations, all running locally on your own machine.",
    isExpanded: true,
  },
  {
    id: "gnix",
    title: "Gnix",
    period: { start: "2026" },
    link: "https://github.com/HmadAfzal/gnix-local", 
    skills: ["Python", "PyPI", "Local LLM"],
    description: " A local AI terminal assistant that converts natural language to shell commands, published on PyPI with 2k+ downloads.",
  },
  {
    id: "transformerFromScratch",
    title: "Transformer From Scratch",
    period: { start: "2026", end: "2026" },
    link: "https://github.com/HmadAfzal/Transformer-From-Scratch", 
    skills: ["Machine Translation", "NLP", "PyTorch"],
    description:
      "A complete PyTorch implementation Transformer architecture from scratch in PyTorch for bilingual neural machine translation. This implementation follows the original paper: Attention Is All You Need – Vaswani et al., 2017 ",
  },
  {
    id: "lunarLander",
    title: "Lunar Lander",
    period: { start: "2026", end: "2026" },
    link: "https://github.com/HmadAfzal/lunar-lander",
    skills: ["Reinforcement Learning", "Gymnasium", "PPO"],
    description: "Trained a PPO agent to land a rocket in Gymnasium's LunarLander-v3, then wrote my own reward wrapper. The short version: a '+1 per frame while upright and slow' bonus makes the agent hover until the time limit instead of landing.",
  },
]
