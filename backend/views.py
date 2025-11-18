from django.http import JsonResponse, Http404
from django.views import View
from django.contrib.auth.mixins import LoginRequiredMixin, UserPassesTestMixin
from django.shortcuts import get_object_or_404
from .models import User
from .serializers import UserStatusSerializer

class UserStatusView(LoginRequiredMixin, UserPassesTestMixin, View):
    def test_func(self):
        return self.request.user.has_perm('app_name.change_user') or self.request.user.has_perm('app_name.view_user')

    def get(self, request, *args, **kwargs):
        user_id = kwargs.get('user_id')
        user = get_object_or_404(User, pk=user_id)
        serializer = UserStatusSerializer(user)
        return JsonResponse(serializer.data)

    def post(self, request, *args, **kwargs):
        user_id = kwargs.get('user_id')
        user = get_object_or_404(User, pk=user_id)
        serializer = UserStatusSerializer(user, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return JsonResponse({'message': 'User status updated successfully.'}, status=200)
        return JsonResponse({'errors': serializer.errors}, status=400)