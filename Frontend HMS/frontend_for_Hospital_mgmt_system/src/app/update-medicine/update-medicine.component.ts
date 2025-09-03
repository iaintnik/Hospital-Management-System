import { Component, OnInit } from '@angular/core';
import { Medicine } from '../medicine';
import { ActivatedRoute, Router } from '@angular/router';
import { MedicineService } from '../medicine.service';

@Component({
  selector: 'app-update-medicine',
  templateUrl: './update-medicine.component.html',
  styleUrls: ['./update-medicine.component.css']  // ✅ fixed
})
export class UpdateMedicineComponent implements OnInit {

  medicine: Medicine = new Medicine();
  id: number = 0;

  constructor(
    private route: ActivatedRoute,  // ✅ renamed for clarity
    private medicineService: MedicineService,
    private router: Router  // ✅ fixed: made it private for use
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];  // ✅ use 'route', not 'router'
    this.medicineService.getMedicineById(this.id).subscribe(data => {
      this.medicine = data;
    });
  }

  onSubmit(): void {
    this.medicineService.updateMedicine(this.id, this.medicine).subscribe(data => {
      console.log('Medicine updated:', data);
      this.goToMedicineList();
    });
  }

  goToMedicineList(): void {
    this.router.navigate(['medicinelist']);
  }
}
