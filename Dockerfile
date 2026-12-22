FROM python:3.12-slim

WORKDIR /app

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

COPY requirements.txt .
RUN pip install --no-cache-dir --retries 10 --default-timeout=120 -r requirements.txt

COPY app ./app
COPY data ./data
COPY main.py .

EXPOSE 8000

# Render/Railway set $PORT; locally it falls back to 8000
CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"]
