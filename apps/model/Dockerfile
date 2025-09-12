# Base image with vLLM and CPU runtime
FROM vllm/vllm-openai:latest-cpu

# Set working directory
WORKDIR /app

# Copy entrypoint script (we’ll add next)
COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

# Expose vLLM API port
EXPOSE 8000

# Run entrypoint
CMD ["/app/start.sh"]
