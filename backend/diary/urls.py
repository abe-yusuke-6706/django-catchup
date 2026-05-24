from django.urls import path
from . import views

app_name = 'diary'
urlpatterns = [
    path('', views.PageListCreateView.as_view(), name='page-list-create'),
    path('<uuid:pk>/', views.PageDetailView.as_view(), name='page-detail'),
]
