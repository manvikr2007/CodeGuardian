from pydantic import BaseModel, Field


class AnalyzeRequest(BaseModel):
    """The JSON body the frontend sends to /analyze."""

    # Limit the size so someone can't send a huge file by accident.
    code: str = Field(..., max_length=100_000)