import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-iconbutton',
  imports: [],
  templateUrl: './iconbutton.component.html',
  styleUrl: './iconbutton.component.css'
})
export class IconbuttonComponent {
  @Input({required:true}) text !: string;
  @Input({required:true}) iconClass !: string;
  @Input({required:true}) valueBtn !: string;
  
  
  @Output() select = new EventEmitter<string>();

  get itemClass() {
    return 'bi ' + this.iconClass;
  }

  onClickButton() {
    this.select.emit(this.valueBtn);
  }

}
