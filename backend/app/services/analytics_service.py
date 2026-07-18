import numpy as np
import pandas as pd

from app.services.ai_insight_service import AIInsightService
from app.services.chart_service import ChartService
from app.services.health_engine import HealthEngine
from app.services.profile_engine import ProfileEngine
from app.services.statistics_engine import StatisticsEngine


class AnalyticsService:
    """
    Central orchestration service responsible for generating
    analytics from an uploaded dataset.

    Responsibilities
    ----------------
    • Dataset metadata
    • Dataset preview
    • Dataset profile
    • Statistical analysis
    • Health assessment
    • Charts
    • AI executive insights
    """

    @staticmethod
    def analyze(df: pd.DataFrame):

        # -----------------------------------
        # Dataset Metadata
        # -----------------------------------

        metadata = {
            "rows": int(df.shape[0]),
            "columns": int(df.shape[1]),
            "missing_values": int(df.isna().sum().sum()),
            "duplicate_rows": int(df.duplicated().sum()),
        }

        # -----------------------------------
        # Dataset Preview
        # -----------------------------------

        preview = (
            df.head(10)
            .replace({np.nan: None})
            .to_dict(orient="records")
        )

        # -----------------------------------
        # Dataset Profile
        # -----------------------------------

        profile = ProfileEngine.build(df)

        # -----------------------------------
        # Statistics
        # -----------------------------------

        statistics = StatisticsEngine.build(df)

        # -----------------------------------
        # Health Assessment
        # -----------------------------------

        health = HealthEngine.build(df)

        # -----------------------------------
        # Backward Compatibility
        # -----------------------------------

        column_info = profile["schema"]

        summary = {}

        for column in statistics:
            summary[column["column"]] = {
                "mean": column["mean"],
                "min": column["minimum"],
                "max": column["maximum"],
                "std": column["standard_deviation"],
            }

        # -----------------------------------
        # Charts
        # -----------------------------------

        charts = ChartService.generate(df)

        # -----------------------------------
        # AI Insights
        # -----------------------------------

        ai_service = AIInsightService()

        insights = ai_service.generate(
            {
                "metadata": metadata,
                "profile": profile,
                "statistics": statistics,
                "health": health,
                "summary": summary,
                "column_info": column_info,
            }
        )

        # -----------------------------------
        # Final Response
        # -----------------------------------

        return {
            "metadata": metadata,
            "preview": preview,

            # Legacy fields
            "column_info": column_info,
            "summary": summary,

            # New enterprise fields
            "profile": profile,
            "statistics": statistics,
            "health": health,

            "charts": charts,
            "kpis": {
                **metadata,
                "health_score": health["health_score"],
                "quality_grade": health["quality_grade"],
                "confidence_score": health["confidence_score"],
            },

            "insights": insights.model_dump(),
        }