import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as pagesAPI from "./pagesAPI";

export const fetchPages = createAsyncThunk(
  "pages/fetchPages",
  async (params, thunkAPI) => {
    try {
      return await pagesAPI.getPages(params);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to fetch pages",
      );
    }
  },
);

export const addPage = createAsyncThunk(
  "pages/addPage",
  async (pageData, thunkAPI) => {
    try {
      return await pagesAPI.createPage(pageData);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create page",
      );
    }
  },
);

export const editPage = createAsyncThunk(
  "pages/editPage",
  async ({ id, data }, thunkAPI) => {
    try {
      return await pagesAPI.updatePage(id, data);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to update page",
      );
    }
  },
);

export const fetchPageById = createAsyncThunk(
  "pages/fetchPageById",
  async (id, thunkAPI) => {
    try {
      return await pagesAPI.getPageById(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to fetch page",
      );
    }
  },
);

export const removePage = createAsyncThunk(
  "pages/removePage",
  async (id, thunkAPI) => {
    try {
      await pagesAPI.deletePage(id);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to delete page",
      );
    }
  },
);

const initialState = {
  pages: [],
  totalPages: 1,
  currentPage: 1,
  loading: false,
  error: null,
};

const pagesSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchPages.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchPages.fulfilled, (state, action) => {
        state.loading = false;
        state.pages = action.payload.data;
        state.totalPages = action.payload.pagination.totalPages;
        state.currentPage = action.payload.pagination.currentPage;
      })

      .addCase(fetchPages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addPage.pending, (state) => {
        state.loading = true;
      })

      .addCase(addPage.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(addPage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(editPage.pending, (state) => {
        state.loading = true;
      })

      .addCase(editPage.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(editPage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchPageById.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchPageById.fulfilled, (state, action) => {
        state.loading = false;
        state.page = action.payload;
      })

      .addCase(fetchPageById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(removePage.pending, (state) => {
        state.loading = true;
      })

      .addCase(removePage.fulfilled, (state, action) => {
        state.loading = false;

        state.pages = state.pages.filter((page) => page._id !== action.payload);
      })

      .addCase(removePage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default pagesSlice.reducer;
