---
title: Disable model thinking in Ollama
date: 2026/12/10
tag: ollama, llm, cli
author: Corin
---

# Disable model thinking in Ollama

I am using Ollama to run the Qwen 3.8 model locally on my Mac to run simple translation commands on local documents.

For a translation task, the default "thinking" mode uses up processing time without much additional gain.

Ollama provides a command for disabling this: `/set nothink` (and `/set think` to re-enable.)

So I start a session with:

`$ ollama run qwen3.8:27b`, then `/set nothink`, then a translation prompt e.g. "Rewrite the following headline in French: [.....]"

Response time is notably faster, without change in quality.