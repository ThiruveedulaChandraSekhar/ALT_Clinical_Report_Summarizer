from django.urls import path
from .views import summarize_clinical_report

urlpatterns = [
    path('api/summarize/', summarize_clinical_report, name='summarize_clinical_report'),
]
