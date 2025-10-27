import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IdssPost } from '../idss-post';
import { IdssPostService } from '../idss-post.service';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule, RouterLink, NgxPaginationModule],
  templateUrl: './index.component.html',
  styleUrl: './index.component.css'
})
export class IndexComponent implements OnInit{
  idssPosts: IdssPost[] = [];
  p: number = 1;

  constructor(public idssPostService: IdssPostService, private router: Router) { }

  ngOnInit(): void {
    console.log(this.router.url);
    console.log(window.location.href);
    this.idssPostService.getAll().subscribe((data: IdssPost[]) => {
      this.idssPosts = data;
      console.log(this.idssPosts);
    });
  }

  deletePost(id: number){
    this.idssPostService.delete(id).subscribe(res => {
      this.idssPosts = this.idssPosts.filter(item => item.id !== id);
      console.log('Post deleted successfully!');
    });
  }
}
