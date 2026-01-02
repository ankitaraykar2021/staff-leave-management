import { Directive, ElementRef, Input, input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  standalone:true,
  selector: '[appLeaveStatus]',
})
export class LeaveStatusColor implements OnChanges{

  @Input() appLeaveStatus ! :string;
  constructor(private el: ElementRef) { }
  ngOnChanges() {

    const map: any = {
      PENDING: 'bg-warning',
      APPROVED: 'bg-success',
      REJECTED: 'bg-danger'
    }
 
    this.el.nativeElement.className =   `badge ${map[this.appLeaveStatus] ?? ''}`;
  }

}
