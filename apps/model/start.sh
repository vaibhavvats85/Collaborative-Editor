#!/bin/bash
set -e

# Default to llama 3.2–1B Instruct, you can change if needed
MODEL="meta-llama/Llama-3.2-1B-Instruct"

# Start vLLM OpenAI server
python3 -m vllm.entrypoints.openai.api_server \
  --model $MODEL \
  --port 8000 \
  --host 0.0.0.0 \
  --max-model-len 2048
