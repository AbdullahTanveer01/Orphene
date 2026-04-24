from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def daily_report_view(request):
    return Response(
        {
            "today_avg_ppi": 1488,
            "yesterday_avg_ppi": 1412,
            "today_avg_contact": 25,
            "yesterday_avg_contact": 22,
            "alerts_today": 4,
        }
    )
