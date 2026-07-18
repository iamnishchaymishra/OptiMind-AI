import os

from google import genai
from google.genai import types
from pydantic import BaseModel

from app.services.generation_metadata import GenerationMetadata


class GeminiClient:
    """
    Enterprise Gemini client responsible for all LLM interactions.

    Responsibilities
    ----------------
    • Configure Gemini
    • Execute prompts
    • Validate structured responses
    • Track generation metadata
    • Handle API failures

    The rest of the application should never call Gemini directly.
    """

    MODEL_NAME = "gemini-2.5-flash"
    TEMPERATURE = 0.3

    def __init__(self):

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise RuntimeError(
                "GEMINI_API_KEY environment variable is missing."
            )

        self.client = genai.Client(api_key=api_key)

    def generate(
        self,
        system_instruction: str,
        user_prompt: str,
        response_model: type[BaseModel],
    ) -> BaseModel:
        """
        Generate a structured response using Gemini.

        Parameters
        ----------
        system_instruction
            System prompt defining model behaviour.

        user_prompt
            User prompt containing analytics.

        response_model
            Pydantic model used for structured parsing.
        """

        start_time = GenerationMetadata.start_timer()

        try:

            response = self.client.models.generate_content(
                model=self.MODEL_NAME,
                contents=user_prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=self.TEMPERATURE,
                    response_mime_type="application/json",
                    response_schema=response_model,
                ),
            )

            metadata = GenerationMetadata.build(start_time)

            # Future logging hook
            # logger.info(metadata)

            parsed = response.parsed

            if parsed is None:
                raise RuntimeError(
                    "Gemini returned an empty structured response."
                )

            return parsed

        except Exception as exc:

            raise RuntimeError(
                f"Gemini generation failed: {exc}"
            ) from exc