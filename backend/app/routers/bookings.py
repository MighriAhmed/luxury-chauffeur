from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, status
from pymongo.errors import PyMongoError

from app.database import get_database
from app.models.schemas import BookingCreate, BookingResponse
from app.services.email import booking_email_html, send_email

router = APIRouter(prefix="/bookings", tags=["bookings"])


@router.post("", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
async def create_booking(payload: BookingCreate) -> BookingResponse:
    doc = payload.model_dump()
    doc["pickup_date"] = doc["pickup_date"].isoformat()
    doc["pickup_time"] = doc["pickup_time"].isoformat()
    doc["created_at"] = datetime.now(timezone.utc)
    doc["status"] = "pending"

    try:
        db = get_database()
        result = await db.bookings.insert_one(doc)
    except PyMongoError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database unavailable. Please try again later.",
        ) from exc

    await send_email(
        subject=f"New Booking: {payload.first_name} {payload.last_name}",
        html_body=booking_email_html(doc),
        reply_to=str(payload.email),
    )

    return BookingResponse(
        id=str(result.inserted_id),
        message="Booking request received successfully.",
        created_at=doc["created_at"],
    )
