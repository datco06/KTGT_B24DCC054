import { FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBaiViet } from "../context/PostsContext";
import { NhapBaiViet, TheLoai } from "../types";
import "./PostForm.css";

type CheDoBieuMau = "create" | "edit";

interface PostFormProps {
  cheDo: CheDoBieuMau;
}

const cacTheLoai: TheLoai[] = [
  "Công nghệ",
  "Du lịch",
  "Ẩm thực",
  "Đời sống",
  "Khác"
];

const giaTriMacDinh: NhapBaiViet = {
  tieuDe: "",
  tacGia: "",
  anhThuNho: "",
  noiDung: "",
  theLoai: "Công nghệ"
};

const PostForm = ({ cheDo }: PostFormProps) => {
  const dieuHuong = useNavigate();
  const { taoBaiViet, capNhatBaiViet, timBaiVietTheoId } = useBaiViet();
  const { id } = useParams<{ id: string }>();

  const baiVietDangSua = useMemo(() => {
    if (cheDo === "edit" && id) {
      return timBaiVietTheoId(id);
    }
    return undefined;
  }, [cheDo, id, timBaiVietTheoId]);

  const [giaTri, capNhatGiaTri] = useState<NhapBaiViet>(giaTriMacDinh);
  const [loi, capNhatLoi] = useState<Record<keyof NhapBaiViet, string>>({
    tieuDe: "",
    tacGia: "",
    anhThuNho: "",
    noiDung: "",
    theLoai: ""
  });

  useEffect(() => {
    if (baiVietDangSua) {
      const { tieuDe, tacGia, anhThuNho, noiDung, theLoai } = baiVietDangSua;
      capNhatGiaTri({ tieuDe, tacGia, anhThuNho, noiDung, theLoai });
    } else if (cheDo === "edit" && id) {
      capNhatGiaTri(giaTriMacDinh);
    }
  }, [baiVietDangSua, cheDo, id]);

  const kiemTra = (duLieu: NhapBaiViet) => {
    const thongBaoLoi: Record<keyof NhapBaiViet, string> = {
      tieuDe: "",
      tacGia: "",
      anhThuNho: "",
      noiDung: "",
      theLoai: ""
    };

    if (duLieu.tieuDe.trim().length < 10) {
      thongBaoLoi.tieuDe = "Tiêu đề phải có ít nhất 10 ký tự.";
    }
    if (duLieu.tacGia.trim().length < 3) {
      thongBaoLoi.tacGia = "Tác giả phải có ít nhất 3 ký tự.";
    }
    if (duLieu.noiDung.trim().length < 50) {
      thongBaoLoi.noiDung = "Nội dung phải có ít nhất 50 ký tự.";
    }

    if (duLieu.anhThuNho.trim() && !/^https?:\/\//.test(duLieu.anhThuNho)) {
      thongBaoLoi.anhThuNho = "URL thumbnail phải bắt đầu bằng http hoặc https.";
    }

    capNhatLoi(thongBaoLoi);
    return Object.values(thongBaoLoi).every((thongBao) => thongBao === "");
  };

  const guiBieuMau = (suKien: FormEvent<HTMLFormElement>) => {
    suKien.preventDefault();
    const duLieuDaCat: NhapBaiViet = {
      ...giaTri,
      tieuDe: giaTri.tieuDe.trim(),
      tacGia: giaTri.tacGia.trim(),
      anhThuNho: giaTri.anhThuNho.trim(),
      noiDung: giaTri.noiDung.trim()
    };

    if (!kiemTra(duLieuDaCat)) {
      return;
    }

    if (cheDo === "create") {
      taoBaiViet(duLieuDaCat);
      window.alert("Đăng bài thành công!");
      dieuHuong("/");
      return;
    }

    if (!id) {
      window.alert("Không tìm thấy ID bài viết.");
      return;
    }

    const capNhatThanhCong = capNhatBaiViet(id, duLieuDaCat);
    if (capNhatThanhCong) {
      window.alert("Cập nhật thành công!");
      dieuHuong(`/posts/${id}`);
    } else {
      window.alert("Không thể cập nhật bài viết.");
    }
  };

  if (cheDo === "edit" && !baiVietDangSua) {
    return (
      <div className="post-form__missing">
        <p>Không tìm thấy bài viết cần chỉnh sửa.</p>
        <button type="button" onClick={() => dieuHuong("/")}>
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  return (
    <section className="post-form__wrapper">
      <div className="post-form__header">
        <h1>{cheDo === "create" ? "Tạo bài viết mới" : "Chỉnh sửa bài viết"}</h1>
        <p>
          Vui lòng điền đầy đủ thông tin bên dưới để{" "}
          {cheDo === "create" ? "đăng bài mới." : "cập nhật bài viết."}
        </p>
      </div>
      <form className="post-form" onSubmit={guiBieuMau} noValidate>
        <div className="post-form__field">
          <label htmlFor="tieuDe">Tiêu đề *</label>
          <input
            id="tieuDe"
            type="text"
            value={giaTri.tieuDe}
            onChange={(event) =>
              capNhatGiaTri((truocDo) => ({
                ...truocDo,
                tieuDe: event.target.value
              }))
            }
            placeholder="Nhập tiêu đề bài viết"
            required
          />
          {loi.tieuDe && <span className="error">{loi.tieuDe}</span>}
        </div>

        <div className="post-form__field">
          <label htmlFor="tacGia">Tác giả *</label>
          <input
            id="tacGia"
            type="text"
            value={giaTri.tacGia}
            onChange={(event) =>
              capNhatGiaTri((truocDo) => ({
                ...truocDo,
                tacGia: event.target.value
              }))
            }
            placeholder="Nhập tên tác giả"
            required
          />
          {loi.tacGia && <span className="error">{loi.tacGia}</span>}
        </div>

        <div className="post-form__field">
          <label htmlFor="anhThuNho">URL ảnh thumbnail</label>
          <input
            id="anhThuNho"
            type="url"
            value={giaTri.anhThuNho}
            onChange={(event) =>
              capNhatGiaTri((truocDo) => ({
                ...truocDo,
                anhThuNho: event.target.value
              }))
            }
            placeholder="https://example.com/image.jpg"
          />
          {loi.anhThuNho && <span className="error">{loi.anhThuNho}</span>}
        </div>

        <div className="post-form__field">
          <label htmlFor="theLoai">Thể loại</label>
          <select
            id="theLoai"
            value={giaTri.theLoai}
            onChange={(event) =>
              capNhatGiaTri((truocDo) => ({
                ...truocDo,
                theLoai: event.target.value as TheLoai
              }))
            }
          >
            {cacTheLoai.map((theLoai) => (
              <option key={theLoai} value={theLoai}>
                {theLoai}
              </option>
            ))}
          </select>
        </div>

        <div className="post-form__field">
          <label htmlFor="noiDung">Nội dung *</label>
          <textarea
            id="noiDung"
            rows={10}
            value={giaTri.noiDung}
            onChange={(event) =>
              capNhatGiaTri((truocDo) => ({
                ...truocDo,
                noiDung: event.target.value
              }))
            }
            placeholder="Nhập nội dung bài viết"
            required
          />
          {loi.noiDung && <span className="error">{loi.noiDung}</span>}
        </div>

        <div className="post-form__actions">
          <button
            type="button"
            className="secondary"
            onClick={() => {
              if (cheDo === "edit" && id) {
                dieuHuong(`/posts/${id}`);
              } else {
                dieuHuong("/");
              }
            }}
          >
            Hủy
          </button>
          <button type="submit">
            {cheDo === "create" ? "Đăng bài" : "Cập nhật"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default PostForm;
