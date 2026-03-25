import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-guardian',
  templateUrl: './guardian.component.html'
})
export class GuardianComponent {

  guardianForm = new FormGroup({
    fatherName: new FormControl('', Validators.required),
    motherName: new FormControl('', Validators.required),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10}$'),
      noZeroStart
    ])
  });

  onSubmit() {
    if (this.guardianForm.valid) {
      console.log(this.guardianForm.value);
    }
  }
}



export function noZeroStart(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  if (value && value.startsWith('0')) {
    return { noZero: true }; // error name
  }

  return null; // valid
}