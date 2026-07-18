import math
from datetime import date, datetime
from decimal import Decimal
from uuid import UUID

import numpy as np
import pandas as pd


def sanitize_for_json(obj):
    """
    Recursively converts Python, NumPy and Pandas objects into
    JSON-safe native Python types.

    Handles:
    ----------
    • None
    • dict
    • list / tuple / set
    • NumPy integers
    • NumPy floats
    • NumPy booleans
    • Native float NaN / Infinity
    • Pandas NA / NaT
    • Pandas Timestamp
    • datetime / date
    • Decimal
    • UUID

    Returns
    -------
    JSON-serializable object.
    """

    # ----------------------------
    # Null values
    # ----------------------------

    if obj is None:
        return None

    # Pandas NA / NaT
    if obj is pd.NA or obj is pd.NaT:
        return None

    # ----------------------------
    # Dictionaries
    # ----------------------------

    if isinstance(obj, dict):
        return {
            str(key): sanitize_for_json(value)
            for key, value in obj.items()
        }

    # ----------------------------
    # Lists / Tuples / Sets
    # ----------------------------

    if isinstance(obj, (list, tuple, set)):
        return [
            sanitize_for_json(item)
            for item in obj
        ]

    # ----------------------------
    # NumPy Integer
    # ----------------------------

    if isinstance(obj, np.integer):
        return int(obj)

    # ----------------------------
    # NumPy Floating
    # ----------------------------

    if isinstance(obj, np.floating):

        value = float(obj)

        if math.isnan(value):
            return None

        if math.isinf(value):
            return None

        return value

    # ----------------------------
    # NumPy Boolean
    # ----------------------------

    if isinstance(obj, np.bool_):
        return bool(obj)

    # ----------------------------
    # Native Float
    # ----------------------------

    if isinstance(obj, float):

        if math.isnan(obj):
            return None

        if math.isinf(obj):
            return None

        return obj

    # ----------------------------
    # Decimal
    # ----------------------------

    if isinstance(obj, Decimal):
        return float(obj)

    # ----------------------------
    # UUID
    # ----------------------------

    if isinstance(obj, UUID):
        return str(obj)

    # ----------------------------
    # Pandas Timestamp
    # ----------------------------

    if isinstance(obj, pd.Timestamp):
        return obj.isoformat()

    # ----------------------------
    # datetime / date
    # ----------------------------

    if isinstance(obj, (datetime, date)):
        return obj.isoformat()

    # ----------------------------
    # NumPy Arrays
    # ----------------------------

    if isinstance(obj, np.ndarray):
        return [
            sanitize_for_json(item)
            for item in obj.tolist()
        ]

    # ----------------------------
    # Pandas Series
    # ----------------------------

    if isinstance(obj, pd.Series):
        return sanitize_for_json(obj.to_list())

    # ----------------------------
    # Pandas Index
    # ----------------------------

    if isinstance(obj, pd.Index):
        return sanitize_for_json(obj.tolist())

    # ----------------------------
    # Pandas DataFrame
    # ----------------------------

    if isinstance(obj, pd.DataFrame):
        return sanitize_for_json(
            obj.to_dict(orient="records")
        )

    # ----------------------------
    # Catch-all for objects with
    # __dict__ (future-proofing)
    # ----------------------------

    if hasattr(obj, "__dict__"):
        return sanitize_for_json(vars(obj))

    # ----------------------------
    # Primitive types
    # ----------------------------

    return obj