import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { BlogService } from "../blog-service";
import * as BlogActions from './blog.action';
import { mergeMap,map } from "rxjs/operators";

@Injectable()

export class blogEffects{
    private actions$ = inject(Actions);
    private service = inject(BlogService);

    loadBlogs$ = createEffect(() =>
        this.actions$.pipe(
            ofType(BlogActions.loadBlog),
            mergeMap( () =>
                this.service.getBlogs().pipe(
                    map((result:any) => BlogActions.loadBlogSuccess({blogs: result?.data?.getBlogs}))
                )
            )
        )
    )
    deleteBlog$ = createEffect(() =>
        this.actions$.pipe(
            ofType(BlogActions.deleteBlog),
            mergeMap( action =>
                this.service.deleteBlog(action.id).pipe(
                    map(() => BlogActions.deleteBlogSuccess({id: action.id})
                    )
                )
            )
        )
    )
    // addBlog$ = createEffect(() =>
    //     this.actions$.pipe(
    //         ofType(BlogActions.addBlog),
    //         mergeMap(action =>
    //             this.service.addBlog(action.blog).pipe(
    //                 map(blog => BlogActions.addBlogSuccess({blog}))
    //             )
    //         )
    //     )
    // )
    // updateBlog$ = createEffect(() =>
    //     this.actions$.pipe(
    //         ofType(BlogActions.updateBlog),
    //         mergeMap( action =>
    //             this.service.updateBlog(action.blog).pipe(
    //                 map(blog => BlogActions.updateBlogSuccess({blog}))
    //             )
    //         )
    //     )
    // )
}