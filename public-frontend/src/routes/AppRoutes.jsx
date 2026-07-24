import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Page from "../pages/Page";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/:slug" element={<Page />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
