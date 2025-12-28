import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div style="text-align: center; margin-top: 50px;">
      <h1>Welcome to My First App!</h1>
      <p>This is the home page of your application.</p>
    </div>
  `,
})
export class HomeComponent {}