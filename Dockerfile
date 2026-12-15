FROM python:3.12-slim

WORKDIR /app

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

COPY requirements.txt .

RUN --mount=type=cache,target=/root/.cache/pip \
    pip install --retries 10 --default-timeout=120 \
    torch==2.14.1 --index-url https://download.pytorch.org/whl/cpu

RUN --mount=type=cache,target=/root/.cache/pip \
    pip install --retries 10 --default-timeout=120 -r requirements.txt

COPY app ./app
COPY data/raw ./data/raw
COPY main.py .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
