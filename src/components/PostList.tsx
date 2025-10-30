import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBaiViet } from "../context/PostsContext";
import PostCard from "./PostCard";
import "./PostList.css";

const PostList = () => {
  const { danhSachBaiViet, xoaBaiViet } = useBaiViet();
  const [tuKhoa, setTuKhoa] = useState("");
  const dieuHuong = useNavigate();

  const baiVietLoc = useMemo(() => {
    const tuKhoaThuong = tuKhoa.trim().toLowerCase();
    if (!tuKhoaThuong) {
      return danhSachBaiViet;
    }
    return danhSachBaiViet.filter((baiViet) =>
      baiViet.tieuDe.toLowerCase().includes(tuKhoaThuong)
    );
  }, [danhSachBaiViet, tuKhoa]);

  const xuLyXoa = (id: string) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      xoaBaiViet(id);
    }
  };

  return (
    <section className="post-list">
      <div className="post-list__header">
        <div>
          <h1>Quản lý bài viết</h1>
        
        </div>
        <button
          type="button"
          className="post-list__create"
          onClick={() => dieuHuong("/create")}
        >
          + Viết bài mới
        </button>
      </div>

      <div className="post-list__toolbar">
        <input
          type="search"
          placeholder="Tìm theo tiêu đề..."
          value={tuKhoa}
          onChange={(event) => setTuKhoa(event.target.value)}
        />
      </div>

      <div className="post-list__grid">
        {baiVietLoc.map((baiViet) => (
          <PostCard
            key={baiViet.id}
            baiViet={baiViet}
            moTaThem={() => dieuHuong(`/posts/${baiViet.id}`)}
            xoa={() => xuLyXoa(baiViet.id)}
          />
        ))}
      </div>
      {baiVietLoc.length === 0 && (
        <p className="post-list__empty">
          Không tìm thấy bài viết phù hợp với từ khóa.
        </p>
      )}
    </section>
  );
};

export default PostList;
