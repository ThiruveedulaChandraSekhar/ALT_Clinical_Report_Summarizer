from django.contrib import admin
from django.urls import path, include  # include is used to reference app urls

urlpatterns = [
    path('admin/', admin.site.urls),             # Django admin panel
    path('', include('app_name.urls')),         # include URLs from your app
]
