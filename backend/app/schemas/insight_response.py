from pydantic import BaseModel, Field


class InsightResponse(BaseModel):
    """
    Structured AI Executive Report generated from deterministic analytics.

    The LLM must NEVER invent numerical metrics.
    It should only interpret the analytics produced by the backend.
    """

    executive_summary: str = Field(
        description="A concise executive overview of the dataset."
    )

    data_quality: str = Field(
        description="Assessment of dataset quality and reliability."
    )

    key_findings: list[str] = Field(
        description="Most important business insights derived from the analytics."
    )

    business_risks: list[str] = Field(
        description="Business risks or concerns supported by the analytics."
    )

    growth_opportunities: list[str] = Field(
        description="Potential opportunities for growth or optimization."
    )

    recommendations: list[str] = Field(
        description="Actionable recommendations for business stakeholders."
    )

    next_steps: list[str] = Field(
        description="Suggested follow-up analyses or actions."
    )