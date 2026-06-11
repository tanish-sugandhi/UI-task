import { Component } from '@angular/core';
import { FormBuilder, FormGroup,ReactiveFormsModule,FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { CheckboxModule } from 'primeng/checkbox';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ButtonModule } from 'primeng/button';
import { HeaderComponent } from "../../shared/header/header.component";
import { DatePipe } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { FooterComponent } from "../../shared/footer/footer.component";


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [DropdownModule, CalendarModule, CheckboxModule, RadioButtonModule, ButtonModule, ReactiveFormsModule, FormsModule, HeaderComponent, DatePipe, DialogModule, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
     searchForm!: FormGroup;
     showTravellerDialog = false;

      travelClass = 'Economy Class';

      classOptions = ['Economy Class','Premium Economy','Business Class','First Class'];

      adults = 2;
      children = 1;
      infants = 1;
      minDate=new Date();
  routes = [
      {
        from: '',
        to: '',
        date: new Date()
      },
      {
        from: '',
        to: '',
        date: null
      }
  ];

  constructor(private fb: FormBuilder) {
          this.searchForm = this.fb.group({
        tripType: ['oneway'],
        from: [''],
        to: [''],
        departureDate: [new Date()],
        returnDate: [new Date()],
        traveller: [1],
        directFlight: [false]
      });
   }

  swapCities() {
    const from = this.searchForm.get('from')?.value;
    const to = this.searchForm.get('to')?.value;

    this.searchForm.patchValue({
      from: to,
      to: from
    });
  }

  searchFlights() {
    console.log(this.searchForm.value);
  }
  increase(type: string) {
  if (type === 'adult') this.adults++;
  if (type === 'child') this.children++;
  if (type === 'infant') this.infants++;
}

  decrease(type: string) {
    if (type === 'adult' && this.adults > 1) this.adults--;
    if (type === 'child' && this.children > 0) this.children--;
    if (type === 'infant' && this.infants > 0) this.infants--;
  }
  addRoute() {

      if (this.routes.length >= 5) {
        return;
      }

      this.routes.push({
        from: '',
        to: '',
        date: null
      });
  }

    swapRoute(index: number) {

      const temp = this.routes[index].from;

      this.routes[index].from =
        this.routes[index].to;

      this.routes[index].to = temp;

    }
    removeRoute(index: number) {

      if (this.routes.length <= 2) {
        return;
      }

      this.routes.splice(index, 1);
    }
}
