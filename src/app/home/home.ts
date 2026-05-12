import { Component, signal, } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';

@Component({
  selector: 'app-home',
  imports: [Greeting],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title = signal('My first Angular App');//data binding using signal(modern way)
  value = 'Traditional way of data binding';
  message = signal("Hello world");
}
