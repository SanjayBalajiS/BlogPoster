import { createAction, props } from "@ngrx/store";
import { Blog } from "../blog.model";


export const loadBlog = createAction(
    '[Blog]  load Blog'
)

export const loadBlogSuccess = createAction(
    '[Blog] load Blog Success',
    props<{blogs:Blog[]}>()
)

export const addBlog = createAction(
    '[Blog] add Blog',
    props<{blog:Blog}>()
)
export const addBlogSuccess = createAction(
    '[Blog] add Blog Success',
    props<{blog:Blog}>()
)

export const deleteBlog = createAction(
    '[Blog] delete Blog',
    props<{id: string}>()
)
export const deleteBlogSuccess = createAction(
    '[Blog] delete Blog Success',
    props<{id : string}>()
)
export const updateBlog = createAction(
    '[Blog] update Blog',
    props<{blog:Blog}>()
)
export const updateBlogSuccess = createAction(
    '[Blog] update Blog Success',
    props<{blog:Blog}>()
)
export const searchBlogs = createAction(
    '[Blog] search blogs',
    props<{term: string}>()
)