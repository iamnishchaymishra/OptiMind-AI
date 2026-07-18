import pandas as pd
from fastapi import UploadFile


class FileService:

    ALLOWED_EXTENSIONS = [".csv", ".xlsx", ".xls"]

    @staticmethod
    async def read_file(file: UploadFile) -> pd.DataFrame:

        filename = file.filename.lower()

        if filename.endswith(".csv"):

            return pd.read_csv(file.file)

        elif filename.endswith((".xlsx", ".xls")):

            return pd.read_excel(file.file)

        raise ValueError(
            "Unsupported file format. Please upload a CSV or Excel file."
        )