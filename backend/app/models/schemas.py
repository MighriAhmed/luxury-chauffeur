from datetime import date, datetime, time
from enum import Enum
from typing import Annotated

from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator


class ServiceType(str, Enum):
    airport_transportation = "airport_transportation"
    experiential_tours = "experiential_tours"
    nationwide_transportation = "nationwide_transportation"
    special_events = "special_events"
    corporate_travel = "corporate_travel"
    chauffeur_service = "chauffeur_service"
    bus_rental = "bus_rental"
    wheelchair_accessible = "wheelchair_accessible"
    group_bus_transfers = "group_bus_transfers"


class TransferType(str, Enum):
    one_way = "one_way"
    round_trip = "round_trip"


class BookingCreate(BaseModel):
    first_name: Annotated[str, Field(min_length=1, max_length=100)]
    last_name: Annotated[str, Field(min_length=1, max_length=100)]
    email: EmailStr
    phone: Annotated[str, Field(min_length=5, max_length=30)]
    service_type: ServiceType
    transfer_type: TransferType = TransferType.one_way
    pickup_location: Annotated[str, Field(min_length=2, max_length=300)]
    dropoff_location: Annotated[str, Field(min_length=2, max_length=300)]
    return_pickup_location: Annotated[str | None, Field(max_length=300)] = None
    return_dropoff_location: Annotated[str | None, Field(max_length=300)] = None
    pickup_date: date
    pickup_time: time
    passengers: Annotated[int, Field(ge=1, le=52)] = 1
    notes: Annotated[str | None, Field(max_length=2000)] = None

    @field_validator("pickup_date")
    @classmethod
    def pickup_date_not_past(cls, v: date) -> date:
        if v < date.today():
            raise ValueError("Pickup date cannot be in the past")
        return v

    @model_validator(mode="after")
    def validate_return_journey(self) -> "BookingCreate":
        if self.transfer_type == TransferType.round_trip:
            if not self.return_pickup_location or len(self.return_pickup_location.strip()) < 2:
                raise ValueError("Return pickup location is required for round-trip bookings")
            if not self.return_dropoff_location or len(self.return_dropoff_location.strip()) < 2:
                raise ValueError("Return drop-off location is required for round-trip bookings")
        else:
            self.return_pickup_location = None
            self.return_dropoff_location = None
        return self


class BookingResponse(BaseModel):
    id: str
    message: str
    created_at: datetime


class ContactCreate(BaseModel):
    name: Annotated[str, Field(min_length=1, max_length=150)]
    email: EmailStr
    subject: Annotated[str, Field(min_length=1, max_length=200)]
    message: Annotated[str, Field(min_length=10, max_length=5000)]


class ContactResponse(BaseModel):
    id: str
    message: str
    created_at: datetime


class HealthResponse(BaseModel):
    status: str
    database: str
