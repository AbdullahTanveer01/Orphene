from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def context_view(request):
    return Response(
        {
            "users": [{"id": 1, "name": "Demo Patient"}],
            "kpi_total_patients": 1,
            "kpi_alerts_24h": 3,
            "kpi_comments_24h": 2,
        }
    )


@api_view(["GET"])
def summary_view(request):
    return Response(
        {
            "heatmap": [[1200 for _ in range(32)] for _ in range(32)],
            "ppi_series": [{"t": "2026-04-24T08:00:00Z", "v": 1400}],
            "contact_series": [{"t": "2026-04-24T08:00:00Z", "v": 24}],
            "risk_series": [{"t": "2026-04-24T08:00:00Z", "v": 52}],
            "alerts": [{"severity": "MEDIUM", "message": "Sustained load detected."}],
            "kpis": {"latest_ppi": 1400, "latest_contact": 24, "avg_ppi": 1400, "posture_stability_score": 74},
        }
    )
