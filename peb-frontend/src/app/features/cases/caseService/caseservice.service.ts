import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CaseserviceService {
  viewFullCaseIsActive = new BehaviorSubject<boolean>(true);
  viewFullCaseData = new BehaviorSubject<any>(null);

  constructor() { }
}
