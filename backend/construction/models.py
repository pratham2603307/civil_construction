from django.db import models

# Create your models here.
class Project(models.Model):
    CATEGORY_CHOICES = [
        ('Foothpath Stamping concrete', 'Foothpath Stamping concrete'),
        ('Thermoplastic paint', 'Thermoplastic paint'),
        ('Cay eye fixing', 'Cay eye fixing'),
        ('Road marking', 'Road marking'),
        ('Road safety', 'Road safety'),
        ('Concrete road cutting', 'Concrete road cutting'),
    ]
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100, choices=CATEGORY_CHOICES)
    address = models.CharField(max_length=250)
    image = models.ImageField(upload_to='projects/')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
        