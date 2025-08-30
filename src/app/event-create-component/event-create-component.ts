import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-event-create-component',
  imports: [MatCardModule,ReactiveFormsModule,MatInputModule,MatFormField],
  templateUrl: './event-create-component.html',
  styleUrl: './event-create-component.scss'
})
export class EventCreateComponent implements OnInit {
eventForm!:FormGroup
ngOnInit(): void {
  this.eventForm=new FormGroup({
    eventName:new FormControl(null)
  })
}
}
