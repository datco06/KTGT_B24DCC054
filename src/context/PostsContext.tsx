import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";
import { baiVietKhoiTao } from "../data/posts";
import { BaiViet, NhapBaiViet } from "../types";

interface GiaTriNguCanhBaiViet {
  danhSachBaiViet: BaiViet[];
  taoBaiViet: (duLieu: NhapBaiViet) => BaiViet;
  capNhatBaiViet: (id: string, duLieu: NhapBaiViet) => BaiViet | undefined;
  xoaBaiViet: (id: string) => boolean;
  timBaiVietTheoId: (id: string) => BaiViet | undefined;
}

const NguCanhBaiViet = createContext<GiaTriNguCanhBaiViet | undefined>(
  undefined
);

export const NguCanhBaiVietProvider = ({
  children
}: {
  children: ReactNode;
}) => {
  const [danhSachBaiViet, setDanhSachBaiViet] =
    useState<BaiViet[]>(baiVietKhoiTao);

  const taoBaiViet = useCallback((duLieu: NhapBaiViet) => {
    const baiVietMoi: BaiViet = {
      id: crypto.randomUUID(),
      ngayDang: new Date().toISOString().split("T")[0],
      ...duLieu
    };
    setDanhSachBaiViet((truocDo) => [baiVietMoi, ...truocDo]);
    return baiVietMoi;
  }, []);

  const capNhatBaiViet = useCallback((id: string, duLieu: NhapBaiViet) => {
    let baiVietCapNhat: BaiViet | undefined;
    setDanhSachBaiViet((truocDo) =>
      truocDo.map((baiViet) => {
        if (baiViet.id === id) {
          baiVietCapNhat = { ...baiViet, ...duLieu };
          return baiVietCapNhat;
        }
        return baiViet;
      })
    );
    return baiVietCapNhat;
  }, []);

  const xoaBaiViet = useCallback((id: string) => {
    let daXoa = false;
    setDanhSachBaiViet((truocDo) => {
      const ketQua = truocDo.filter((baiViet) => baiViet.id !== id);
      daXoa = ketQua.length !== truocDo.length;
      return ketQua;
    });
    return daXoa;
  }, []);

  const timBaiVietTheoId = useCallback(
    (id: string) => danhSachBaiViet.find((baiViet) => baiViet.id === id),
    [danhSachBaiViet]
  );

  const giaTri = useMemo(
    () => ({
      danhSachBaiViet,
      taoBaiViet,
      capNhatBaiViet,
      xoaBaiViet,
      timBaiVietTheoId
    }),
    [danhSachBaiViet, taoBaiViet, capNhatBaiViet, xoaBaiViet, timBaiVietTheoId]
  );

  return (
    <NguCanhBaiViet.Provider value={giaTri}>{children}</NguCanhBaiViet.Provider>
  );
};

export const useBaiViet = () => {
  const nguCanh = useContext(NguCanhBaiViet);
  if (!nguCanh) {
    throw new Error("useBaiViet phải được sử dụng bên trong NguCanhBaiVietProvider");
  }
  return nguCanh;
};
