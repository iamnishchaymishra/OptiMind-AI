import logging
import traceback

from fastapi import APIRouter, UploadFile, File, HTTPException

from app.services.file_service import FileService
from app.services.analytics_service import AnalyticsService
from app.utils.json_sanitizer import sanitize_for_json

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/upload",
    tags=["Upload"]
)


@router.post("/")
async def upload_dataset(file: UploadFile = File(...)):
    """
    Upload a dataset and generate complete analytics.
    """

    try:
        # Read uploaded dataset
        df = await FileService.read_file(file)

        # Generate analytics
        analytics = AnalyticsService.analyze(df)

        response = {
            "success": True,
            "filename": file.filename,
            "analytics": analytics
        }

        # Ensure response is JSON-safe
        return sanitize_for_json(response)

    except HTTPException:
        # Preserve HTTPExceptions raised by services
        raise

    except Exception as e:
        logger.exception("Dataset processing failed.")
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail={
                "message": "Failed to process dataset.",
                "error": str(e)
            }
        )