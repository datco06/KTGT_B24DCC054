import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import { NguCanhBaiVietProvider } from "./context/PostsContext";

const App = () => {
  return (
    <NguCanhBaiVietProvider>
      <div className="app">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<PostList />} />
            <Route path="/posts" element={<PostList />} />
            <Route path="/create" element={<PostForm cheDo="create" />} />
            <Route path="/posts/create" element={<PostForm cheDo="create" />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/posts/edit/:id" element={<PostForm cheDo="edit" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </NguCanhBaiVietProvider>
  );
};

export default App;
