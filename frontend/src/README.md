## Integração com a API

Crie a configuração local:

```powershell
Copy-Item .env.example .env
```

A variável utilizada é:

```env
VITE_API_URL=http://localhost:8000
```

Para testar a integração, execute o backend:

```powershell
cd ..\backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn app.main:app --reload
```

Em outro terminal, execute o frontend:

```powershell
cd ..\frontend
npm run dev
```

A interface deve apresentar o estado da conexão com a API.
