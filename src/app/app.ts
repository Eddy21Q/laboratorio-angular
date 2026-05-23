import { Component } from '@angular/core';
import { TarjetaComponent } from './tarjeta/tarjeta';
@Component({
 selector: 'app-root',
 standalone: true,
 imports: [TarjetaComponent],
 template: '<app-tarjeta></app-tarjeta>'
})
export class App {
}
