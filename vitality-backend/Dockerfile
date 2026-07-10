FROM python:3.12-slim

# Boas práticas: sem .pyc e logs sem buffer.
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /code

# Instala dependências primeiro para aproveitar o cache de layers.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copia o código da aplicação.
COPY app ./app

# Diretório do volume persistente (banco SQLite).
RUN mkdir -p /data
ENV DATABASE_URL=sqlite:////data/vitality.db

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
