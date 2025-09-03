import { Component } from '@angular/core';
import { Router } from '@angular/router'; // ✅ Import Router
import { Patient } from "../patient";
import { PatientService } from "../patient.service";

@Component({
  selector: 'app-create-patient',
  templateUrl: './create-patient.component.html',
  styleUrls: ['./create-patient.component.css'] // ❗ Fixed typo: 'styleUrl' ➜ 'styleUrls'
})
export class CreatePatientComponent {
  patient: Patient = new Patient();

  constructor(
    private patientService: PatientService,
    private router: Router // ✅ Inject Router here
  ) {}

  savepatient() {
    this.patientService.createPatient(this.patient).subscribe(data => {
      console.log(data);
      this.gotoPatientList();
    });
  }

  onSubmit() {
    this.savepatient();
  }

  gotoPatientList() {
    this.router.navigate(['/docdash']); // ✅ Argument must be array for .navigate()
  }
}
