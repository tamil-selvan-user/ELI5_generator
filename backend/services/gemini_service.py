import google.generativeai as genai
from core.config import settings
import json
import logging

logger = logging.getLogger(__name__)

genai.configure(api_key=settings.GEMINI_API_KEY)

# Use system instructions to strictly enforce JSON output
generation_config = genai.types.GenerationConfig(
    temperature=0.7,
    # response_mime_type="application/json" # Available in newer versions
)

async def generate_explanation(topic: str, difficulty: str) -> dict:
    if not settings.GEMINI_API_KEY:
        logger.warning("GEMINI_API_KEY not set. Returning dummy data.")
        return {
            "explanation": f"This is a dummy explanation for {topic}.",
            "step_by_step": ["Step 1", "Step 2"],
            "analogy": f"Think of {topic} like a dummy analogy.",
            "key_points": ["Point 1", "Point 2"],
            "code_example": "print('dummy')",
            "code_explanation": "This is a dummy code block."
        }

    # Prepare prompt
    prompt = f"""
    You are an expert teacher. Explain the concept of "{topic}" to a student whose level is "{difficulty}".
    Provide the response strictly as a JSON object matching this schema:
    {{
        "explanation": "A high-level explanation suitable for the difficulty.",
        "step_by_step": ["Step 1", "Step 2", ...],
        "analogy": "A real-life analogy.",
        "key_points": ["Key point 1", "Key point 2"],
        "code_example": "Code snippet if programming-related, otherwise null",
        "code_explanation": "Explanation of the code snippet, if any"
    }}

    Return ONLY the JSON. No markdown formatting, no code blocks like ```json.
    """

    try:
        model = genai.GenerativeModel("gemini-2.5-flash", generation_config=generation_config)
        response = await model.generate_content_async(prompt)
        text = response.text.strip()
        
        # Clean up markdown if the model hallucinates it
        if text.startswith("```json"):
            text = text[7:]
        if text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
            
        result = json.loads(text)
        return result
    except Exception as e:
        logger.error(f"Error generating explanation: {e}")
        raise ValueError(f"Failed to generate explanation: {str(e)}")
