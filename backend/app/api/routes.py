import io

from fastapi import APIRouter, File, HTTPException, Request, UploadFile

from fastapi import APIRouter, HTTPException, Request

from app.schemas.summary import (
    CompareResponse, HealthResponse, SummarizeRequest, SummaryResult,
)

router = APIRouter(prefix="/api")


@router.get("/health", response_model=HealthResponse)
def health(request: Request):
    state = request.app.state
    return HealthResponse(
        status="ok",
        transformer_loaded=getattr(state, "transformer", None) is not None,
        traditional_loaded=getattr(state, "traditional", None) is not None,
    )


@router.post("/summarize/traditional", response_model=SummaryResult)
def summarize_traditional(body: SummarizeRequest, request: Request):
    try:
        return request.app.state.traditional.summarize(body.text, body.num_sentences)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Traditional summarization failed: {e}")


@router.post("/summarize/transformer", response_model=SummaryResult)
def summarize_transformer(body: SummarizeRequest, request: Request):
    try:
        return request.app.state.transformer.summarize(body.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Transformer summarization failed: {e}")


@router.post("/summarize/compare", response_model=CompareResponse)
def summarize_compare(body: SummarizeRequest, request: Request):
    try:
        trad = request.app.state.traditional.summarize(body.text, body.num_sentences)
        tf = request.app.state.transformer.summarize(body.text)
        return CompareResponse(traditional=trad, transformer=tf)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Comparison failed: {e}")

@router.post("/extract")
async def extract_text(file: UploadFile = File(...)):
    name = (file.filename or "").lower()
    data = await file.read()
    if len(data) > 10 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="File too large (max 10 MB).")

    try:
        if name.endswith(".pdf"):
            from pypdf import PdfReader
            reader = PdfReader(io.BytesIO(data))
            text = "\n".join((page.extract_text() or "") for page in reader.pages)
        elif name.endswith(".docx"):
            from docx import Document
            doc = Document(io.BytesIO(data))
            text = "\n".join(p.text for p in doc.paragraphs)
        elif name.endswith(".txt"):
            text = data.decode("utf-8", errors="ignore")
        else:
            raise HTTPException(status_code=400, detail="Unsupported file type. Use PDF, DOCX or TXT.")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Could not read the file: {e}")

    text = " ".join(text.split())
    if not text:
        raise HTTPException(status_code=400, detail="No text found. Scanned PDFs are not supported.")
    return {"text": text, "words": len(text.split())}