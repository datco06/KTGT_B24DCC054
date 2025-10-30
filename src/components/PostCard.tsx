import { BaiViet } from "../types";
import "./PostCard.css";

interface PostCardProps {
  baiViet: BaiViet;
  moTaThem: () => void;
  xoa: () => void;
}

const PostCard = ({ baiViet, moTaThem, xoa }: PostCardProps) => {
  const moTaNgan =
    baiViet.noiDung.length > 100
      ? `${baiViet.noiDung.slice(0, 100)}...`
      : baiViet.noiDung;

  return (
    <article className="post-card">
      <div className="post-card__thumbnail">
        <img src={baiViet.anhThuNho} alt={baiViet.tieuDe} loading="lazy" />
      </div>
      <div className="post-card__body">
        <span className="post-card__category">{baiViet.theLoai}</span>
        <h2 className="post-card__title">{baiViet.tieuDe}</h2>
        <div className="post-card__meta">
          <span>{baiViet.tacGia}</span>
          <span className="post-card__dot">•</span>
          <time dateTime={baiViet.ngayDang}>{baiViet.ngayDang}</time>
        </div>
        <p className="post-card__excerpt">{moTaNgan}</p>
      </div>
      <div className="post-card__actions">
        <button type="button" className="post-card__link" onClick={moTaThem}>
          Đọc thêm
        </button>
        <button
          type="button"
          className="post-card__delete"
          onClick={xoa}
          aria-label={`Xóa bài viết ${baiViet.tieuDe}`}
        >
          Xóa
        </button>
      </div>
    </article>
  );
};

export default PostCard;
