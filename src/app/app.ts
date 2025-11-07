import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="text-2xl font-bold flex justify-center w-full h-screen items-center">{{title()}}</div>
    <router-outlet></router-outlet>
  `,
})
export class App {
  protected readonly title = signal('Hello world!');
}
