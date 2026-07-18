import pandas as pd


class HealthEngine:
    """
    Computes deterministic data quality metrics.

    This engine evaluates dataset quality without using AI.

    Responsibilities
    ----------------
    • Health Score
    • Confidence Score
    • Quality Grade
    • Dataset Quality Metrics
    """

    @staticmethod
    def build(df: pd.DataFrame) -> dict:
        """
        Generate deterministic health metrics.
        """

        total_rows = len(df)
        total_columns = len(df.columns)

        total_cells = max(
            total_rows * total_columns,
            1,
        )

        missing_cells = int(
            df.isna().sum().sum()
        )

        duplicate_rows = int(
            df.duplicated().sum()
        )

        numeric_columns = len(
            df.select_dtypes(include="number").columns
        )

        # -------------------------------------
        # Completeness
        # -------------------------------------

        completeness = round(
            (
                (total_cells - missing_cells)
                / total_cells
            )
            * 100,
            2,
        )

        # -------------------------------------
        # Uniqueness
        # -------------------------------------

        uniqueness = round(
            (
                (total_rows - duplicate_rows)
                / max(total_rows, 1)
            )
            * 100,
            2,
        )

        # -------------------------------------
        # Schema Quality
        # -------------------------------------

        schema_quality = 100

        # -------------------------------------
        # Numeric Coverage
        # -------------------------------------

        numeric_coverage = round(
            (
                numeric_columns
                / max(total_columns, 1)
            )
            * 100,
            2,
        )

        # -------------------------------------
        # Health Score
        # -------------------------------------

        health_score = round(
            (
                completeness * 0.40
                + uniqueness * 0.20
                + schema_quality * 0.15
                + numeric_coverage * 0.15
                + 100 * 0.10
            ),
            0,
        )

        health_score = max(
            0,
            min(
                100,
                int(health_score),
            ),
        )

        # -------------------------------------
        # Confidence Score
        # -------------------------------------

        confidence_score = round(
            (
                completeness * 0.60
                + uniqueness * 0.40
            ),
            0,
        )

        confidence_score = max(
            0,
            min(
                100,
                int(confidence_score),
            ),
        )

        # -------------------------------------
        # Quality Grade
        # -------------------------------------

        if health_score >= 90:
            quality_grade = "A"

        elif health_score >= 80:
            quality_grade = "B"

        elif health_score >= 70:
            quality_grade = "C"

        elif health_score >= 60:
            quality_grade = "D"

        else:
            quality_grade = "F"

        return {
            "health_score": health_score,
            "confidence_score": confidence_score,
            "quality_grade": quality_grade,
            "metrics": {
                "completeness": completeness,
                "uniqueness": uniqueness,
                "schema_quality": schema_quality,
                "numeric_coverage": numeric_coverage,
            },
        }