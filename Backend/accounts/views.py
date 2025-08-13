from django.shortcuts import render
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.core.mail import send_mail
from django.conf import settings
from .serializers import RegisterSerializer, UserSerializer
from .models import CustomUser

def send_welcome_message(user):
    subject = "Welcome to Our Platform!"
    message = f"""
    Dear {user.full_name or user.official_email},

    Welcome to our platform! Your account has been created successfully.

    Your unique code is: {user.user_unique_code}

    Thank you for joining us!

    Mail sent by Anish Don.
    """
    
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.official_email],
            fail_silently=False,
        )
        return f"Welcome email sent to {user.official_email}"
    except Exception as e:
        print(f"Failed to send email: {str(e)}")
        return f"Welcome {user.full_name or user.official_email}! Your account has been created successfully. Your unique code is: {user.user_unique_code}"

def send_otp_email(user, otp):
    subject = "Login OTP - Verification Required"
    message = f"""
    Dear {user.full_name or user.official_email},

    Your login OTP is: {otp}

    This OTP is valid for 5 minutes only.
    Please do not share this OTP with anyone.

    If you did not request this login, please ignore this email.

    OTP sent by Anish Don.
    """
    
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.official_email],
            fail_silently=False,
        )
        return True
    except Exception as e:
        print(f"Failed to send OTP email: {str(e)}")
        return False

@method_decorator(csrf_exempt, name='dispatch')
class RegisterView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            welcome_message = send_welcome_message(user)
            return Response({
                "message": "User registered successfully.",
                "welcome_message": welcome_message,
                "user": UserSerializer(user).data
            }, status=201)
        return Response(serializer.errors, status=400)

@method_decorator(csrf_exempt, name='dispatch')
class LoginView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        otp = request.data.get('otp')
        
        if not email or not password:
            return Response({
                "error": "Email and password are required."
            }, status=400)
        
        user = authenticate(request, username=email, password=password)
        
        if not user:
            return Response({
                "error": "Invalid email or password."
            }, status=401)
        
        if not otp:
            otp_code = user.generate_otp()
            if send_otp_email(user, otp_code):
                return Response({
                    "message": "OTP sent to your email. Please verify to complete login.",
                    "otp_required": True
                }, status=200)
            else:
                return Response({
                    "error": "Failed to send OTP. Please try again."
                }, status=500)
        
        if user.verify_otp(otp):
            return Response({
                "message": "Login successful.",
                "user": UserSerializer(user).data
            }, status=200)
        else:
            return Response({
                "error": "Invalid or expired OTP."
            }, status=401)

@method_decorator(csrf_exempt, name='dispatch')
class LogoutView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        return Response({
            "message": "Logout successful."
        }, status=200)

@method_decorator(csrf_exempt, name='dispatch')
class UserProfileView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        
        if not email or not password:
            return Response({
                "error": "Email and password are required."
            }, status=400)
        
        user = authenticate(request, username=email, password=password)
        
        if user:
            return Response(UserSerializer(user).data, status=200)
        else:
            return Response({
                "error": "Invalid credentials."
            }, status=401)
    
    def put(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        
        if not email or not password:
            return Response({
                "error": "Email and password are required for authentication."
            }, status=400)
        
        user = authenticate(request, username=email, password=password)
        
        if user:
            update_data = {k: v for k, v in request.data.items() if k not in ['email', 'password']}
            
            serializer = UserSerializer(user, data=update_data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=200)
            return Response({
                "error": "Validation failed",
                "details": serializer.errors
            }, status=400)
        else:
            return Response({
                "error": "Invalid credentials."
            }, status=401)
