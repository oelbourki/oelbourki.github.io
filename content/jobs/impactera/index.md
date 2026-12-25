---
date: '2025-02-01'
title: 'AI Engineer'
company: 'Impactera'
location: 'Paris, France (Remote)'
range: 'Feb 2025 to Feb 2026'
summary: 'A team of agents that gathers data, reads documents and drafts reports for financial consultants.'
result: 'Half a day to 30 minutes'
context: 'to produce a client report'
url: 'https://impactera.com/'
---

- Architected a supervisor-based multi-agent platform (LangGraph, 6 subagents, FastAPI, Docker) spanning document RAG, live API/NL-to-SQL access, web research, and report generation, cutting report generation from half a day to 30 minutes.
- Built a self-correcting RAG pipeline (Qdrant) with semantic chunking, relevance grading, hallucination checks, and source attribution for audit-ready answers, with auto-fallback on failed validation; shaped by CEO and finance-consultant needs.
- Engineered multi-LLM routing (OpenAI, Anthropic, Gemini, Groq, Bedrock) with automatic fallback and async checkpointing, removing single-provider dependency and rate-limit-driven downtime.
- Built a nested API-orchestration agent that constructs tool-calling agents at runtime from OpenAPI specs (Tagetik CPM, client systems) with OAuth-secured access.
