import { Directive, input, effect, inject, ElementRef } from '@angular/core';

@Directive({
  selector: '[appHighlightedCompletedTodo]'
})
export class HighlightedCompletedTodo {
  isCompleted = input();
  el = inject(ElementRef);

  styleEffect = effect(() => {
    if(this.isCompleted()){
      this.el.nativeElement.style.textDecoration = 'line-through';
      this.el.nativeElement.style.backgroundColor = 'greem';
    }
  })


}
