import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { MarketplacePage } from "./pages/MarketplacePage";
import { ItemDetailPage } from "./pages/ItemDetailPage";
import { CommunityPage } from "./pages/CommunityPage";
import { PostDetailPage } from "./pages/PostDetailPage";
import { MyCollectionPage } from "./pages/MyCollectionPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/marketplace" replace />} />
        <Route path="marketplace" element={<MarketplacePage />} />
        <Route path="marketplace/:itemId" element={<ItemDetailPage />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="community/:postId" element={<PostDetailPage />} />
        <Route path="collection" element={<MyCollectionPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
