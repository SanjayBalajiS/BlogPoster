import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Blog } from './blog.model';
import { Observable } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { gql } from 'apollo-angular';
@Injectable({
  providedIn: 'root',
})
export class BlogService {
  // constructor(private http: HttpClient){}
  // api = "https://h76tmylgc8.execute-api.ap-south-1.amazonaws.com/blogs";

  // getBlogs(): Observable<Blog[]>{
  //   return this.http.get<Blog[]>(this.api)
  // }

  // addBlog(blog: Blog):Observable<Blog>{
  //   return this.http.post<Blog>(this.api, blog)
  // }

  // deleteBlog(id :number){
  //   return this.http.delete(`${this.api}/${id}`)
  // }

  // updateBlog(blog:Blog): Observable<Blog>{
  //   return this.http.put<Blog>(`${this.api}/${blog.id}`,blog)
  // }

  constructor(private apollo: Apollo) { }

  getBlogs() {
    return this.apollo.watchQuery({
      query: gql`query{
      getBlogs{
        id
        title
        content
        author
      }
    }`
    }).valueChanges
  }

 deleteBlog(id: string | number) {
  return this.apollo.mutate({
    mutation: gql`
      mutation DeleteBlog($id: ID!) {
        deleteBlog(input: { id: $id }) {
          id
        }
      }
    `,
    variables: {
      id: String(id)
    }
  });
}

}
