from datetime import datetime, timezone
from time import perf_counter


class GenerationMetadata:
    """
    Utility for tracking AI generation metadata.

    Responsibilities
    ----------------
    • Measure response latency
    • Record generation timestamp
    • Store model information
    • Track prompt version
    """

    MODEL_NAME = "gemini-2.5-flash"
    PROMPT_VERSION = "1.0.0"

    @staticmethod
    def start_timer() -> float:
        """
        Returns a high-precision timestamp used
        to measure generation latency.
        """
        return perf_counter()

    @staticmethod
    def build(start_time: float) -> dict:
        """
        Builds metadata after AI generation completes.
        """

        latency_ms = round(
            (perf_counter() - start_time) * 1000,
            2,
        )

        return {
            "model": GenerationMetadata.MODEL_NAME,
            "prompt_version": GenerationMetadata.PROMPT_VERSION,
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "latency_ms": latency_ms,
        }