from django.urls import path
from .views import ServiceListView, ServiceDetailView, UserListView, UserProfileView

urlpatterns = [
    path('services', ServiceListView.as_view(), name='service-list'),
    path('service/<int:pk>', ServiceDetailView.as_view(), name='service-detail'),
    path('users', UserListView.as_view(), name='user-list'),
    path('users/profile', UserProfileView, name='user-profile'),
]
