import { Component, OnInit } from '@angular/core';
import { TimelineService } from '../../core/services/state-services/timeLine.service';

@Component({
  selector: 'app-timeline',
  templateUrl: './time-line.component.html',
  styleUrls: ['./time-line.component.scss'],
  standalone:false
})
export class TimelineComponent implements OnInit {

  steps = ['Giriş', 'Ulaşım', 'Ev', 'Harcama', 'Sonuç'];
  currentStep = -1;

  constructor(private timelineService: TimelineService) {}

  ngOnInit(): void {
    this.timelineService.currentStep$.subscribe(step => {
      this.currentStep = step;
    });
  }

}
