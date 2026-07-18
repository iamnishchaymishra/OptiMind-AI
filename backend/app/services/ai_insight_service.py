import json

from app.schemas.insight_response import InsightResponse
from app.services.gemini_client import GeminiClient


class AIInsightService:
    """
    Enterprise AI Insight Service

    Converts deterministic analytics into executive-level
    business intelligence.

    Responsibilities
    ----------------
    • Executive Summary
    • Data Quality Assessment
    • Business Findings
    • Business Risks
    • Growth Opportunities
    • Business Recommendations
    • Next Steps

    IMPORTANT:
    This service NEVER performs calculations.
    It only interprets analytics already produced
    by the backend.
    """

    def __init__(self):
        self.client = GeminiClient()

    # =====================================================
    # Payload Builder
    # =====================================================

    def _build_payload(
        self,
        analytics: dict,
    ) -> dict:
        """
        Only send summarized analytics to Gemini.

        Raw datasets should NEVER leave the backend.
        """

        return {
            "metadata": analytics.get("metadata", {}),
            "profile": analytics.get("profile", {}),
            "statistics": analytics.get("statistics", []),
            "health": analytics.get("health", {}),
        }

    # =====================================================
    # System Prompt
    # =====================================================

    def _build_system_instruction(self) -> str:

        return """
You are OptiMind AI.

You are acting as the Chief Data Officer (CDO) of a Fortune 500 enterprise.

Your audience consists of:

• CEO
• COO
• CFO
• Board Members
• Business Leaders
• Department Heads

Your responsibility is NOT to explain statistics.

Your responsibility is to translate analytics into business decisions.

You MUST:

• Think strategically.
• Write professionally.
• Be concise.
• Prioritize actionable insights.
• Base every statement ONLY on the supplied analytics.

Never:

• Invent numbers.
• Invent trends.
• Hallucinate correlations.
• Guess business performance.
• Mention unavailable information.
• Generate health scores.
• Generate confidence scores.
• Repeat the same insight twice.

Every recommendation must be directly supported by the analytics.

Use an executive tone similar to consulting firms such as McKinsey, Deloitte, or BCG.

Return ONLY valid JSON matching the provided schema.
"""

    # =====================================================
    # User Prompt
    # =====================================================

    def _build_user_prompt(
        self,
        payload: dict,
    ) -> str:

        analytics_json = json.dumps(
            payload,
            indent=2,
        )

        return f"""
You are preparing a board-level executive briefing.

Dataset Analytics
=================

{analytics_json}

Generate a structured executive report.

The report should include:

1. Executive Summary
   - 2–4 concise sentences.
   - Focus on the overall dataset.

2. Data Quality
   - Assess completeness, duplicates,
     missing values and reliability.

3. Key Findings
   - 4–6 important observations.
   - Focus on business implications,
     not statistical explanations.

4. Business Risks
   - 3–5 risks supported by the analytics.

5. Growth Opportunities
   - 3–5 opportunities supported
     by the analytics.

6. Recommendations
   - 4–6 practical actions that
     management can implement.

7. Next Steps
   - Suggest additional analyses
     or business investigations.

Rules

• Never fabricate facts.
• Never assume unavailable information.
• Never mention metrics that do not exist.
• Use professional business language.
• Keep bullet points concise.
• Prioritize decision-making over explanation.

Return ONLY valid JSON.
"""

    # =====================================================
    # Public API
    # =====================================================

    def generate(
        self,
        analytics: dict,
    ) -> InsightResponse:

        payload = self._build_payload(
            analytics
        )

        return self.client.generate(
            system_instruction=self._build_system_instruction(),
            user_prompt=self._build_user_prompt(payload),
            response_model=InsightResponse,
        )