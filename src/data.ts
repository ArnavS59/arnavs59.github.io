// Everything on the site comes from this file.

export const profile = {
  name: "Arnav Singh",
  headline: "AI Product Engineer",
  portrait: "portrait.jpg", // in public/; "" hides it
  // Optional short paragraphs under the headline; empty hides them.
  bio: [] as string[],
  // The About section: one paragraph per item. ~~text~~ is shown struck through.
  about: [
    "I'm an AI Engineer at Voiceline, where I build AI applications and try to make them good products end users actually use.",
    "I hold an MSc in Computer Science from the Technical University of Munich (TUM).",
    "Outside of work, I like exploring new places, playing table tennis and trying out new recipes.",
  ],
  links: [
    { label: "GitHub", url: "https://github.com/arnavs59" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/arnav-" },
    // { label: "CV", url: "cv.pdf" }, // put cv.pdf in public/
  ],
};

export type Job = {
  company: string;
  role: string;
  url?: string;
  when: string;
  line?: string; // one short lowercase line
  skills: string[];
};

// Newest first. `skills`: the main technologies, shown as small tags.
export const work: Job[] = [
  {
    company: "Voiceline",
    role: "AI Engineer",
    url: "https://voiceline.ai",
    when: "2026 – now",
    line: "building real-time voice agents for sales teams",
    skills: ["Go", "PostgreSQL", "LLMs", "Telnyx", "ElevenLabs"],
  },
  {
    company: "SAP",
    role: "Data Science & ML",
    when: "2025 – 2026",
    line: "rag and llm prototypes, mostly proofs of concept",
    skills: ["Python", "LLMs", "NLP", "Generative AI"],
  },
  {
    company: "Check24",
    role: "Software Developer, NLP",
    when: "2024 – 2025",
    line: "rag, nlp, llm-as-a-judge and a bit of fine-tuning",
    skills: ["Python", "FastAPI", "Docker", "PostgreSQL", "AWS"],
  },
  {
    company: "TeamViewer",
    role: "DevOps",
    when: "2022 – 2023",
    line: "automating ci/cd pipelines and release versioning",
    skills: ["GitLab CI/CD", "Python", "Docker", "Azure"],
  },
  {
    company: "BMW Group",
    role: "Software Development",
    when: "2022",
    line: "mostly infrastructure, with some unavoidable encounters with quarkus",
    skills: ["Java", "Kafka", "Kubernetes", "Grafana", "ArgoCD"],
  },
];

export type Project = {
  title: string;
  url?: string;
  when: string;
  note?: string;
  tags?: string[];
};

export const projects: Project[] = [
  {
    title: "Legal Lens",
    url: "https://github.com/ArnavS59/ltc",
    when: "2024",
    note: "Legal Tech Colab & Manage&More: 30+ interviews with lawyers, then a copilot that flags key clauses in dense contracts.",
    tags: ["Python", "LangChain", "Streamlit"],
  },
  {
    title: "FhGenie RAG",
    url: "https://github.com/ISDO-TUM/RAG_pipeline",
    when: "2024",
    note: "Fraunhofer & TUM Master Praktikum: a modular RAG pipeline for Fraunhofer's internal AI chatbot.",
    tags: ["Python", "LangChain", "ChromaDB"],
  },
  {
    title: "Chat with logs",
    when: "2023",
    note: "hackaTUM: a RAG chatbot that finds system errors in logs and suggests fixes.",
    tags: ["Python", "LangChain", "React"],
  },
];

export type Study = {
  title: string;
  place: string;
  when: string;
};

export const education: Study[] = [
  { title: "Visiting Student Researcher", place: "University of Cambridge", when: "2025" },
  { title: "M.Sc. Informatics", place: "Technical University of Munich", when: "2022 – 2025" },
  { title: "B.Sc. Computer Science", place: "Jacobs University Bremen", when: "2019 – 2022" },
];
