import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-greetings',
  imports: [],
  templateUrl: './greetings.html',
  styleUrl: './greetings.css'
})
export class Greetings {
  counter = signal(0);
  message = input('default message');

  Increment(){
    this.counter.update((val:number) =>  val +1);
  }
  decrement(){
    this.counter.update((val:number) =>  val - 1);
  }  

  reset() {
     this.counter.set(0);
  }


  KeyUpHandler(event: KeyboardEvent) {
    console.log(`user press the ${event.key}`);
  }
}
