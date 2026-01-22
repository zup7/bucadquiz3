from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from .models import User, UserService
from .serializers import UserSerializer, UserServiceSerializer


# GET /api/services - Public
class ServiceListView(generics.ListAPIView):
    queryset = UserService.objects.all()
    serializer_class = UserServiceSerializer
    permission_classes = [permissions.AllowAny]


# GET /api/service/<id> - Authenticated users only
class ServiceDetailView(generics.RetrieveAPIView):
    queryset = UserService.objects.all()
    serializer_class = UserServiceSerializer
    permission_classes = [permissions.IsAuthenticated]


# GET /api/users - Superusers only
class UserListView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]


# GET /api/users/profile - Authenticated user's profile
@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def UserProfileView(request):
    try:
        user = User.objects.get(email=request.user.email)
        serializer = UserSerializer(user)
        return Response(serializer.data)
    except User.DoesNotExist:
        return Response({'error': 'User profile not found'}, status=404)
