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

    async eliminarUsuario(id: string): Promise<void> {
        const usuarios = await this.obtenerUsuarios();
        const usuarioExiste = usuarios.some(usuario => usuario.id == id);
        if (!usuarioExiste) {
            throw new Error('El usuario ya no existe.')
        }

        const usuariosRestantes = usuarios.filter(usuario => usuario.id !== id);
        await this.guardarUsuarios(usuariosRestantes);

    }

    async obtenerUsuario(id: string): Promise<UsuarioGuardado> {
        const usuarios = await this.obtenerUsuarios();
        const usuario = usuarios.find(usuarioGuardado => usuarioGuardado.id == id);
        if (!usuario) {
            throw new Error('El usuario ya no existe');
        }

        return usuario;
    }

    async editarUsuario(id: string, datosActualizados: Usuario): Promise<void> {
        const usuarios = await this.obtenerUsuarios();
        const idxusuario = usuarios.findIndex(usuario => usuario.id == id);
        if (idxusuario === -1) {
            throw new Error('El usuario no existe');
        }

        const usuarioEditado: UsuarioGuardado = {
            ...datosActualizados,
            id
        }
        usuarios[idxusuario] = usuarioEditado;

        await this.guardarUsuarios(usuarios);
    }

}

