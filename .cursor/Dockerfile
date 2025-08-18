# Use Ubuntu as the base image for background agents
FROM ubuntu:22.04

# Set environment variables to avoid interactive prompts
ENV DEBIAN_FRONTEND=noninteractive
ENV TZ=UTC

# Update package list and install essential development tools
RUN apt-get update && apt-get install -y \
    curl \
    wget \
    git \
    vim \
    nano \
    build-essential \
    python3 \
    python3-pip \
    ca-certificates \
    gnupg \
    lsb-release \
    jq \
    unzip \
    zip \
    software-properties-common \
    apt-transport-https \
    && rm -rf /var/lib/apt/lists/*

# Install Node.js 22.x (Latest LTS)
RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs

# Install Docker CLI (for Docker-in-Docker support)
RUN curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg \
    && echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null \
    && apt-get update \
    && apt-get install -y docker-ce-cli \
    && rm -rf /var/lib/apt/lists/*

# Install PostgreSQL client tools
RUN apt-get update && apt-get install -y postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Create a non-root user for development
RUN useradd -m -s /bin/bash ubuntu

# Add user to docker group (for Docker-in-Docker)
RUN usermod -aG docker ubuntu

# Set the working directory to the user's home directory
WORKDIR /home/ubuntu

# Change ownership of the working directory to the user
RUN chown -R ubuntu:ubuntu /home/ubuntu

# Switch to the non-root user
USER ubuntu

# Set default shell
SHELL ["/bin/bash", "-c"]

# Install common development tools via npm/pip
RUN npm install -g yarn typescript ts-node nodemon @types/node

# Set up Python virtual environment
RUN python3 -m pip install --user virtualenv

# Add user's local bin to PATH
ENV PATH="/home/ubuntu/.local/bin:$PATH"

# Default command
CMD ["/bin/bash"]
