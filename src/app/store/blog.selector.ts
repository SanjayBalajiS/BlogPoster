import { createFeatureSelector, createSelector } from "@ngrx/store";
import { initiaStateType } from "./blog.reducer";

export const selectBlogState =
  createFeatureSelector<initiaStateType>('blogs');

export const selectAllBlogs = createSelector(
  selectBlogState,
  state => state.blogs
);

// export const selectSearchTerm = createSelector(
//   selectBlogState,
//   state => state.searchTerm
// );

// export const searchFilter = createSelector(
//     selectAllBlogs,
//     selectSearchTerm,
//     (blogs,term) =>
//         blogs.filter(blog =>
//              blog.title.toLowerCase().includes(term.toLowerCase())
//             )
// )