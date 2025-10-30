import { useNavigate, useParams } from "react-router-dom";
import { useBaiViet } from "../context/PostsContext";
import "./PostDetail.css";

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const dieuHuong = useNavigate();
  const { timBaiVietTheoId, xoaBaiViet } = useBaiViet();

  if (!id) {
    return <p className="post-detail__empty">Thiếu thông tin bài viết.</p>;
  }

  const baiViet = timBaiVietTheoId(id);

  if (!baiViet) {
    return (
      <div className="post-detail__empty">
        <p>Không tìm thấy bài viết.</p>
        <button type="button" onClick={() => dieuHuong("/")}>
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  const xuLyXoa = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      xoaBaiViet(baiViet.id);
      dieuHuong("/");
    }
  };

  return (
    <article className="post-detail">
      <div className="post-detail__actions">
        <button type="button" onClick={() => dieuHuong(-1)}>
          ← Quay lại
        </button>
        <div className="post-detail__actions-right">
          <button type="button" onClick={() => dieuHuong(`/posts/edit/${id}`)}>
            Chỉnh sửa
          </button>
          <button type="button" className="danger" onClick={xuLyXoa}>
            Xóa bài viết
          </button>
        </div>
      </div>
      <header>
        <h1>{baiViet.tieuDe}</h1>
        <div className="post-detail__meta">
          <span>Tác giả: {baiViet.tacGia}</span>
          <span className="dot">•</span>
          <span>Ngày đăng: {baiViet.ngayDang}</span>
          <span className="dot">•</span>
          <span>Thể loại: {baiViet.theLoai}</span>
        </div>
      </header>
      <div className="post-detail__thumbnail">
        <img src={baiViet.anhThuNho} alt={baiViet.tieuDe} />
      </div>
      <section className="post-detail__content">
        {baiViet.noiDung.split("\n").map((doan, chiSo) => (
          <p key={chiSo}>{doan}</p>
        ))}
      </section>
    </article>
  );
};

export default PostDetail;
