# booking/serializers.py
from rest_framework import serializers
from .models import Hotel, Booking

class HotelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hotel
        fields = '__all__'

class BookingSerializer(serializers.ModelSerializer):
    # Add hotel_name field for frontend display
    hotel_name = serializers.CharField(source='hotel.name', read_only=True)

    class Meta:
        model = Booking
        fields = '__all__'  # This includes id, guest_name, hotel, check_in, check_out
        # hotel_name will be included automatically
