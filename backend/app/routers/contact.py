from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, status
from pymongo.errors import PyMongoError

from app.database import get_database
from app.models.schemas import ContactCreate, ContactResponse
from app.services.email import contact_email_html, send_email

router = APIRouter(prefix="/contact", tags=["contact"])


@router.post("", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
async def create_contact(payload: ContactCreate) -> ContactResponse:
    doc = payload.model_dump()
    doc["created_at"] = datetime.now(timezone.utc)
    doc["status"] = "new"

    try:
        db = get_database()
        result = await db.contacts.insert_one(doc)
    except PyMongoError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database unavailable. Please try again later.",
        ) from exc

    await send_email(
        subject=f"Contact: {payload.subject}",
        html_body=contact_email_html(doc),
        reply_to=str(payload.email),
    )

    return ContactResponse(
        id=str(result.inserted_id),
        message="Message sent successfully.",
        created_at=doc["created_at"],
    )
