import json,uuid
from django.test import TestCase,Client,override_settings
from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.core import mail
from .models import Submission,Notification,ContentPage

@override_settings(SECURE_SSL_REDIRECT=False,EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',COMPANY_EMAIL='equipo@example.test')
class PortalTests(TestCase):
    def setUp(self):
        self.client=Client(enforce_csrf_checks=True)
        self.token=self.client.get('/api/csrf/').json()['csrfToken']
    def post(self,path,data):return self.client.post('/api/'+path+'/',json.dumps(data),content_type='application/json',HTTP_X_CSRFTOKEN=self.token)
    def demo(self):return {'requestId':str(uuid.uuid4()),'name':'Persona de Prueba','email':'demo@example.test','empresa':'Empresa de Prueba','telefono':'+51 900 000 000','acepto':True,'mensaje':'Consulta de prueba'}
    def complaint(self):return {'requestId':str(uuid.uuid4()),'nombre':'Consumidor de Prueba','dni':'12345678','domicilio':'Direccion de prueba 123','telefono':'900000000','email':'reclamo@example.test','tipoBien':'servicio','monto':'99.90','descBien':'Servicio contratado para prueba','tipoReclamo':'reclamo','descReclamo':'Detalle del reclamo para una prueba local','pedido':'Solicito revision del servicio','autoriza':True,'menor':False,'representante':''}
    def test_csrf_required(self):
        self.assertEqual(self.client.post('/api/demo/',json.dumps(self.demo()),content_type='application/json').status_code,403)

    def test_security_headers_and_untrusted_forwarded_ip(self):
        from .security import client_ip
        response=self.client.get('/api/health/')
        self.assertEqual(response.status_code,200)
        self.assertIn("frame-ancestors 'none'",response['Content-Security-Policy'])
        request=type('Request',(),{'META':{'REMOTE_ADDR':'203.0.113.8','HTTP_X_REAL_IP':'198.51.100.9'}})()
        self.assertEqual(client_ip(request),'203.0.113.8')
    def test_demo_saved(self):
        response=self.post('demo',self.demo());self.assertEqual(response.status_code,201,response.content)
        self.assertEqual(Submission.objects.count(),1);self.assertTrue(response.json()['reference'].startswith('MED-DEM-'))
        self.assertEqual(Notification.objects.count(),1)
        self.assertEqual(Notification.objects.get().recipient,'equipo@example.test')
        self.assertNotIn('Persona de Prueba',Notification.objects.get().body)
    def test_idempotency(self):
        data=self.demo();a=self.post('demo',data);b=self.post('demo',data)
        self.assertEqual(a.json()['reference'],b.json()['reference']);self.assertEqual(Submission.objects.count(),1)
        data['name']='Otro nombre';self.assertEqual(self.post('demo',data).status_code,409)
    def test_empty_and_whitespace_rejected(self):
        for field in ['name','email','empresa','telefono']:
            data=self.demo();data[field]='   ';response=self.post('demo',data)
            self.assertEqual(response.status_code,400);self.assertIn(field,response.json()['errors'])
        self.assertEqual(Submission.objects.count(),0)
    def test_consent_required(self):
        data=self.demo();data['acepto']=False;self.assertEqual(self.post('demo',data).status_code,400)
    def test_claim_saved_and_receipt(self):
        response=self.post('complaints',self.complaint());self.assertEqual(response.status_code,201,response.content)
        self.assertIn('Código:',response.json()['receipt']);self.assertIn('\n',response.json()['receipt'])
        self.assertIn('RUC: 20611256489',response.json()['receipt'])
        self.assertIn('Av. Mariscal Benavides 138',response.json()['receipt'])
        self.assertEqual(Submission.objects.get().payload['monto'],'99.90')
        self.assertNotIn('12345678',Notification.objects.get().body)
    def test_robots_and_sitemap_only_list_public_pages(self):
        robots=self.client.get('/robots.txt')
        self.assertEqual(robots.status_code,200)
        self.assertContains(robots,'Disallow: /gestion/')
        self.assertContains(robots,'Sitemap: http://testserver/sitemap.xml')
        sitemap=self.client.get('/sitemap.xml')
        self.assertEqual(sitemap.status_code,200)
        self.assertContains(sitemap,'http://testserver/')
        self.assertContains(sitemap,'http://testserver/privacidad/')
        self.assertContains(sitemap,'http://testserver/terminos/')
        self.assertContains(sitemap,'http://testserver/cookies/')
        self.assertNotIn('/gestion/',sitemap.content.decode())
        self.assertNotIn('/api/',sitemap.content.decode())
    def test_claim_all_steps_revalidated(self):
        for field in ['nombre','dni','domicilio','email','descBien','descReclamo','pedido']:
            data=self.complaint();data[field]='';r=self.post('complaints',data)
            self.assertEqual(r.status_code,400);self.assertIn(field,r.json()['errors'])
        self.assertEqual(Submission.objects.count(),0)
    def test_claim_negative_amount(self):
        data=self.complaint();data['monto']='-1';self.assertEqual(self.post('complaints',data).status_code,400)
    def test_minor_requires_representative(self):
        data=self.complaint();data['menor']=True;self.assertEqual(self.post('complaints',data).status_code,400)
        data['representante']='Representante de prueba, telefono 900000000';self.assertEqual(self.post('complaints',data).status_code,201)
    def test_comments_moderated(self):
        data={'requestId':str(uuid.uuid4()),'name':'Cliente Prueba','role':'Director','clinic':'Clinica de Prueba','message':'Comentario valido de prueba local','stars':5,'consent':True}
        self.assertEqual(self.post('testimonials',data).status_code,201)
        self.assertEqual(self.client.get('/api/testimonials/').json()['items'],[])
        Submission.objects.update(approved=True)
        self.assertEqual(len(self.client.get('/api/testimonials/').json()['items']),1)
    def test_private_submissions_not_listed(self):
        self.assertEqual(self.client.get('/api/demo/').status_code,405)
        self.assertEqual(self.client.get('/api/complaints/').status_code,405)
        self.assertEqual(self.client.get('/admin/portal/submission/').status_code,302)
    def test_staff_can_review(self):
        admin=get_user_model().objects.create_superuser('tester','tester@example.test','test-only-password')
        self.client.force_login(admin)
        self.assertEqual(self.client.get('/admin/portal/submission/').status_code,200)

    def test_local_bootstrap_account_rejected_in_production(self):
        from django.contrib.auth import authenticate
        from .auth_backends import MedyxiaBackend
        user=get_user_model().objects.create_superuser('medyxia_local','local@example.test','local-test-password')
        with override_settings(DEBUG=False,SECURE_SSL_REDIRECT=False):
            self.assertIsNone(authenticate(username='medyxia_local',password='local-test-password'))
            self.assertIsNone(MedyxiaBackend().get_user(user.pk))
    def test_content_requires_publication(self):
        page=ContentPage.objects.create(slug='pagina-de-prueba',title='Prueba',body='Borrador de prueba')
        self.assertEqual(self.client.get('/api/content/pagina-de-prueba/').status_code,404)
        page.published=True;page.save();self.assertEqual(self.client.get('/api/content/pagina-de-prueba/').status_code,200)
    def test_privacy_policy_is_public_and_covers_forms(self):
        response=self.client.get('/api/content/privacidad/')
        self.assertEqual(response.status_code,200)
        body=response.json()['body']
        for text in ['20611256489','solicitud de demostración','Chatbot y consultas','Libro de Reclamaciones','Testimonios','medyxia.tecnosalud@gmail.com']:
            self.assertIn(text,body)
        page=self.client.get('/privacidad/')
        self.assertEqual(page.status_code,200)
        self.assertContains(page,'Política de privacidad')
        self.assertContains(page,'20611256489')
    def test_terms_and_cookie_information_are_public_without_publishing_drafts(self):
        for slug, phrases in {
            'terminos': ['Términos y condiciones', 'RUC 20611256489', 'no crea una contratación'],
            'cookies': ['cookies técnicas', 'No hemos activado cookies propias de analítica'],
        }.items():
            response=self.client.get(f'/api/content/{slug}/')
            self.assertEqual(response.status_code,200)
            for phrase in phrases:self.assertIn(phrase,response.json()['title']+' '+response.json()['body'])
            page=self.client.get(f'/{slug}/')
            self.assertEqual(page.status_code,200)
            self.assertContains(page,'20611256489' if slug=='terminos' else 'cookies técnicas')
        for slug in ['blog','api','estado','dpia']:
            self.assertEqual(self.client.get(f'/api/content/{slug}/').status_code,404)
    def test_local_notifications(self):
        self.post('complaints',self.complaint());call_command('send_notifications',verbosity=0)
        self.assertEqual(len(mail.outbox),1);call_command('send_notifications',verbosity=0);self.assertEqual(len(mail.outbox),1)
    def test_bad_json_and_honeypot(self):
        self.assertEqual(self.client.post('/api/demo/','[1]',content_type='application/json',HTTP_X_CSRFTOKEN=self.token).status_code,400)
        data=self.demo();data['website']='spam';self.assertEqual(self.post('demo',data).status_code,400)
    def test_rate_limit(self):
        for _ in range(12):
            self.assertEqual(self.post('demo',self.demo()).status_code,201)
        self.assertEqual(self.post('demo',self.demo()).status_code,429)
        second=Client(enforce_csrf_checks=True)
        token=second.get('/api/csrf/').json()['csrfToken']
        self.assertEqual(second.post('/api/demo/',json.dumps(self.demo()),content_type='application/json',HTTP_X_CSRFTOKEN=token).status_code,429)
    def test_receipt_download_is_session_private(self):
        data=self.complaint();response=self.post('complaints',data);url=response.json()['receiptUrl']
        receipt=self.client.get(url);self.assertEqual(receipt.status_code,200)
        self.assertIn('attachment',receipt['Content-Disposition'])
        self.assertIn(data['nombre'],receipt.content.decode())
        self.assertEqual(Client().get(url).status_code,403)
    def test_contact_saved_and_validated(self):
        data={'requestId':str(uuid.uuid4()),'name':'Contacto Prueba','contact':'invalido','message':'Consulta local'}
        self.assertEqual(self.post('contact',data).status_code,400)
        data['contact']='contacto@example.test';self.assertEqual(self.post('contact',data).status_code,201)
        self.assertEqual(Submission.objects.get().kind,'contact')
    def test_contact_whatsapp_validation_and_storage(self):
        data={'requestId':str(uuid.uuid4()),'name':'Cliente de Prueba','contact':'123456789','message':'Consulta desde el chatbot: Quiero una demo'}
        response=self.post('contact',data)
        self.assertEqual(response.status_code,400)
        self.assertIn('contact',response.json()['errors'])
        data['contact']='cualquier@palabra'
        self.assertEqual(self.post('contact',data).status_code,400)
        data['contact']='+51 933 231 597'
        response=self.post('contact',data)
        self.assertEqual(response.status_code,201,response.content)
        row=Submission.objects.get()
        self.assertEqual(row.kind,'contact')
        self.assertEqual(row.payload['contact'],data['contact'])
        self.assertEqual(row.payload['message'],data['message'])
    def test_management_permissions_and_update(self):
        self.assertEqual(self.client.get('/gestion/').status_code,302)
        user=get_user_model().objects.create_user('staff','staff@example.test','test-password',is_staff=True)
        self.client.force_login(user);self.assertEqual(self.client.get('/gestion/').status_code,403)
        user.is_superuser=True;user.save()
        self.assertEqual(self.client.get('/gestion/').status_code,200)
        self.token=self.client.get('/api/csrf/').json()['csrfToken']
        self.post('demo',self.demo());row=Submission.objects.get()
        response=self.client.post('/gestion/',{'id':row.pk,'status':'contacted','note':'Seguimiento de prueba'},HTTP_X_CSRFTOKEN=self.token)
        self.assertEqual(response.status_code,302);row.refresh_from_db();self.assertEqual(row.status,'contacted');self.assertEqual(row.activities.count(),1)
    def test_failed_notification_stays_pending(self):
        from unittest.mock import patch
        self.post('demo',self.demo())
        with patch('portal.management.commands.send_notifications.send_mail',side_effect=RuntimeError('test')):
            call_command('send_notifications',verbosity=0)
        self.assertEqual(Notification.objects.filter(sent_at__isnull=True).count(),1)
        call_command('send_notifications',verbosity=0)
        self.assertEqual(Notification.objects.filter(sent_at__isnull=True).count(),0)

    def test_phone_without_digits_rejected(self):
        data=self.demo();data['telefono']='(-------)'
        self.assertEqual(self.post('demo',data).status_code,400)

@override_settings(SECURE_SSL_REDIRECT=False)
class WorkspaceTests(TestCase):
    def setUp(self):
        self.user=get_user_model().objects.create_superuser('manager','manager@example.test','local-test-password')
        self.row=Submission.objects.create(reference='MED-DEM-QA',kind='demo',name='Persona QA',email='qa@example.test',company='Empresa QA',payload={'mensaje':'Evaluación médica','telefono':'900000000'})
        self.client.force_login(self.user)
    def data(self,row=None,**changes):
        row=row or self.row
        result={'status':'contacted','assigned_to':str(self.user.pk),'response':'Resumen interno','note':'Contactar para coordinar','version':row.updated_at.isoformat()}
        result.update(changes);return result
    def test_dashboard_real_counts_and_detail_links(self):
        response=self.client.get('/gestion/')
        self.assertEqual(response.status_code,200)
        self.assertContains(response,'Persona QA');self.assertContains(response,f'/gestion/solicitudes/{self.row.pk}/')
        self.assertEqual(response.context['total'],1)
    def test_inbox_filters_and_dates(self):
        response=self.client.get('/gestion/solicitudes/',{'kind':'demo','q':'Empresa QA'})
        self.assertEqual(response.context['page'].paginator.count,1)
        response=self.client.get('/gestion/solicitudes/',{'kind':'complaint'})
        self.assertEqual(response.context['page'].paginator.count,0)
        response=self.client.get('/gestion/solicitudes/',{'start':'2026-09-20','end':'2026-09-01'})
        self.assertTrue(response.context['form'].errors)
    def test_detail_updates_audit_and_preserves_payload(self):
        url=f'/gestion/solicitudes/{self.row.pk}/'
        self.assertEqual(self.client.get(url).status_code,200)
        original=self.row.payload.copy()
        self.assertEqual(self.client.post(url,self.data()).status_code,302)
        self.row.refresh_from_db();self.assertEqual(self.row.status,'contacted');self.assertEqual(self.row.assigned_to,self.user)
        self.assertEqual(self.row.payload,original);self.assertEqual(self.row.activities.count(),1)
        self.assertContains(self.client.get(url),'Contactar para coordinar')
    def test_stale_update_rejected(self):
        url=f'/gestion/solicitudes/{self.row.pk}/';old=self.data()
        self.client.post(url,old)
        old['status']='closed';response=self.client.post(url,old)
        self.assertContains(response,'Otra persona actualizó')
        self.row.refresh_from_db();self.assertEqual(self.row.status,'contacted');self.assertEqual(self.row.activities.count(),1)
    def test_read_only_permissions(self):
        from django.contrib.auth.models import Permission
        user=get_user_model().objects.create_user('reader',is_staff=True)
        user.user_permissions.add(Permission.objects.get(codename='view_submission',content_type__app_label='portal'))
        self.row.assigned_to=user;self.row.save()
        self.client.force_login(user);url=f'/gestion/solicitudes/{self.row.pk}/'
        self.assertEqual(self.client.get(url).status_code,200)
        self.assertEqual(self.client.post(url,self.data()).status_code,403)
        self.assertEqual(self.row.activities.count(),0)
        other=Submission.objects.create(reference='MED-DEM-OTHER',kind='demo',name='Otra persona',payload={})
        self.assertEqual(self.client.get(f'/gestion/solicitudes/{other.pk}/').status_code,404)
        self.assertEqual(self.client.get('/gestion/solicitudes/').context['page'].paginator.count,1)
        self.assertEqual(self.client.get(f'/admin/portal/submission/{other.pk}/change/').status_code,302)

    def test_login_is_rate_limited_across_sessions(self):
        for _ in range(10):
            self.client.post('/gestion/ingresar/',{'username':'manager','password':'wrong'})
        second=Client()
        self.assertEqual(second.post('/gestion/ingresar/',{'username':'manager','password':'wrong'}).status_code,429)

    def test_admin_login_is_rate_limited(self):
        for _ in range(10):
            self.client.post('/admin/login/',{'username':'unknown','password':'wrong'})
        self.assertEqual(Client().post('/admin/login/',{'username':'unknown','password':'wrong'}).status_code,429)
    def test_private_login_and_no_external_redirect(self):
        self.client.logout()
        response=self.client.get('/gestion/solicitudes/')
        self.assertIn('/gestion/ingresar/',response.url)
        response=self.client.post('/gestion/ingresar/?next=https://example.com',{'username':'manager','password':'local-test-password'})
        self.assertEqual(response.url,'/gestion/')
        self.assertEqual(self.client.get('/gestion/salir/').status_code,405)
    def test_moderation_and_staff_receipt(self):
        comment=Submission.objects.create(reference='MED-TES-QA',kind='testimonial',name='Cliente QA',payload={'message':'Comentario de prueba','role':'Dirección','clinic':'Empresa QA','stars':5})
        self.client.post(f'/gestion/solicitudes/{comment.pk}/',self.data(comment,approved='on'))
        comment.refresh_from_db();self.assertTrue(comment.approved)
        self.assertEqual(len(self.client.get('/api/testimonials/').json()['items']),1)
        claim=Submission.objects.create(reference='MED-REC-QA',kind='complaint',name='Consumidor QA',payload={'descReclamo':'Prueba local'})
        response=self.client.get(f'/gestion/solicitudes/{claim.pk}/constancia/')
        self.assertEqual(response.status_code,200);self.assertIn('attachment',response['Content-Disposition'])
        self.client.logout();self.assertEqual(self.client.get(f'/gestion/solicitudes/{claim.pk}/constancia/').status_code,302)
    def test_detail_csrf_required(self):
        client=Client(enforce_csrf_checks=True);client.force_login(self.user)
        self.assertEqual(client.post(f'/gestion/solicitudes/{self.row.pk}/',self.data()).status_code,403)

    def test_response_length_is_validated(self):
        response=self.client.post(f'/gestion/solicitudes/{self.row.pk}/',self.data(response='x'*6001))
        self.assertEqual(response.status_code,200)
        self.assertIn('response',response.context['form'].errors)
        self.row.refresh_from_db();self.assertEqual(self.row.response,'')
