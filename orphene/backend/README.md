# Orphene Backend (Django + PostgreSQL)

This backend folder models the API architecture used by Orphene:

- `apps/accounts` - auth/profile role-facing API placeholders
- `apps/monitoring` - context/summary endpoints for heatmap and metrics
- `apps/reporting` - daily summary report API placeholder

## Environment Variables

- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_HOST`
- `POSTGRES_PORT`

## Reference Commands

- `pip install -r requirements.txt`
- `python manage.py migrate`
- `python manage.py runserver`
