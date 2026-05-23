import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
 selector: 'app-tarjeta',
 standalone: true,
 imports: [FormsModule, CommonModule],
 templateUrl: './tarjeta.html',
 styleUrls: ['./tarjeta.css']
})
export class TarjetaComponent {
 estudiante = {
 nombreCompleto: 'Ana Maria Lopez Castro',
 carnet: 'C2025001',
 carrera: 'Informatica Empresarial',
 universidad: 'Universidad Nacional'
 };
 nombreVisitante: string = '';
 mensaje: string = '';
 mostrarMensaje() {
 this.mensaje = 'Bienvenida ' + this.estudiante.nombreCompleto
 + '. Tu carnet es ' + this.estudiante.carnet + '.';
 }
}