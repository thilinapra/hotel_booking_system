# booking/models.py
from django.db import models

class Hotel(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    total_rooms = models.IntegerField()

    def __str__(self):
        return self.name

    # OOP concept: method to check availability
    def available_rooms(self):
        booked_rooms = Booking.objects.filter(hotel=self).count()
        return self.total_rooms - booked_rooms


class Booking(models.Model):
    hotel = models.ForeignKey(Hotel, on_delete=models.CASCADE)
    guest_name = models.CharField(max_length=100)
    check_in = models.DateField()
    check_out = models.DateField()

    def __str__(self):
        return f"{self.guest_name} - {self.hotel.name}"

    # OOP: calculate stay duration
    def stay_duration(self):
        return (self.check_out - self.check_in).days
