import os
import docker

docker_client = docker.from_env()

def run_runtime_container(conversation_id):
    image = "docker.all-hands.dev/all-hands-ai/runtime:0.40-nikolaik"
    container_name = f"openhands-runtime-{conversation_id}"
    
    docker_client.containers.run(
        image=image,
        name=container_name,
        environment={
            "OPENAI_API_KEY": os.environ.get("OPENAI_API_KEY", ""),
            "SESSION_SECRET": os.environ.get("SESSION_SECRET", "default"),
            "USE_DOCKER": "1",
            "PYTHONUNBUFFERED": "1"
        },
        detach=True,
        remove=True,
        tty=True
    )
