# Per-view throttle scope
class LoginView(TokenObtainPairView):
    throttle_scope = "login"


class FileUploadView(APIView):
    throttle_scope = "uploads"
