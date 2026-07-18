import pandas as pd


class ProfileEngine:
    """
    Builds a comprehensive profile of the dataset.

    Responsibilities
    ----------------
    • Dataset overview
    • Column profiling
    • Data type analysis
    • Missing value analysis

    This engine does NOT perform statistical analysis.
    """

    @staticmethod
    def build(df: pd.DataFrame) -> dict:
        """
        Generate a structured profile of the dataset.
        """

        total_rows = len(df)
        total_columns = len(df.columns)

        numeric_columns = 0
        categorical_columns = 0
        datetime_columns = 0
        text_columns = 0

        schema = []

        for column in df.columns:

            dtype = str(df[column].dtype)

            missing = int(df[column].isna().sum())

            missing_percentage = (
                round(
                    (missing / total_rows) * 100,
                    2,
                )
                if total_rows > 0
                else 0
            )

            if pd.api.types.is_numeric_dtype(df[column]):
                numeric_columns += 1

            elif pd.api.types.is_datetime64_any_dtype(df[column]):
                datetime_columns += 1

            elif pd.api.types.is_string_dtype(df[column]):
                text_columns += 1

            else:
                categorical_columns += 1

            schema.append(
                {
                    "name": column,
                    "type": dtype,
                    "missing": missing,
                    "missing_percentage": missing_percentage,
                }
            )

        profile = {
            "dataset": {
                "rows": total_rows,
                "columns": total_columns,
                "numeric_columns": numeric_columns,
                "categorical_columns": categorical_columns,
                "datetime_columns": datetime_columns,
                "text_columns": text_columns,
            },
            "schema": schema,
        }

        return profile