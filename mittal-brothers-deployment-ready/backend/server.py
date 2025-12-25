from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Contact Form Models
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    message: str
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# Quote Request Models
class QuoteCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    projectType: str
    location: str
    details: Optional[str] = ""

class Quote(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    projectType: str
    location: str
    details: str
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Contact Form Endpoints
@api_router.post("/contact")
async def submit_contact_form(contact_data: ContactCreate):
    try:
        contact = Contact(**contact_data.model_dump())
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = contact.model_dump()
        doc['createdAt'] = doc['createdAt'].isoformat()
        
        result = await db.contacts.insert_one(doc)
        
        if result.inserted_id:
            logger.info(f"Contact form submitted: {contact.name} - {contact.email}")
            return {
                "success": True,
                "message": "Contact form submitted successfully",
                "id": contact.id
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to save contact form")
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/contacts")
async def get_contacts():
    try:
        contacts = await db.contacts.find({}, {"_id": 0}).sort("createdAt", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for contact in contacts:
            if isinstance(contact['createdAt'], str):
                contact['createdAt'] = datetime.fromisoformat(contact['createdAt'])
        
        return {"contacts": contacts}
    except Exception as e:
        logger.error(f"Error fetching contacts: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


# Quote Request Endpoints
@api_router.post("/quote")
async def submit_quote_request(quote_data: QuoteCreate):
    try:
        quote = Quote(**quote_data.model_dump())
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = quote.model_dump()
        doc['createdAt'] = doc['createdAt'].isoformat()
        
        result = await db.quotes.insert_one(doc)
        
        if result.inserted_id:
            logger.info(f"Quote request submitted: {quote.name} - {quote.projectType}")
            return {
                "success": True,
                "message": "Quote request submitted successfully",
                "id": quote.id
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to save quote request")
    except Exception as e:
        logger.error(f"Error submitting quote request: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/quotes")
async def get_quotes():
    try:
        quotes = await db.quotes.find({}, {"_id": 0}).sort("createdAt", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for quote in quotes:
            if isinstance(quote['createdAt'], str):
                quote['createdAt'] = datetime.fromisoformat(quote['createdAt'])
        
        return {"quotes": quotes}
    except Exception as e:
        logger.error(f"Error fetching quotes: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()