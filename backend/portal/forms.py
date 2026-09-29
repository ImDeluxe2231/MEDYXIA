import re
from django import forms
class BaseForm(forms.Form):
    requestId=forms.UUIDField()
    website=forms.CharField(required=False,max_length=0)
    def clean(self):
        data=super().clean()
        for key,value in list(data.items()):
            if isinstance(value,str):data[key]=value.strip()
        phone=data.get('telefono')
        if phone and len(re.sub(r'\D','',phone))<7:self.add_error('telefono','Ingresa un teléfono válido.')
        return data
class DemoForm(BaseForm):
    name=forms.CharField(min_length=3,max_length=150)
    email=forms.EmailField(max_length=254)
    empresa=forms.CharField(min_length=2,max_length=180)
    telefono=forms.RegexField(r'^\+?[0-9 ()-]{7,25}$',max_length=25)
    colaboradores=forms.IntegerField(min_value=1,max_value=1000000,required=False)
    mensaje=forms.CharField(max_length=4000,required=False)
    acepto=forms.BooleanField()
class ComplaintForm(BaseForm):
    nombre=forms.CharField(min_length=3,max_length=150)
    dni=forms.RegexField(r'^[A-Za-z0-9]{6,15}$',max_length=15)
    domicilio=forms.CharField(min_length=5,max_length=300)
    telefono=forms.RegexField(r'^\+?[0-9 ()-]{7,25}$',max_length=25)
    email=forms.EmailField(max_length=254)
    tipoBien=forms.ChoiceField(choices=[('producto','Producto'),('servicio','Servicio')])
    monto=forms.DecimalField(min_value=0,max_digits=12,decimal_places=2,required=False)
    descBien=forms.CharField(min_length=10,max_length=4000)
    tipoReclamo=forms.ChoiceField(choices=[('reclamo','Reclamo'),('queja','Queja')])
    descReclamo=forms.CharField(min_length=10,max_length=6000)
    pedido=forms.CharField(min_length=5,max_length=4000)
    autoriza=forms.BooleanField()
    menor=forms.BooleanField(required=False)
    representante=forms.CharField(max_length=300,required=False)
    def clean(self):
        data=super().clean()
        if data.get('menor') and len(data.get('representante',''))<5:self.add_error('representante','Indica los datos del padre, madre o representante.')
        return data
class TestimonialForm(BaseForm):
    name=forms.CharField(min_length=3,max_length=150)
    role=forms.CharField(min_length=2,max_length=150)
    clinic=forms.CharField(min_length=2,max_length=180)
    message=forms.CharField(min_length=10,max_length=2000)
    stars=forms.IntegerField(min_value=1,max_value=5)
    consent=forms.BooleanField()

class ContactForm(BaseForm):
    name=forms.CharField(min_length=3,max_length=150)
    contact=forms.CharField(max_length=254)
    message=forms.CharField(min_length=2,max_length=4000)
    def clean_contact(self):
        value=self.cleaned_data['contact'].strip()
        if '@' in value:
            email=forms.EmailField().clean(value)
            if not re.fullmatch(r'[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[A-Za-z]{2,}',email):
                raise forms.ValidationError('Ingresa un correo con un dominio válido.')
            return email
        phone=re.sub(r'[ ()-]','',value)
        if not re.fullmatch(r'\+?[0-9 ()-]{7,25}',value) or not (
            re.fullmatch(r'9\d{8}',phone)
            or re.fullmatch(r'\+519\d{8}',phone)
            or re.fullmatch(r'\+[1-9]\d{7,14}',phone)
        ):
            raise forms.ValidationError('Ingresa un WhatsApp peruano de 9 dígitos o un número internacional con prefijo +.')
        return value
