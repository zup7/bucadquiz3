from rest_framework import serializers
from django.utils.html import escape
from django.core.validators import MaxValueValidator, MinValueValidator, RegexValidator
from .models import User, UserService


class UserSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(
        max_length=100,
        required=True,
        allow_blank=False,
        trim_whitespace=True
    )
    last_name = serializers.CharField(
        max_length=100,
        required=True,
        allow_blank=False,
        trim_whitespace=True
    )
    email = serializers.EmailField(required=True)
    
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'email']
    
    def validate_first_name(self, value):
        """Sanitize and validate first name"""
        value = escape(value.strip())
        if len(value) < 2:
            raise serializers.ValidationError("First name must be at least 2 characters.")
        return value
    
    def validate_last_name(self, value):
        """Sanitize and validate last name"""
        value = escape(value.strip())
        if len(value) < 2:
            raise serializers.ValidationError("Last name must be at least 2 characters.")
        return value
    
    def validate_email(self, value):
        """Validate and sanitize email"""
        value = value.lower().strip()
        if User.objects.filter(email=value).exclude(id=self.instance.id if self.instance else None).exists():
            raise serializers.ValidationError("This email is already registered.")
        return value


class UserServiceSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(
        max_length=200,
        required=True,
        allow_blank=False,
        trim_whitespace=True
    )
    description = serializers.CharField(
        required=True,
        allow_blank=False,
        trim_whitespace=True
    )
    rating = serializers.DecimalField(
        max_digits=3,
        decimal_places=2,
        validators=[MinValueValidator(0.0), MaxValueValidator(5.0)]
    )
    price = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0.0)]
    )
    duration_of_service = serializers.CharField(
        max_length=100,
        required=True,
        allow_blank=False,
        trim_whitespace=True
    )
    sample_image = serializers.ImageField(required=False, allow_null=True)
    name_of_the_expert = serializers.CharField(
        max_length=200,
        required=True,
        allow_blank=False,
        trim_whitespace=True
    )
    
    class Meta:
        model = UserService
        fields = ['id', 'service_name', 'description', 'rating', 'price', 'duration_of_service', 'sample_image', 'name_of_the_expert']
    
    def validate_service_name(self, value):
        """Sanitize and validate service name"""
        value = escape(value.strip())
        if len(value) < 3:
            raise serializers.ValidationError("Service name must be at least 3 characters.")
        return value
    
    def validate_description(self, value):
        """Sanitize and validate description"""
        value = escape(value.strip())
        if len(value) < 10:
            raise serializers.ValidationError("Description must be at least 10 characters.")
        return value
    
    def validate_duration_of_service(self, value):
        """Sanitize and validate duration"""
        value = escape(value.strip())
        if len(value) < 2:
            raise serializers.ValidationError("Duration must be specified.")
        return value
    
    def validate_name_of_the_expert(self, value):
        """Sanitize and validate expert name"""
        value = escape(value.strip())
        if len(value) < 3:
            raise serializers.ValidationError("Expert name must be at least 3 characters.")
        return value
    
    def validate_sample_image(self, value):
        """Validate image size and format"""
        if value:
            if value.size > 5 * 1024 * 1024:  # 5MB limit
                raise serializers.ValidationError("Image size must not exceed 5MB.")
            allowed_formats = ['image/jpeg', 'image/png', 'image/gif']
            if value.content_type not in allowed_formats:
                raise serializers.ValidationError("Only JPEG, PNG, and GIF formats are allowed.")
        return value
