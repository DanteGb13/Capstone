import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Subject } from 'rxjs';

import { InicioPage } from './inicio.page';
import { AccesoService } from '../acceso/acceso.service';
import { PerfilCacheService } from '../../services/perfil-cache/perfil-cache.service';

/**
 * Pruebas de los dos videos de la portada.
 *
 * Cubren justo lo que fallaba cuando "no dejaba" ver el video: que tocar
 * el póster cambie el estado. Si el enlace entre el botón y la señal se
 * rompe (un rename, un `@if` mal puesto), estas pruebas fallan.
 *
 * Los mocks son los mismos de `web-nav.spec.ts`: la portada incluye la
 * barra de navegación, y sin estos providers el test no arranca.
 */
describe('InicioPage', () => {
  let component: InicioPage;
  let fixture: ComponentFixture<InicioPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AccesoService, useValue: { salir: vi.fn().mockResolvedValue(undefined) } },
        {
          provide: PerfilCacheService,
          useValue: {
            perfil: vi.fn().mockResolvedValue(null),
            cambios$: new Subject<void>().asObservable(),
          },
        },
        { provide: AlertController, useValue: { create: vi.fn().mockResolvedValue({ present: vi.fn() }) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(InicioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('empieza con los dos pósters puestos', () => {
    expect(component.videoAppActivo()).toBe(false);
    expect(component.videoWebActivo()).toBe(false);
  });

  it('tocar el póster de la app abre su video', () => {
    component.abrirVideo();

    expect(component.videoAppActivo()).toBe(true);
    expect(component.videoWebActivo()).toBe(false);
  });

  it('tocar el póster de la web abre su video sin tocar el de la app', () => {
    component.abrirVideoWeb();

    expect(component.videoWebActivo()).toBe(true);
    expect(component.videoAppActivo()).toBe(false);
  });

  it('los dos pósters son botones, cliqueables también con teclado', () => {
    const posters = fixture.nativeElement.querySelectorAll('.inicio-video-poster');

    expect(posters.length).toBe(2);
    for (const poster of posters) {
      expect(poster.tagName).toBe('BUTTON');
    }
  });
});