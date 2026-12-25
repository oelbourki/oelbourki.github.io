---
date: '2025-02-01'
title: 'AI Engineer'
company: 'Impactera'
location: 'Paris, France (Remote)'
range: 'Feb 2025 – Feb 2026'
summary: 'A team of agents that gathers data, reads documents and drafts reports for financial consultants.'
result: 'Half a day to 30 min'
context: 'per client report'
url: 'https://impactera.com/'
fr:
  title: "Ingénieur IA"
  range: "Févr. 2025 – févr. 2026"
  summary: "Une équipe d’agents qui collecte les données, lit les documents et rédige des rapports pour des consultants financiers."
  result: "D’une demi-journée à 30 min"
  context: "par rapport client"
  details:
    - "Architecture d’une plateforme multi-agents supervisée (LangGraph, 6 sous-agents, FastAPI, Docker) : RAG documentaire, accès API et NL-to-SQL, recherche web et génération de rapports, ramenée d’une demi-journée à 30 minutes."
    - "Pipeline RAG auto-correctif (Qdrant) : découpage sémantique, évaluation de la pertinence, contrôle des hallucinations et citation des sources, avec repli automatique si la validation échoue ; conçu avec le CEO et les consultants."
    - "Routage entre plusieurs LLM (OpenAI, Anthropic, Gemini, Groq, Bedrock) avec bascule automatique et sauvegarde asynchrone de l’état, pour ne plus dépendre d’un seul fournisseur."
    - "Agent d’orchestration qui construit à la volée des agents outillés à partir de spécifications OpenAPI (Tagetik CPM, systèmes clients), avec accès sécurisé par OAuth."
---

- Architected a supervisor-based multi-agent platform (LangGraph, 6 subagents, FastAPI, Docker) spanning document RAG, live API/NL-to-SQL access, web research, and report generation, cutting report generation from half a day to 30 minutes.
- Built a self-correcting RAG pipeline (Qdrant) with semantic chunking, relevance grading, hallucination checks, and source attribution for audit-ready answers, with auto-fallback on failed validation; shaped by CEO and finance-consultant needs.
- Engineered multi-LLM routing (OpenAI, Anthropic, Gemini, Groq, Bedrock) with automatic fallback and async checkpointing, removing single-provider dependency and rate-limit-driven downtime.
- Built a nested API-orchestration agent that constructs tool-calling agents at runtime from OpenAPI specs (Tagetik CPM, client systems) with OAuth-secured access.
