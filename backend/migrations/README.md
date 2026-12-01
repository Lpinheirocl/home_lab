# Migrations

Run from `backend/`:

```bash
alembic upgrade head
```

The database URL is configured through `HSM_DATABASE_URL`. The API does not run migrations automatically.
