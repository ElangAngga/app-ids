import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IdssPostService } from '../idss-post.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent implements OnInit{
  form!: FormGroup;

  constructor(public idssPostService: IdssPostService, private router: Router) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      tanggal: new FormControl('', [Validators.required]),
      waktu: new FormControl('', [Validators.required]),
      karbon_monoksida: new FormControl('', [Validators.required]),
      first_detector: new FormControl('', [Validators.required]),
      hidrokarbon_nonmetana: new FormControl('', [Validators.required]),
      benzena: new FormControl('', [Validators.required]),
      second_detector: new FormControl('', [Validators.required]),
      oksida_nitrogen: new FormControl('', [Validators.required]),
      third_detector: new FormControl('', [Validators.required]),
      nitrogen_dioksida: new FormControl('', [Validators.required]),
      fourth_detector: new FormControl('', [Validators.required]),
      fifth_detector: new FormControl('', [Validators.required]),
      temperatur: new FormControl('', [Validators.required]),
      kelembaban_relatif: new FormControl('', [Validators.required]),
      air_handling: new FormControl('', [Validators.required]),
    });
  }

  get f() {
    return this.form.controls;
  }

  submit() {
    console.log(this.form.value);
    this.idssPostService.create(this.form.value).subscribe((res: any) => {
      console.log('Air Conditional Created Successfuly');
      this.router.navigateByUrl('post/index');
    });
  }
}
