import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import * as BlogActions from '../store/blog.action';
// import { searchFilter } from '../store/blog.selector';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { selectAllBlogs } from '../store/blog.selector';
import { Observable } from 'rxjs';
import { Blog } from '../blog.model';
import { initiaStateType } from '../store/blog.reducer';
@Component({
  selector: 'app-blog-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './blog-component.html',
  styleUrl: './blog-component.css',
})
export class BlogComponent {
  blogs$!: Observable<Blog[]>;
  title = '';
  author = '';
  content = '';
  search = '';
  editMode = false;
  currentId!: string;
  constructor(private store: Store<initiaStateType>) {
  }
  ngOnInit() {
    this.store.dispatch(BlogActions.loadBlog());
    this.blogs$ = this.store.select(selectAllBlogs);
    this.blogs$.subscribe((data) => {
      console.log(data);
      
    })
    console.log(this.blogs$);
  }
  addBlog() {
    this.store.dispatch(BlogActions.addBlog({
      blog: {
        title: this.title,
        author: this.author,
        content: this.content
      }
    }));
    this.clear();
  }

  delete(id: any) {
    console.log(id);
    
    this.store.dispatch(BlogActions.deleteBlog({id: String(id)}));
    alert('blog deleted')
  }

  edit(blog: any) {
    this.title = blog.title;
    this.author = blog.author;
    this.content = blog.content;
    this.currentId = String(blog.id);
    this.editMode = true;
  }
  update() {
    this.store.dispatch(BlogActions.updateBlog({
      blog: {
        id: this.currentId,
        title: this.title,
        author: this.author,
        content: this.content
      }
    }));
    this.clear();
  }
  searchBlogs() {
    this.store.dispatch(BlogActions.searchBlogs({ term: this.search }));
  }
  clear() {
    this.title = '';
    this.author = '';
    this.content = '';
    this.editMode = false;
  }
}
