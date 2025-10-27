import { Component, OnInit } from '@angular/core';
import { IdssPost } from '../idss-post';
import { IdssPostService } from '../idss-post.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})
export class ViewComponent implements OnInit{

  id!: number;
  idssPosts!: IdssPost;

  constructor (public idssPostService: IdssPostService, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.idssPostService.find(this.id).subscribe((data: IdssPost) => {
      this.idssPosts = data;
    });
  }
}
