from django.contrib import admin
from .models import Submission,Activity,Notification,ContentPage
from .security import visible_submissions
admin.site.site_header='Medyxia — Administración'
admin.site.site_title='Medyxia'
admin.site.index_title='Solicitudes, reclamos y contenido'
admin.site.enable_nav_sidebar=False
class ActivityInline(admin.TabularInline):
    model=Activity
    extra=0
    can_delete=False
    readonly_fields=('created_at','author','note')
    def has_add_permission(self,request,obj=None):return False
    def has_delete_permission(self,request,obj=None):return False
@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display=('reference','kind','name','company','status','assigned_to','created_at')
    list_filter=('kind','status','approved','created_at')
    search_fields=('reference','name','email','company')
    readonly_fields=('request_id','reference','kind','name','email','company','payload','created_at','updated_at')
    inlines=[ActivityInline]
    date_hierarchy='created_at'
    def get_queryset(self,request):return visible_submissions(request.user)
    def has_add_permission(self,request):return False
    def has_delete_permission(self,request,obj=None):return False
    def save_model(self,request,obj,form,change):
        super().save_model(request,obj,form,change)
        if change:Activity.objects.create(submission=obj,author=request.user,note='Campos actualizados: '+', '.join(form.changed_data))
    def save_formset(self,request,form,formset,change):
        instances=formset.save(commit=False)
        for obj in instances:
            if not obj.pk:obj.author=request.user
            obj.save()
        formset.save_m2m()
@admin.register(ContentPage)
class ContentAdmin(admin.ModelAdmin):
    list_display=('title','slug','published','updated_at')
    prepopulated_fields={'slug':('title',)}
@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display=('submission','recipient','sent_at','attempts','last_error')
    readonly_fields=('submission','recipient','subject','body','sent_at','attempts','last_error')
    def has_add_permission(self,request):return False
    def has_delete_permission(self,request,obj=None):return False
