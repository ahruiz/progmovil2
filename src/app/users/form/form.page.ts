import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular/nav-controller';
import { UsuariosService } from '../usuarios.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-form',
  templateUrl: './form.page.html',
  styleUrls: ['./form.page.scss'],
  standalone: false,
})
export class FormPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly navController = inject(NavController);
  private readonly usuariosService = inject(UsuariosService);
  private readonly route = inject(ActivatedRoute);
  private readonly changeDetector = inject(ChangeDetectorRef);

  readonly formulario = this.formBuilder.nonNullable.group({
    nombre: ['', [Validators.required]],
    correo: ['', [Validators.required, Validators.email]],
    edad: ['', [Validators.required]],
    fechaNacimiento: ['', [Validators.required]],
    activo: [true]
  });

  idUsuario: string | null = null;

  constructor() { }

  async ionViewWillEnter(): Promise<void> {
    this.formulario.reset();

    this.idUsuario = this.route.snapshot.paramMap.get('id');
    if (this.idUsuario == null) {
      return;
    }

    try {
      const usuario = await this.usuariosService.obtenerUsuario(this.idUsuario);
      this.formulario.patchValue(usuario);
      this.changeDetector.markForCheck();
    } catch (error) {
      console.log("Error al cargar usuario a modificar", error);
    }
  }

  async guardar(): Promise<void> {
    this.formulario.markAllAsTouched();
    const datos = this.formulario.getRawValue();

    if (this.formulario.invalid) {
      alert("Tu formulario es invalido.")
      return;
    }
    try {
      if (this.idUsuario == null) {
        await this.usuariosService.crearUsuario(datos);
      } else {
        await this.usuariosService.editarUsuario(this.idUsuario, datos);
      }
    } catch (error) {
      console.log("Error al guardar usuario", error);
    }

    try {
      const navegado = await this.navController.navigateBack("/users/list");

      if (!navegado) {
        console.log("El usuario se guardo, pero no se pudo navegar hacia atras !")
      }
    } catch (error) {
      console.error("Error al abrir la lista de usuarios:", error);
    }

  }

}