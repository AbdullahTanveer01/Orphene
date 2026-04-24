from django.db import models


class SensorFrame(models.Model):
    user_id = models.BigIntegerField()
    captured_at = models.DateTimeField()
    matrix_data = models.JSONField()


class Metric(models.Model):
    user_id = models.BigIntegerField()
    measured_at = models.DateTimeField()
    ppi = models.FloatField()
    contact_area_pct = models.FloatField()
    risk_score = models.FloatField(default=0)


class Alert(models.Model):
    severity = models.CharField(max_length=16)
    message = models.TextField()
    occurred_at = models.DateTimeField()
