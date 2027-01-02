import React from "react";
import { Composition, Folder } from "remotion";
import { BRAND_INTRO, BrandIntro, brandIntroDefaultProps } from "./compositions/BrandIntro";
import { TAP1_FALLBACK_SECONDS, Tap1CoPhieuLaGi, calculateTap1Metadata, tap1DefaultProps } from "./compositions/Tap1";
import { TAP2_FALLBACK_SECONDS, Tap2CoTucLaGi, calculateTap2Metadata, tap2DefaultProps } from "./compositions/Tap2";
import { TAP3_FALLBACK_SECONDS, Tap3QuyTacLo100, calculateTap3Metadata, tap3DefaultProps } from "./compositions/Tap3";
import { TAP4_FALLBACK_SECONDS, Tap4DocBangGia, calculateTap4Metadata, tap4DefaultProps } from "./compositions/Tap4";
import { TAP5_FALLBACK_SECONDS, Tap5CacLoaiLenh, calculateTap5Metadata, tap5DefaultProps } from "./compositions/Tap5";
import { TAP6_FALLBACK_SECONDS, Tap6QuyTacGiaoDich, calculateTap6Metadata, tap6DefaultProps } from "./compositions/Tap6";
import { TAP8_FALLBACK_SECONDS, Tap8PhiVaThue, calculateTap8Metadata, tap8DefaultProps } from "./compositions/Tap8";
import { TAP9_FALLBACK_SECONDS, Tap9LaiKep, calculateTap9Metadata, tap9DefaultProps } from "./compositions/Tap9";
import {
  PaperTradingTutorial,
  TUTORIAL,
  TUTORIAL_FALLBACK_SECONDS,
  calculatePaperTradingTutorialMetadata,
  paperTradingTutorialDefaultProps,
} from "./compositions/PaperTradingTutorial";
import { NhapMon11, nhapMon11DefaultProps } from "./compositions/NhapMon11";
import { NguoiMoiPreview, NguoiMoiPreviewProps, NguoiMoiVideo, NguoiMoiVideoProps, calculateNguoiMoiMetadata } from "./compositions/mxh/NguoiMoi";
import { CoBan11Mxh } from "./compositions/mxh/CoBan11Mxh";
import { LamPhatPreview, LamPhatPreviewProps, LamPhatVideo, LamPhatVideoProps, calculateLamPhatMetadata } from "./compositions/mxh/LamPhat";
import { KinhTePreview, KinhTePreviewProps, KinhTeVideo, KinhTeVideoProps, calculateKinhTeMetadata } from "./compositions/mxh/KinhTeVietNam";
import { DoLaMy1 } from "./compositions/mxh/DoLaMy1";
import { DoLaMy2 } from "./compositions/mxh/DoLaMy2";
import { Fpt } from "./compositions/mxh/Fpt";
import { Pnj } from "./compositions/mxh/Pnj";
import { PnjNgan } from "./compositions/mxh/PnjNgan";
import { S1Tap1 } from "./compositions/mxh/S1Tap1";
import { S1Tap2 } from "./compositions/mxh/S1Tap2";
import { S1Tap3 } from "./compositions/mxh/S1Tap3";
import { S1Tap4 } from "./compositions/mxh/S1Tap4";
import { S1Tap4SoTay, S1Tap4SoTayHost, S1Tap4SoTayKe } from "./compositions/mxh/S1Tap4SoTay";
import { S1Tap4MoDau, type MoDauProps } from "./compositions/mxh/S1Tap4MoDau";
import { S1Tap4V4 } from "./compositions/mxh/S1Tap4V4";
import { S1Tap5 } from "./compositions/mxh/S1Tap5";
import { S1Tap6 } from "./compositions/mxh/S1Tap6";
import { S1Tap6V2, S1Tap6V2Thumb } from "./compositions/mxh/S1Tap6V2";
import type { S1Tap6V2ThumbProps } from "./compositions/mxh/S1Tap6V2";
import { S1Tap6V3 } from "./compositions/mxh/S1Tap6V3";
import { S1Tap6V31, S1Tap6V31Bia } from "./compositions/mxh/S1Tap6V31";
import { S1Tap3V4, S1Tap3V4HookA, S1Tap3V4HookB, S1Tap3V4Thumb } from "./compositions/mxh/S1Tap3V4";
import type { V4VideoProps } from "./compositions/mxh/v4/kit";
import { DongEuro1 } from "./compositions/mxh/DongEuro1";
import { DongEuro2 } from "./compositions/mxh/DongEuro2";
import { DongYen } from "./compositions/mxh/DongYen";
import { WyckoffChuong1 } from "./compositions/mxh/WyckoffChuong1";
import { V4C1Props, WyckoffChuong1V4 } from "./compositions/mxh/WyckoffChuong1V4";
import { WyckoffV4HaiDay } from "./compositions/mxh/WyckoffV4HaiDay";
import { GiaiMaWyckoff01 } from "./compositions/mxh/GiaiMaWyckoff01";
import { CAY_NEN_DO_KHUNG, CayNenDo } from "./compositions/mxh/CayNenDo";
import { CAY_NEN_DO_DOC_KHUNG, CayNenDoDoc } from "./compositions/mxh/CayNenDoDoc";
import { CAY_NEN_DO_NGANG_CO, CAY_NEN_DO_NGANG_KHUNG, CayNenDoNgang } from "./compositions/mxh/CayNenDoNgang";
import type { SeriesPreviewProps, SeriesVideoProps } from "./compositions/mxh/dola/kit";
import { PAPER } from "./paper/look";
import { CARTOON_VIDEO, calculateCartoonMetadata } from "./cartoon/timeline";
import { CartoonVideo } from "./cartoon/CartoonVideo";
import { Bai12, Bai13, Bai14 } from "./compositions/nhap-mon/Chuong1";
import { Bai21, Bai22, Bai23, Bai24, Bai25 } from "./compositions/nhap-mon/Chuong2";
import { Bai31, Bai32, Bai33, Bai34 } from "./compositions/nhap-mon/Chuong3";
import { Bai41, Bai42, Bai43, Bai44 } from "./compositions/nhap-mon/Chuong4";
import { Bai51, Bai52, Bai53 } from "./compositions/nhap-mon/Chuong5";
import { Bai11 as CoBan11, Bai12 as CoBan12, Bai13 as CoBan13, Bai14 as CoBan14 } from "./compositions/co-ban/Chuong1";
import { Bai11 as Wyckoff11, Bai12 as Wyckoff12, Bai13 as Wyckoff13, Bai14 as Wyckoff14, Bai15 as Wyckoff15, Bai16 as Wyckoff16, Bai17 as Wyckoff17 } from "./compositions/wyckoff/Chuong1";
import { DayDu11 as WyckoffDayDu11 } from "./compositions/wyckoff/DayDu11";
import { DayDu12 as WyckoffDayDu12 } from "./compositions/wyckoff/DayDu12";
import { DayDu13 as WyckoffDayDu13 } from "./compositions/wyckoff/DayDu13";
import { DayDu14 as WyckoffDayDu14 } from "./compositions/wyckoff/DayDu14";
import { DayDu15 as WyckoffDayDu15 } from "./compositions/wyckoff/DayDu15";
import { DayDu16 as WyckoffDayDu16 } from "./compositions/wyckoff/DayDu16";
import { DayDu17 as WyckoffDayDu17 } from "./compositions/wyckoff/DayDu17";
import { baiKichBan } from "./compositions/wyckoff/BaiKichBan";
import { BAI_CHUONG_2 } from "./compositions/wyckoff/baiChuong2";
import { BAI_CHUONG_3 } from "./compositions/wyckoff/baiChuong3";
import { BAI_CHUONG_4 } from "./compositions/wyckoff/baiChuong4";
import { BAI_CHUONG_5 } from "./compositions/wyckoff/baiChuong5";
import { BAI_CHUONG_6 } from "./compositions/wyckoff/baiChuong6";
import { LESSON_VIDEO, LessonProps, calculateLessonMetadata } from "./lib/lesson";
import { MauBanPhanTich } from "./compositions/co-ban/MauBanPhanTich";
import { Bai21 as CoBanDayDu21 } from "./compositions/co-ban/Chuong2";
import { Bai22 as CoBanDayDu22 } from "./compositions/co-ban/Chuong2Bai22";
import { Bai23 as CoBanDayDu23 } from "./compositions/co-ban/Chuong2Bai23";
import { Bai24 as CoBanDayDu24 } from "./compositions/co-ban/Chuong2Bai24";
import { Bai25 as CoBanDayDu25 } from "./compositions/co-ban/Chuong2Bai25";
import { Bai31 as CoBanDayDu31 } from "./compositions/co-ban/Chuong3Bai31";
import { Bai63 as CoBanDayDu63 } from "./compositions/co-ban/Chuong6Bai63";
import { Bai62 as CoBanDayDu62 } from "./compositions/co-ban/Chuong6Bai62";
import { Bai61 as CoBanDayDu61 } from "./compositions/co-ban/Chuong6Bai61";
import { Bai55 as CoBanDayDu55 } from "./compositions/co-ban/Chuong5Bai55";
import { Bai54 as CoBanDayDu54 } from "./compositions/co-ban/Chuong5Bai54";
import { Bai53 as CoBanDayDu53 } from "./compositions/co-ban/Chuong5Bai53";
import { Bai52 as CoBanDayDu52 } from "./compositions/co-ban/Chuong5Bai52";
import { Bai51 as CoBanDayDu51 } from "./compositions/co-ban/Chuong5Bai51";
import { Bai43 as CoBanDayDu43 } from "./compositions/co-ban/Chuong4Bai43";
import { Bai42 as CoBanDayDu42 } from "./compositions/co-ban/Chuong4Bai42";
import { Bai41 as CoBanDayDu41 } from "./compositions/co-ban/Chuong4Bai41";
import { Bai34 as CoBanDayDu34 } from "./compositions/co-ban/Chuong3Bai34";
import { Bai33 as CoBanDayDu33 } from "./compositions/co-ban/Chuong3Bai33";
import { Bai32 as CoBanDayDu32 } from "./compositions/co-ban/Chuong3Bai32";
import { VIDEO } from "./theme";

// Bài khóa Nhập môn từ 1.2: mã bài (thư mục public/nhap-mon/<mã>) và component.
const NHAP_MON: [string, React.FC<LessonProps>][] = [
  ["1-2", Bai12], ["1-3", Bai13], ["1-4", Bai14],
  ["2-1", Bai21], ["2-2", Bai22], ["2-3", Bai23], ["2-4", Bai24], ["2-5", Bai25],
  ["3-1", Bai31], ["3-2", Bai32], ["3-3", Bai33], ["3-4", Bai34],
  ["4-1", Bai41], ["4-2", Bai42], ["4-3", Bai43], ["4-4", Bai44],
  ["5-1", Bai51], ["5-2", Bai52], ["5-3", Bai53],
];

// Bài khóa Phân tích cơ bản doanh nghiệp: mã bài (thư mục public/co-ban/<mã>) và component.
const CO_BAN: [string, React.FC<LessonProps>][] = [
  ["1-1", CoBan11], ["1-2", CoBan12], ["1-3", CoBan13], ["1-4", CoBan14],
];

// Bài khóa Phương pháp Wyckoff dựng theo khung Remotion (thư mục public/wyckoff/<mã>); các bài khác dựng từ slide.
const WYCKOFF: [string, React.FC<LessonProps>][] = [
  ["1-1", Wyckoff11], ["1-2", Wyckoff12], ["1-3", Wyckoff13], ["1-4", Wyckoff14], ["1-5", Wyckoff15], ["1-6", Wyckoff16], ["1-7", Wyckoff17],
];

// Bài có thêm bản dọc 9:16 (thêm mã bài vào đây để dựng bản dọc).
const NHAP_MON_DOC = NHAP_MON.filter(([lesson]) => ["4-1"].includes(lesson));

// ID composition của Remotion chỉ nhận chữ, số và dấu "-", nên dùng Tap1-CoPhieuLaGi.
const WYCKOFF_C2 = BAI_CHUONG_2.map((b) => ({ ma: b.ma.replace(".", "-"), C: baiKichBan(b) }));
const WYCKOFF_C3 = BAI_CHUONG_3.map((b) => ({ ma: b.ma.replace(".", "-"), C: baiKichBan(b) }));
const WYCKOFF_C4 = BAI_CHUONG_4.map((b) => ({ ma: b.ma.replace(".", "-"), C: baiKichBan(b) }));
const WYCKOFF_C5 = BAI_CHUONG_5.map((b) => ({ ma: b.ma.replace(".", "-"), C: baiKichBan(b) }));
const WYCKOFF_C6 = BAI_CHUONG_6.map((b) => ({ ma: b.ma.replace(".", "-"), C: baiKichBan(b) }));

export const RemotionRoot: React.FC = () => (
  <>
  <Folder name="Thuong-hieu">
    {/* Intro Paper2Pro + nhân vật Minh, khổ dọc 9:16; không cần âm thanh (render thử Studio) */}
    <Composition
      id="Paper2Pro-Intro"
      component={BrandIntro}
      width={BRAND_INTRO.width}
      height={BRAND_INTRO.height}
      fps={BRAND_INTRO.fps}
      durationInFrames={BRAND_INTRO.seconds * BRAND_INTRO.fps}
      defaultProps={brandIntroDefaultProps}
    />
  </Folder>
  <Folder name="Huong-dan-tinh-nang">
    {/* Video ngang hướng dẫn trang Đầu tư giả lập: quay bằng scripts/record_paper_demo.py */}
    <Composition
      id="PaperTradingTutorial"
      component={PaperTradingTutorial}
      width={TUTORIAL.width}
      height={TUTORIAL.height}
      fps={TUTORIAL.fps}
      durationInFrames={TUTORIAL_FALLBACK_SECONDS * TUTORIAL.fps}
      defaultProps={paperTradingTutorialDefaultProps}
      calculateMetadata={calculatePaperTradingTutorialMetadata}
    />
  </Folder>
  <Folder name="Khoa-hoc-Nhap-mon">
    {/* Video ngang 1920x1080 cho tab Video của khóa học, cùng khổ với video khóa Wyckoff */}
    <Composition
      id="NhapMon-1-1"
      component={NhapMon11}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={nhapMon11DefaultProps}
      calculateMetadata={calculateLessonMetadata}
    />
    {NHAP_MON.map(([lesson, component]) => (
      <Composition
        key={lesson}
        id={`NhapMon-${lesson}`}
        component={component}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `nhap-mon/${lesson}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
  </Folder>
  <Folder name="Khoa-hoc-Co-ban">
    {/* Khóa Phân tích cơ bản doanh nghiệp, cùng khổ ngang và bộ khung với khóa Nhập môn */}
    {CO_BAN.map(([lesson, component]) => (
      <Composition
        key={lesson}
        id={`CoBan-${lesson}`}
        component={component}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `co-ban/${lesson}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
    {/* Bản giảng đầy đủ phong cách "Bàn phân tích" (docs/khoa-co-ban.md) */}
    <Composition
      id="CoBan-2-1"
      component={CoBanDayDu21}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/2-1", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-2-2"
      component={CoBanDayDu22}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/2-2", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-2-3"
      component={CoBanDayDu23}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/2-3", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-2-4"
      component={CoBanDayDu24}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/2-4", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-2-5"
      component={CoBanDayDu25}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/2-5", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-3-1"
      component={CoBanDayDu31}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/3-1", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-3-2"
      component={CoBanDayDu32}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/3-2", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-3-3"
      component={CoBanDayDu33}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/3-3", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-3-4"
      component={CoBanDayDu34}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/3-4", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-4-1"
      component={CoBanDayDu41}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/4-1", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-4-2"
      component={CoBanDayDu42}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/4-2", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-4-3"
      component={CoBanDayDu43}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/4-3", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-5-1"
      component={CoBanDayDu51}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/5-1", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-5-2"
      component={CoBanDayDu52}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/5-2", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-5-3"
      component={CoBanDayDu53}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/5-3", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-5-4"
      component={CoBanDayDu54}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/5-4", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-5-5"
      component={CoBanDayDu55}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/5-5", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-6-1"
      component={CoBanDayDu61}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/6-1", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-6-2"
      component={CoBanDayDu62}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/6-2", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="CoBan-6-3"
      component={CoBanDayDu63}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/6-3", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    {/* Mẫu phong cách "Bàn phân tích" cho bản giảng đầy đủ (docs/khoa-co-ban.md) */}
    <Composition
      id="CoBan-Mau-2-1"
      component={MauBanPhanTich}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/mau-2-1", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
  </Folder>
  <Folder name="Khoa-hoc-Wyckoff">
    {/* Khóa Phương pháp Wyckoff theo phong cách khóa Phân tích cơ bản, có logo FinMầm */}
    {WYCKOFF.map(([lesson, component]) => (
      <Composition
        key={lesson}
        id={`Wyckoff-${lesson}`}
        component={component}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `wyckoff/${lesson}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
  </Folder>
  <Folder name="Khoa-hoc-Wyckoff-day-du">
    {/* Bản giảng đầy đủ phong cách "Bàn phân tích" (docs/khoa-wyckoff.md); thư mục public/wyckoff/day-du-<mã> */}
    <Composition
      id="Wyckoff-day-du-1-1"
      component={WyckoffDayDu11}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "wyckoff/day-du-1-1", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="Wyckoff-day-du-1-2"
      component={WyckoffDayDu12}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "wyckoff/day-du-1-2", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="Wyckoff-day-du-1-3"
      component={WyckoffDayDu13}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "wyckoff/day-du-1-3", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="Wyckoff-day-du-1-4"
      component={WyckoffDayDu14}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "wyckoff/day-du-1-4", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="Wyckoff-day-du-1-5"
      component={WyckoffDayDu15}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "wyckoff/day-du-1-5", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="Wyckoff-day-du-1-6"
      component={WyckoffDayDu16}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "wyckoff/day-du-1-6", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    <Composition
      id="Wyckoff-day-du-1-7"
      component={WyckoffDayDu17}
      width={LESSON_VIDEO.width}
      height={LESSON_VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "wyckoff/day-du-1-7", spec: null, scenes: null }}
      calculateMetadata={calculateLessonMetadata}
    />
    {/* Chương 2 dựng từ file kịch bản scripts/wyckoff/day-du/chuong2/ */}
    {WYCKOFF_C2.map(({ ma, C }) => (
      <Composition
        key={ma}
        id={`Wyckoff-day-du-${ma}`}
        component={C}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `wyckoff/day-du-${ma}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
    {/* Chương 3 dựng từ file kịch bản scripts/wyckoff/day-du/chuong3/ */}
    {WYCKOFF_C3.map(({ ma, C }) => (
      <Composition
        key={ma}
        id={`Wyckoff-day-du-${ma}`}
        component={C}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `wyckoff/day-du-${ma}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
    {WYCKOFF_C4.map(({ ma, C }) => (
      <Composition
        key={ma}
        id={`Wyckoff-day-du-${ma}`}
        component={C}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `wyckoff/day-du-${ma}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
    {WYCKOFF_C5.map(({ ma, C }) => (
      <Composition
        key={ma}
        id={`Wyckoff-day-du-${ma}`}
        component={C}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `wyckoff/day-du-${ma}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
    {WYCKOFF_C6.map(({ ma, C }) => (
      <Composition
        key={ma}
        id={`Wyckoff-day-du-${ma}`}
        component={C}
        width={LESSON_VIDEO.width}
        height={LESSON_VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `wyckoff/day-du-${ma}`, spec: null, scenes: null }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
  </Folder>
  <Folder name="Khoa-hoc-Wyckoff-doc">
    {/* Khổ dọc 9:16 cho mạng xã hội: cùng audio, kịch bản và cảnh với bản ngang, chỉ đổi bố cục */}
    {WYCKOFF.map(([lesson, component]) => (
      <Composition
        key={lesson}
        id={`Wyckoff-${lesson}-doc`}
        component={component}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `wyckoff/${lesson}`, spec: null, scenes: null, vertical: true }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
  </Folder>
  <Folder name="Khoa-hoc-Co-ban-doc">
    {/* Khổ dọc 9:16 cho mạng xã hội: cùng audio, kịch bản và cảnh với bản ngang, chỉ đổi bố cục */}
    {CO_BAN.map(([lesson, component]) => (
      <Composition
        key={lesson}
        id={`CoBan-${lesson}-doc`}
        component={component}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `co-ban/${lesson}`, spec: null, scenes: null, vertical: true }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
  </Folder>
  <Folder name="Mang-xa-hoi">
    {/* Bản đăng mạng xã hội 9:16: kịch bản riêng, logo Paper2Pro, kết bằng lời gọi follow (docs/marketing.md) */}
    <Composition
      id="MXH-CoBan-1-1"
      component={CoBan11Mxh}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={LESSON_VIDEO.fps}
      durationInFrames={60 * LESSON_VIDEO.fps}
      defaultProps={{ lessonDir: "co-ban/1-1-mxh", spec: null, scenes: null, vertical: true }}
      calculateMetadata={calculateLessonMetadata}
    />
    {/* Phong cách Sổ tay giấy (src/paper/): ảnh mẫu từng cảnh của video "Nhà đầu tư mới" */}
    <Composition
      id="MXH-NguoiMoi-Mau"
      component={NguoiMoiPreview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={600}
      defaultProps={{ scene: "hook" } as NguoiMoiPreviewProps}
    />
    {/* Video đầy đủ "Nhà đầu tư mới": giọng Aoede, độ dài theo giọng đọc (scripts/mxh/nguoi-moi/) */}
    <Composition
      id="MXH-NguoiMoi"
      component={NguoiMoiVideo}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={90 * PAPER.fps}
      defaultProps={{ scenes: null } as NguoiMoiVideoProps}
      calculateMetadata={calculateNguoiMoiMetadata}
    />
    {/* "Lạm phát ăn mòn tiền của bạn": giọng Aoede, không nhạc nền (scripts/mxh/lam-phat/) */}
    <Composition
      id="MXH-LamPhat-Mau"
      component={LamPhatPreview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1000}
      defaultProps={{ scene: "hook" } as LamPhatPreviewProps}
    />
    <Composition
      id="MXH-LamPhat"
      component={LamPhatVideo}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={256 * PAPER.fps}
      defaultProps={{ scenes: null } as LamPhatVideoProps}
      calculateMetadata={calculateLamPhatMetadata}
    />
    {/* "Kinh tế Việt Nam: từ thiếu gạo đến mục tiêu 10%": giọng Aoede, không nhạc nền (scripts/mxh/kinh-te-viet-nam/) */}
    <Composition
      id="MXH-KinhTeVietNam-Mau"
      component={KinhTePreview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1300}
      defaultProps={{ scene: "hook" } as KinhTePreviewProps}
    />
    <Composition
      id="MXH-KinhTeVietNam"
      component={KinhTeVideo}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={462 * PAPER.fps}
      defaultProps={{ scenes: null } as KinhTeVideoProps}
      calculateMetadata={calculateKinhTeMetadata}
    />
    {/* "FPT: lãi tăng đều, vốn hóa mất 60%": giọng Aoede, không nhạc nền, ảnh thật Wikimedia Commons (scripts/mxh/fpt/) */}
    <Composition
      id="MXH-PnjNgan-Mau"
      component={PnjNgan.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={900}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-PnjNgan"
      component={PnjNgan.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={90 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={PnjNgan.calculate}
    />
    {/* Seri 1 "Tiền của bạn nên đi đâu?" Tập 1: lạm phát và sức mua (docs/tiktok-series.md, scripts/mxh/s1-01-lam-phat/) */}
    <Composition
      id="MXH-S1Tap1-Mau"
      component={S1Tap1.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={600}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-S1Tap1"
      component={S1Tap1.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={90 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap1.calculate}
    />
      <Composition
      id="MXH-S1Tap2-Mau"
      component={S1Tap2.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={600}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
      <Composition
      id="MXH-S1Tap2"
      component={S1Tap2.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={90 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap2.calculate}
    />
      <Composition
      id="MXH-S1Tap3-Mau"
      component={S1Tap3.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={600}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
      <Composition
      id="MXH-S1Tap3"
      component={S1Tap3.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={90 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap3.calculate}
    />
      <Composition
      id="MXH-S1Tap4-Mau"
      component={S1Tap4.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={700}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
      <Composition
      id="MXH-S1Tap4"
      component={S1Tap4.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={95 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap4.calculate}
    />
      <Composition
      id="MXH-S1Tap4SoTay"
      component={S1Tap4SoTay.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={180 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap4SoTay.calculate}
    />
      <Composition
      id="MXH-S1Tap4SoTayKe"
      component={S1Tap4SoTayKe.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={180 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap4SoTayKe.calculate}
    />
      <Composition
      id="MXH-S1Tap4SoTayHost"
      component={S1Tap4SoTayHost.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={180 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap4SoTayHost.calculate}
    />
      <Composition
      id="MXH-S1Tap4MoDau"
      component={S1Tap4MoDau.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={25 * PAPER.fps}
      defaultProps={{ intro: null, story: null } as MoDauProps}
      calculateMetadata={S1Tap4MoDau.calculate}
    />
      <Composition
      id="MXH-S1Tap5-Mau"
      component={S1Tap5.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={700}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
      <Composition
      id="MXH-S1Tap5"
      component={S1Tap5.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={170 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap5.calculate}
    />
      <Composition
      id="MXH-S1Tap6-Mau"
      component={S1Tap6.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={700}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
      <Composition
      id="MXH-S1Tap6"
      component={S1Tap6.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={196 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap6.calculate}
    />
    <Composition
      id="MXH-S1Tap6V2"
      component={S1Tap6V2.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={84 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap6V2.calculate}
    />
    <Composition
      id="MXH-S1Tap6V2-Bia"
      component={S1Tap6V2Thumb}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1}
      defaultProps={{ kind: "a" } as S1Tap6V2ThumbProps}
    />
    <Composition
      id="MXH-S1Tap6V3"
      component={S1Tap6V3.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={79 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap6V3.calculate}
    />
    <Composition
      id="MXH-S1Tap6V31"
      component={S1Tap6V31.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={79 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={S1Tap6V31.calculate}
    />
    <Composition id="MXH-S1Tap6V31-Bia" component={S1Tap6V31Bia} width={PAPER.width} height={PAPER.height} fps={PAPER.fps} durationInFrames={1} />
      <Composition
      id="MXH-S1Tap4V4"
      component={S1Tap4V4.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={70 * PAPER.fps}
      defaultProps={{ scenes: null } as V4VideoProps}
      calculateMetadata={S1Tap4V4.calculate}
    />
      <Composition
      id="MXH-S1Tap3V4"
      component={S1Tap3V4.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={70 * PAPER.fps}
      defaultProps={{ scenes: null } as V4VideoProps}
      calculateMetadata={S1Tap3V4.calculate}
    />
      <Composition
      id="MXH-S1Tap3V4-HookB"
      component={S1Tap3V4HookB.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={70 * PAPER.fps}
      defaultProps={{ scenes: null } as V4VideoProps}
      calculateMetadata={S1Tap3V4HookB.calculate}
    />
      <Composition
      id="MXH-S1Tap3V4-HookA"
      component={S1Tap3V4HookA.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={70 * PAPER.fps}
      defaultProps={{ scenes: null } as V4VideoProps}
      calculateMetadata={S1Tap3V4HookA.calculate}
    />
      <Composition
      id="MXH-S1Tap3V4-Thumb"
      component={S1Tap3V4Thumb}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1}
    />
      <Composition
      id="MXH-Pnj-Mau"
      component={Pnj.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={900}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-Pnj"
      component={Pnj.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={330 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={Pnj.calculate}
    />
      <Composition
      id="MXH-Fpt-Mau"
      component={Fpt.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={900}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-Fpt"
      component={Fpt.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={330 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={Fpt.calculate}
    />
    {/* "Lịch sử đồng Đô la Mỹ" tập 1: giọng Aoede, không nhạc nền, ảnh thật Wikimedia Commons (scripts/mxh/do-la-my-1/) */}
    <Composition
      id="MXH-DoLaMy1-Mau"
      component={DoLaMy1.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1000}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-DoLaMy1"
      component={DoLaMy1.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={240 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={DoLaMy1.calculate}
    />
    {/* "Lịch sử đồng Đô la Mỹ" tập 2: giọng Aoede, không nhạc nền, ảnh thật Wikimedia Commons (scripts/mxh/do-la-my-2/) */}
    <Composition
      id="MXH-DoLaMy2-Mau"
      component={DoLaMy2.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1000}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-DoLaMy2"
      component={DoLaMy2.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={240 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={DoLaMy2.calculate}
    />
    {/* "Đồng euro" tập 1: giọng Aoede, không nhạc nền (scripts/mxh/dong-euro-1/) */}
    <Composition
      id="MXH-DongEuro1-Mau"
      component={DongEuro1.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1000}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-DongEuro1"
      component={DongEuro1.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={300 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={DongEuro1.calculate}
    />
    {/* "Đồng euro" tập 2: giọng Aoede, không nhạc nền (scripts/mxh/dong-euro-2/) */}
    <Composition
      id="MXH-DongEuro2-Mau"
      component={DongEuro2.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1000}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-DongEuro2"
      component={DongEuro2.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={300 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={DongEuro2.calculate}
    />
    <Composition
      id="MXH-DongYen-Mau"
      component={DongYen.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1000}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-DongYen"
      component={DongYen.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={400 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={DongYen.calculate}
    />
    <Composition
      id="MXH-WyckoffChuong1-Mau"
      component={WyckoffChuong1.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={1000}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-WyckoffChuong1"
      component={WyckoffChuong1.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={400 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={WyckoffChuong1.calculate}
    />
    <Composition
      id="MXH-WyckoffChuong1V4"
      component={WyckoffChuong1V4.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={70 * PAPER.fps}
      defaultProps={{ parts: null } as V4C1Props}
      calculateMetadata={WyckoffChuong1V4.calculate}
    />
    <Composition
      id="MXH-WyckoffChuong1V4-HaiDay"
      component={WyckoffV4HaiDay.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={11 * PAPER.fps}
      defaultProps={{ parts: null } as V4C1Props}
      calculateMetadata={WyckoffV4HaiDay.calculate}
    />
    {/* Giải mã Wyckoff tập 01: Composite Man (Sổ tay giấy, khuôn TikTok an toàn của Seri 1) */}
    <Composition
      id="MXH-GiaiMaWyckoff01-Mau"
      component={GiaiMaWyckoff01.Preview}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={300}
      defaultProps={{ scene: "hook" } as SeriesPreviewProps}
    />
    <Composition
      id="MXH-GiaiMaWyckoff01"
      component={GiaiMaWyckoff01.Video}
      width={PAPER.width}
      height={PAPER.height}
      fps={PAPER.fps}
      durationInFrames={63 * PAPER.fps}
      defaultProps={{ scenes: null } as SeriesVideoProps}
      calculateMetadata={GiaiMaWyckoff01.calculate}
    />
    {/* Video vui "Cây nến đỏ": quay thao tác thật trên paper2pro.com (scripts/mxh/cay-nen-do/) */}
    <Composition id="MXH-CayNenDo" component={CayNenDo} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps} durationInFrames={CAY_NEN_DO_KHUNG} defaultProps={{ vungAnToan: false }} />
    <Composition id="MXH-CayNenDo-Doc" component={CayNenDoDoc} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps} durationInFrames={CAY_NEN_DO_DOC_KHUNG} defaultProps={{ vungAnToan: false }} />
    <Composition id="MXH-CayNenDo-Ngang" component={CayNenDoNgang} {...CAY_NEN_DO_NGANG_CO} fps={VIDEO.fps} durationInFrames={CAY_NEN_DO_NGANG_KHUNG} />
  </Folder>
  <Folder name="Tranh-ke-chuyen">
    {/* Phong cách Tranh kể chuyện: tranh hoạt hình toàn khung, phụ đề từng cụm chữ (src/cartoon/, docs/marketing.md) */}
    <Composition
      id="Tranh-CoBan-1-1"
      component={CartoonVideo}
      width={CARTOON_VIDEO.width}
      height={CARTOON_VIDEO.height}
      fps={CARTOON_VIDEO.fps}
      durationInFrames={60 * CARTOON_VIDEO.fps}
      defaultProps={{ lessonDir: "cartoon/co-ban-1-1", timeline: null }}
      calculateMetadata={calculateCartoonMetadata}
    />
    {/* Series "Hành trình của Minh", tập thử A (episodes/minh-hanh-trinh/c1-03) */}
    <Composition
      id="Minh-C1-03"
      component={CartoonVideo}
      width={CARTOON_VIDEO.width}
      height={CARTOON_VIDEO.height}
      fps={CARTOON_VIDEO.fps}
      durationInFrames={70 * CARTOON_VIDEO.fps}
      defaultProps={{ lessonDir: "cartoon/minh-c1-03", timeline: null }}
      calculateMetadata={calculateCartoonMetadata}
    />
  </Folder>
  <Folder name="Khoa-hoc-Nhap-mon-doc">
    {/* Khổ dọc 9:16 cho mạng xã hội: cùng audio, kịch bản và cảnh với bản ngang, chỉ đổi bố cục */}
    {NHAP_MON_DOC.map(([lesson, component]) => (
      <Composition
        key={lesson}
        id={`NhapMon-${lesson}-doc`}
        component={component}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={LESSON_VIDEO.fps}
        durationInFrames={60 * LESSON_VIDEO.fps}
        defaultProps={{ lessonDir: `nhap-mon/${lesson}`, spec: null, scenes: null, vertical: true }}
        calculateMetadata={calculateLessonMetadata}
      />
    ))}
  </Folder>
  <Folder name="Nhap-mon-chung-khoan">
    <Composition
      id="Tap1-CoPhieuLaGi"
      component={Tap1CoPhieuLaGi}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP1_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap1DefaultProps}
      calculateMetadata={calculateTap1Metadata}
    />
    <Composition
      id="Tap2-CoTucLaGi"
      component={Tap2CoTucLaGi}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP2_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap2DefaultProps}
      calculateMetadata={calculateTap2Metadata}
    />
    <Composition
      id="Tap3-QuyTacLo100"
      component={Tap3QuyTacLo100}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP3_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap3DefaultProps}
      calculateMetadata={calculateTap3Metadata}
    />
    <Composition
      id="Tap4-DocBangGia"
      component={Tap4DocBangGia}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP4_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap4DefaultProps}
      calculateMetadata={calculateTap4Metadata}
    />
    <Composition
      id="Tap5-CacLoaiLenh"
      component={Tap5CacLoaiLenh}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP5_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap5DefaultProps}
      calculateMetadata={calculateTap5Metadata}
    />
    <Composition
      id="Tap6-QuyTacGiaoDich"
      component={Tap6QuyTacGiaoDich}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP6_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap6DefaultProps}
      calculateMetadata={calculateTap6Metadata}
    />
    <Composition
      id="Tap8-PhiVaThue"
      component={Tap8PhiVaThue}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP8_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap8DefaultProps}
      calculateMetadata={calculateTap8Metadata}
    />
    <Composition
      id="Tap9-LaiKep"
      component={Tap9LaiKep}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TAP9_FALLBACK_SECONDS * VIDEO.fps}
      defaultProps={tap9DefaultProps}
      calculateMetadata={calculateTap9Metadata}
    />
  </Folder>
  </>
);
