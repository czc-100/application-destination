from django.urls import path
from .views import UserStatusView

urlpatterns = [
    path('api/accounts/user-status/', UserStatusView.as_view(), name='user-status'),
]