from django.urls import path
from .views import context_view, summary_view

urlpatterns = [
    path("context/", context_view, name="context"),
    path("summary/", summary_view, name="summary"),
]
