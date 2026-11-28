import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UsuariosService, type UsuarioGuardado } from '../usuarios.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.page.html',
  styleUrls: ['./list.page.scss'],
  standalone: false,
})
export class ListPage {
  private readonly usuariosService = inject(UsuariosService);

  private readonly cdr = inject(ChangeDetectorRef); //se injecta para detectar cambios


  usuarios: UsuarioGuardado[] = []

  constructor() {
  }


  async ionViewWillEnter(): Promise<void> {
    await this.cargarUsuarios();
  }

  async cargarUsuarios(): Promise<void> {
    try {
      this.usuarios = await this.usuariosService.obtenerUsuarios();
      this.cdr.markForCheck();   // se verifican cambios cada vez que se solicita la lista
    } catch (error) {
      console.error("Error al obtener usuarios.", error);
    }
  }


}
