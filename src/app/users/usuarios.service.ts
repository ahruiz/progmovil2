import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Usuario {
    nombre: string;
    correo: string;
    edad: string;
    fechaNacimiento: string;
    activo: boolean;
}

export interface UsuarioGuardado extends Usuario {
    id: string;
}

@Injectable({ providedIn: 'root' })
export class UsuariosService {
    private readonly clave = 'usuarios';

    async obtenerUsuarios(): Promise<UsuarioGuardado[]> {
        const { value } = await Preferences.get({ key: this.clave })

        if (value == null) {
            return [];
        }

        return JSON.parse(value) as UsuarioGuardado[];
    }

    private async guardarUsuarios(usuarios: UsuarioGuardado[]): Promise<void> {
        await Preferences.set({
            key: this.clave,
            value: JSON.stringify(usuarios)
        });
    }

    async crearUsuario(usuario: Usuario): Promise<void> {
        const usuarios = await this.obtenerUsuarios();

        const nuevoUsuario: UsuarioGuardado = {
            ...usuario,
            id: crypto.randomUUID()
        }

        usuarios.push(nuevoUsuario);

        await this.guardarUsuarios(usuarios);
    }
}