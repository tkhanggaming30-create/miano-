/**
 * MINANO PIANO - Dữ liệu Kho Đàn Piano Cơ Nhật Bản
 * Hướng dẫn chỉnh sửa:
 * - priceMin / priceMax: tính theo đơn vị TRIỆU ĐỒNG (dùng cho bộ lọc ngân sách).
 * - youtubeUrl: dán link YouTube test âm thanh mộc nếu có (vd: "https://www.youtube.com/embed/MA_VIDEO"), để "" nếu chưa quay.
 * - image: thay bằng đường dẫn ảnh chụp thật từng model khi bạn chụp xong.
 */

const PIANO_PRODUCTS = [
  {
    id: "yamaha-u3h",
    name: "Yamaha U3H",
    brand: "Yamaha",
    sizeGroup: "U3",
    heightCm: 131,
    heightLabel: "~131 cm (Size U3)",
    finish: "Màu đen bóng (Polished Ebony)",
    priceMin: 30, // LƯU Ý: Kiểm tra lại khoảng giá U3H so với U2H
    priceMax: 50,
    priceDisplay: "30.000.000 – 50.000.000đ",
    warranty: "10 năm",
    badge: "Tiêu chuẩn biểu diễn",
    tone: "Sáng vang, nội lực mạnh, dây trầm dài cho tiếng bass sâu và độ ngân rộng; phím đầm tay, dễ kiểm soát sắc thái.",
    idealFor: "Học viên luyện thi, giáo viên nhạc, người chơi lâu năm và phòng khách rộng từ 20m² trở lên.",
    image: "./assets/pianos/yamaha-u3h-home.jpg",
    gallery: [
      "./assets/pianos/yamaha-u3h-home.jpg",
      "./assets/pianos/yamaha-lam-go.jpg",
      "./assets/workshop/atlas-action.jpg"
    ],
    youtubeUrl: ""
  },
  {
    id: "yamaha-u2h",
    name: "Yamaha U2H",
    brand: "Yamaha",
    sizeGroup: "U2",
    heightCm: 127,
    heightLabel: "~127 cm (Size U2)",
    finish: "Màu đen bóng (Polished Ebony)",
    priceMin: 35,
    priceMax: 55,
    priceDisplay: "35.000.000 – 55.000.000đ",
    warranty: "5 – 10 năm",
    badge: "Cân bằng kích thước & âm vang",
    tone: "Sáng vang hơn U1, dải trầm có độ dày và độ ngân rõ rệt; phím chắc tay, phản hồi lực tốt.",
    idealFor: "Phòng khách vừa (18–25m²), học viên chơi nghiêm túc muốn âm thanh dày nhưng không quá cồng kềnh.",
    image: "./assets/pianos/yamaha-lam-go.jpg",
    gallery: [
      "./assets/pianos/yamaha-lam-go.jpg",
      "./assets/pianos/yamaha-u3h-home.jpg"
    ],
    youtubeUrl: ""
  },
  {
    id: "yamaha-u1h",
    name: "Yamaha U1H",
    brand: "Yamaha",
    sizeGroup: "U1",
    heightCm: 121,
    heightLabel: "~121 cm (Size U1)",
    finish: "Màu đen bóng (Polished Ebony)",
    priceMin: 30,
    priceMax: 50,
    priceDisplay: "30.000.000 – 50.000.000đ",
    warranty: "5 – 10 năm",
    badge: "Phụ huynh chọn nhiều nhất",
    tone: "Âm thanh trong trẻo, sắc nét và cân bằng đều các dải; bộ máy ổn định, phím nhạy và nảy tốt.",
    idealFor: "Phụ huynh cần cây đàn cơ bền bỉ, giữ giá tốt cho con học lâu dài trong không gian vừa và nhỏ.",
    image: "./assets/pianos/yamaha-u3h-home.jpg",
    gallery: [
      "./assets/pianos/yamaha-u3h-home.jpg"
    ],
    youtubeUrl: ""
  },
  {
    id: "yamaha-u1e",
    name: "Yamaha U1E",
    brand: "Yamaha",
    sizeGroup: "U1",
    heightCm: 121,
    heightLabel: "~121 cm (Size U1)",
    finish: "Màu đen bóng (Polished Ebony)",
    priceMin: 30,
    priceMax: 50,
    priceDisplay: "30.000.000 – 50.000.000đ",
    warranty: "5 năm",
    badge: "Dễ tiếp cận cho người mới",
    tone: "Tiếng mộc mạc, trong sáng, độ vang gọn không bị dội; phím nhẹ đến trung bình, dễ làm quen.",
    idealFor: "Bé mới bắt đầu học, phòng ngủ hoặc căn hộ nhỏ (10–18m²), ưu tiên ngân sách tiết kiệm.",
    image: "./assets/pianos/yamaha-lam-go.jpg",
    gallery: [
      "./assets/pianos/yamaha-lam-go.jpg"
    ],
    youtubeUrl: ""
  },
  {
    id: "kawai-bl51",
    name: "Kawai BL51",
    brand: "Kawai",
    sizeGroup: "U2",
    heightCm: 127,
    heightLabel: "~127 cm (Tương đương U2)",
    finish: "Màu đen bóng (Polished Ebony)",
    priceMin: 25,
    priceMax: 40,
    priceDisplay: "25.000.000 – 40.000.000đ",
    warranty: "5 – 10 năm",
    badge: "Chất âm trầm ấm đặc trưng",
    tone: "Chất âm trầm ấm, dày dặn và êm dịu đặc trưng của Kawai; phím có độ đầm giúp rèn luyện lực ngón rất tốt.",
    idealFor: "Người yêu thích nhạc cổ điển, bán cổ điển, chuộng tiếng đàn ấm tai trong không gian phòng vừa.",
    image: "./assets/pianos/yamaha-u3h-home.jpg",
    gallery: [
      "./assets/pianos/yamaha-u3h-home.jpg",
      "./assets/workshop/atlas-action.jpg"
    ],
    youtubeUrl: ""
  },
  {
    id: "kawai-ku3d",
    name: "Kawai KU3D",
    brand: "Kawai",
    sizeGroup: "U3",
    heightCm: 131,
    heightLabel: "~131 cm (Tương đương U3)",
    finish: "Màu đen bóng (Polished Ebony)",
    priceMin: 25,
    priceMax: 40,
    priceDisplay: "25.000.000 – 40.000.000đ",
    warranty: "5 năm",
    badge: "Size 131cm giá tối ưu",
    tone: "Âm sắc ấm dày, độ vang lớn nhờ thùng đàn cao 131cm; cảm giác phím đầm chắc và chân thực.",
    idealFor: "Khách muốn trải nghiệm độ vang rộng của dòng đàn cao 131cm với mức đầu tư hợp lý.",
    image: "./assets/pianos/yamaha-lam-go.jpg",
    gallery: [
      "./assets/pianos/yamaha-lam-go.jpg"
    ],
    youtubeUrl: ""
  },
  {
    id: "kawai-ns25",
    name: "Kawai NS25",
    brand: "Kawai",
    sizeGroup: "U1",
    heightCm: 125,
    heightLabel: "~125 cm (Tầm trung U1–U2)",
    finish: "Màu đen bóng (Polished Ebony)",
    priceMin: 30,
    priceMax: 50,
    priceDisplay: "30.000.000 – 50.000.000đ",
    warranty: "5 – 10 năm",
    badge: "Bộ máy đời mới, phím mượt",
    tone: "Ấm áp nhưng thoát tiếng sáng và hiện đại hơn các dòng đời sâu; bộ máy đời mới hơn, phím mượt và ít mỏi tay.",
    idealFor: "Gia đình ở căn hộ/nhà phố cần kích thước gọn vừa, người mới học đến trình độ trung cấp.",
    image: "./assets/pianos/yamaha-u3h-home.jpg",
    gallery: [
      "./assets/pianos/yamaha-u3h-home.jpg"
    ],
    youtubeUrl: ""
  }
];
