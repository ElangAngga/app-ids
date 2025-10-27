import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IdssPost } from '../idss-post';
import { IdssPostService } from '../idss-post.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditComponent implements OnInit{
  id!: number;
  idssPosts!: IdssPost;
  form!: FormGroup;

  constructor(public idssPostService: IdssPostService, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.idssPostService.find(this.id).subscribe((data: IdssPost) => {
      this.idssPosts = data;
      this.form.patchValue(data);
    });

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

  get f (){
    return this.form.controls;
  }

  submit(){
    console.log(this.form.value);
    this.idssPostService.update(this.id, this.form.value).subscribe((res: any) => {
      console.log('Post Updated Successfuly');
      this.router.navigateByUrl('post/index');
    });
  }
}
