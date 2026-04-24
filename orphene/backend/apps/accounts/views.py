from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def profile_view(request):
    return Response(
        {
            "project": "Orphene",
            "message": "Role-based profile endpoint placeholder for submission architecture.",
        }
    )
