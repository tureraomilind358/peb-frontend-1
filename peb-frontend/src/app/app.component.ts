import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'peb-frontend';
  cityList: any[] = [
  { id: 'Mumbai', name: 'Mumbai' },
  { id: 'Pune', name: 'Pune' }
];

onCityChange(value: any) {
  console.log('Selected:', value);
}

updateOptions(updated: any[]) {
  this.cityList = updated;
}

isModalOpen = false;

openModal() {
  this.isModalOpen = true;
}

closeModal() {
  this.isModalOpen = false;
}

onConfirm() {
  console.log('Confirmed!');
  this.closeModal();
}

onTextChange(value: string) {
  console.log('Textarea value:', value);
}




}
