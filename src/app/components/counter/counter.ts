import { Component } from '@angular/core';
import { LUCIDE_ICONS, LucideAngularModule, LucideIconProvider, Pyramid } from 'lucide-angular';
import { CounterService } from '../../services/counter-service';

// @Component({
//   selector: 'app-counter',
//   imports: [LucideAngularModule],
//   templateUrl: './counter.html',
//   styleUrl: './counter.css',
// })
// export class Counter {
//   readonly Pyramid = Pyramid;
// }

@Component({
  selector: 'app-counter',
  imports: [LucideAngularModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
  providers: [
    {
      provide: LUCIDE_ICONS,
      multi: true,
      useValue: new LucideIconProvider({ Pyramid }),
    },
  ],
})
export class Counter {
  constructor(private counterService: CounterService) {}

  get count(): number {
    return this.counterService.getCount();
  }

  increment(): void {
    this.counterService.increment();
  }

  decrement(): void {
    this.counterService.decrement();
  }

  reset(): void {
    this.counterService.reset();
  }
}
