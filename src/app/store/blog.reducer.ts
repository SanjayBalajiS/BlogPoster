import { createReducer, on } from "@ngrx/store";
import { Blog } from "../blog.model";
import * as BlogActions from './blog.action';
export interface initiaStateType{
    blogs: Blog[];
    searchTerm: string;
}

export const initialState: initiaStateType = {
    blogs: [],
    searchTerm:''
}

export const blogReducer = createReducer(
    initialState,
    on(BlogActions.loadBlogSuccess, (state,{blogs}) => (
        {
            ...state,
            blogs
        }
    )),
    on(BlogActions.addBlogSuccess, (state, {blog}) => (
        {
            ...state,
            blogs: [...state.blogs, blog]
        }
    )),
    on(BlogActions.deleteBlogSuccess, (state, {id}) =>(
        {
            ...state,
            blogs: state.blogs.filter(b => b.id !== id)
        }
    )),
    on(BlogActions.updateBlogSuccess, (state,{blog}) => (
        {
            ...state,
            blogs: state.blogs.map(b => b.id === blog.id ? blog : b)
        }
    )), 
    on(BlogActions.searchBlogs, (state, {term}) => ({
        ...state,
        searchTerm:term
    }))


)