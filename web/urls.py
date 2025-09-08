from django.urls import path 
from web.views import index,service,projects,about

app_name = "web"

urlpatterns = [
    path('',index,name="index"),
    path('service/',service,name="service"),
    path('projects/',projects,name="projects"),
    path('about/',about,name="about")
]
