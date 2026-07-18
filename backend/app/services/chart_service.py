import numpy as np
import pandas as pd


class ChartService:
    """
    Generates visualization-ready chart data for the frontend.

    Goals:
    - Intelligent column selection
    - Production-safe JSON output
    - Handles missing values gracefully
    - Avoids NaN/Infinity serialization issues
    """

    @staticmethod
    def generate(df: pd.DataFrame):

        charts = {}

        # =====================================================
        # CATEGORY DISTRIBUTION
        # =====================================================

        categorical_columns = df.select_dtypes(
            include=["object", "category"]
        ).columns.tolist()

        best_category_column = None

        for column in categorical_columns:

            non_null_count = max(df[column].count(), 1)

            unique_ratio = (
                df[column].nunique(dropna=True)
                / non_null_count
            )

            # Ignore free-text / ID-like columns
            if unique_ratio > 0.60:
                continue

            best_category_column = column
            break

        # Fallback
        if best_category_column is None and categorical_columns:
            best_category_column = categorical_columns[0]

        if best_category_column:

            counts = (
                df[best_category_column]
                .fillna("Unknown")
                .astype(str)
                .value_counts()
                .head(10)
            )

            charts["category_distribution"] = {
                "column": best_category_column,
                "labels": counts.index.tolist(),
                "values": counts.values.astype(int).tolist()
            }

        # =====================================================
        # NUMERIC DISTRIBUTION
        # =====================================================

        numeric_columns = df.select_dtypes(
            include=np.number
        ).columns.tolist()

        preferred_numeric = None

        preferred_keywords = [
            "revenue",
            "sales",
            "profit",
            "amount",
            "price",
            "score",
            "rating",
            "age",
            "value",
            "cost",
            "income",
            "quantity",
            "total"
        ]

        ignored_keywords = [
            "id",
            "index",
            "serial",
            "sr no",
            "sr_no",
            "s.no"
        ]

        # Business-first selection
        for column in numeric_columns:

            lower = column.lower()

            if any(keyword in lower for keyword in preferred_keywords):
                preferred_numeric = column
                break

        # Ignore ID-like columns
        if preferred_numeric is None:

            for column in numeric_columns:

                lower = column.lower()

                if any(keyword in lower for keyword in ignored_keywords):
                    continue

                preferred_numeric = column
                break

        # Final fallback
        if preferred_numeric is None and numeric_columns:
            preferred_numeric = numeric_columns[0]

        if preferred_numeric:

            values = (
                df[preferred_numeric]
                .replace([np.inf, -np.inf], np.nan)
                .dropna()
                .astype(float)
                .tolist()
            )

            charts["numeric_distribution"] = {
                "column": preferred_numeric,
                "values": values
            }

        # =====================================================
        # CORRELATION MATRIX
        # =====================================================

        if len(numeric_columns) >= 2:

            corr = (
                df[numeric_columns]
                .replace([np.inf, -np.inf], np.nan)
                .corr(numeric_only=True)
            )

            # Make JSON-safe
            corr = (
                corr
                .replace([np.inf, -np.inf], np.nan)
                .fillna(0)
                .round(2)
            )

            charts["correlation_matrix"] = {
                "columns": corr.columns.tolist(),
                "matrix": corr.values.tolist()
            }

        return charts