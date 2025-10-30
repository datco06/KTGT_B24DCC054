export type TheLoai =
  | "Công nghệ"
  | "Du lịch"
  | "Ẩm thực"
  | "Đời sống"
  | "Khác";

export interface BaiViet {
  id: string;
  tieuDe: string;
  tacGia: string;
  anhThuNho: string;
  noiDung: string;
  theLoai: TheLoai;
  ngayDang: string;
}

export interface NhapBaiViet {
  tieuDe: string;
  tacGia: string;
  anhThuNho: string;
  noiDung: string;
  theLoai: TheLoai;
}
