import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UsuariosService, type UsuarioGuardado } from '../usuarios.service';
import { AlertController } from '@ionic/angular/lazy';

@Component({
  selector: 'app-list',
  templateUrl: './list.page.html',
  styleUrls: ['./list.page.scss'],
  standalone: false,
})
export class ListPage {
  private readonly usuariosService = inject(UsuariosService);
  private readonly changeDetector = inject(ChangeDetectorRef); //se injecta para detectar cambios
  private readonly alertController = inject(AlertController);

  usuarios: UsuarioGuardado[] = []

  constructor() {
  }


  async ionViewWillEnter(): Promise<void> {
    await this.cargarUsuarios();
  }

  async cargarUsuarios(): Promise<void> {
    try {
      this.usuarios = await this.usuariosService.obtenerUsuarios();
      this.changeDetector.markForCheck();   // se verifican cambios cada vez que se solicita la lista
    } catch (error) {
      console.error("Error al obtener usuarios.", error);
    }
  }

  async delete(usuario: UsuarioGuardado): Promise<void> {
    try {
      const alert = await this.alertController.create({
        header: 'Eliminar usuario',
        message: '¿Deseas eliminar este usuario? Esta accion es irreversible.',
        buttons: [
          { text: 'Cancelar', role: 'cancel' },
          { text: 'Eliminar', role: 'destructive' }
        ]
      });

      await alert.present();
      const { role } = await alert.onDidDismiss();
      if (role == 'destructive') {
        console.log('Has seleccionado la opcion eliminar al usuario: ', usuario.nombre)
        await this.usuariosService.eliminarUsuario(usuario.id)
        this.usuarios = this.usuarios.filter(registro => registro.id != usuario.id);
      }
    } catch (error) {
      console.error('Error al eliminar el usuario.', error)
    } finally {
      this.changeDetector.markForCheck();
    }
  }
}
