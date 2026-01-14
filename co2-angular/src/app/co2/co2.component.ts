import { Component } from '@angular/core';

@Component({
  selector: 'app-co2',
  standalone: true,   // 🔴 ESTO ES CLAVE
  template: `
    <div class="container">
      <h2>Nivel de CO₂</h2>

      <p>CO₂ actual: <strong>{{ co2 }} ppm</strong></p>

      <button (click)="medirCO2()">Medir CO₂</button>

      <p *ngIf="co2 > 1000" class="alerta">
        ⚠️ Nivel alto de CO₂, ventila la habitación
      </p>
    </div>
  `,
  styles: [`
    .container { font-family: Arial; padding: 20px; }
    button { padding: 6px 12px; margin-top: 10px; }
    .alerta { color: red; font-weight: bold; }
  `]
})
export class Co2Component {
  co2: number = 400;

  medirCO2() {
    this.co2 = Math.floor(Math.random() * 2000) + 400;
  }
}
