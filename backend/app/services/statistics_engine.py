import pandas as pd


class StatisticsEngine:
    """
    Computes descriptive statistics for every numeric column.

    Responsibilities
    ----------------
    • Mean
    • Median
    • Minimum
    • Maximum
    • Standard Deviation
    • Variance
    • Range
    • Missing values

    This engine ONLY analyzes numeric columns.
    """

    @staticmethod
    def build(df: pd.DataFrame) -> list[dict]:
        """
        Generate statistical summaries for all numeric columns.
        """

        statistics = []

        numeric_columns = df.select_dtypes(
            include="number"
        ).columns

        total_rows = len(df)

        for column in numeric_columns:

            series = df[column]

            missing = int(series.isna().sum())

            missing_percentage = (
                round(
                    (missing / total_rows) * 100,
                    2,
                )
                if total_rows > 0
                else 0
            )

            minimum = series.min()
            maximum = series.max()

            statistics.append(
                {
                    "column": column,
                    "dtype": str(series.dtype),

                    "count": int(series.count()),

                    "missing": missing,
                    "missing_percentage": missing_percentage,

                    "mean": round(float(series.mean()), 2),

                    "median": round(float(series.median()), 2),

                    "minimum": round(float(minimum), 2),

                    "maximum": round(float(maximum), 2),

                    "range": round(
                        float(maximum - minimum),
                        2,
                    ),

                    "standard_deviation": round(
                        float(series.std()),
                        2,
                    ),

                    "variance": round(
                        float(series.var()),
                        2,
                    ),
                }
            )

        return statistics