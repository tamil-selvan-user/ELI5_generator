import httpx
from core.config import settings
import logging

logger = logging.getLogger(__name__)

async def generate_diagram(topic: str, explanation: str) -> str:
    """
    Calls Nano Banana API to generate a diagram based on the topic.
    Returns the diagram URL.
    """
    if not settings.NANOBANANA_API_KEY:
        logger.warning("NANOBANANA_API_KEY not set. Returning dummy diagram URL.")
        # Return a dummy placeholder image
        return f"https://via.placeholder.com/600x400.png?text=Diagram+for+{topic.replace(' ', '+')}"

    # Note: Replace this placeholder implementation with the actual Nano Banana API specs
    # For now, it's a simulated POST request
    api_url = "https://api.nanobanana.com/v1/generate"
    headers = {
        "Authorization": f"Bearer {settings.NANOBANANA_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "prompt": f"Create an educational diagram for {topic}. Context: {explanation[:200]}"
    }

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(api_url, json=payload, headers=headers)
            response.raise_for_status()
            data = response.json()
            return data.get("image_url", "")
    except Exception as e:
        logger.error(f"Error generating diagram: {e}")
        # Fallback to dummy
        return f"https://via.placeholder.com/600x400.png?text=Error+Generating+Diagram"
