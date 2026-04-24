from django.urls import path
from .views import daily_report_view

urlpatterns = [
    path("daily/", daily_report_view, name="daily-report"),
]
