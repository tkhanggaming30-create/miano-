/**
 * MINANO PIANO - Tệp dữ liệu trung tâm (Tách rời khỏi giao diện HTML)
 * Mọi thay đổi về số điện thoại, danh sách đàn nổi bật, ảnh bàn giao chỉ cần chỉnh sửa tại đây.
 */

const SITE_DATA = {
  brand: {
    name: "MINANO PIANO",
    tagline: "Đàn Piano Cơ Nhật Bản Tuyển Chọn",
    slogan: "Xóa Bỏ Rào Cản Tài Chính, Chắp Cánh Giấc Mơ Âm Nhạc Việt",
    foundedYear: 2022,
    founder: "Đoàn Quốc Trưởng",
    hotlineDisplay: "0703.475.705",
    hotlineRaw: "0703475705",
    zaloUrl: "https://zalo.me/0703475705",
    facebookUrl: "https://www.facebook.com/aliquan.doan",
    facebookName: "Trưởng Piano",
    tiktokUrl: "https://www.tiktok.com/@truongdoan1003",
    tiktokName: "Trưởng Đoàn",
    address: "Tổ 8/B2/23F Đường Bộ Đội An Điền, Ấp 2, Vĩnh Lộc, TP. Hồ Chí Minh 71821",
    mapsUrl: "https://www.google.com/maps/place/Minano+piano,+nh%E1%BA%ADp+kh%E1%BA%A9u,+s%E1%BB%ADa+ch%E1%BB%AFa+piano/@10.8237028,106.5570577,18z/data=!4m14!1m7!3m6!1s0x31752b16e37ac4ef:0x146c0cb2a3082dbb!2zTWluYW5vIHBpYW5vLCBuaOG6rXAga2jhuql1LCBz4butYSBjaOG7r2EgcGlhbm8!8m2!3d10.8235632!4d106.5580796!16s%2Fg%2F11sc11x1vw!3m5!1s0x31752b16e37ac4ef:0x146c0cb2a3082dbb!8m2!3d10.8235632!4d106.5580796!16s%2Fg%2F11sc11x1vw?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    hoursMain: "08:00 – 17:00 (Thứ Hai – Thứ Bảy)",
    hoursAppointment: "Chủ Nhật & sau 17:00: Đón khách thử đàn riêng theo lịch hẹn trước qua Hotline/Zalo",
    // Sau này tạo tài khoản Web3Forms miễn phí, dán Access Key vào đây để nhận email tự động:
    web3FormsKey: "7773ee41-7690-4724-bfb2-a50d2b5cee15"
  },

  // 4 Cam kết cốt lõi hiển thị ngay dưới Banner
  commitments: [
    {
      number: "01",
      title: "Tuyển Chọn & Phục Hồi Chuẩn Nhật",
      desc: "Trực tiếp kiểm định và căn chỉnh bộ máy cơ bởi kỹ thuật viên Đoàn Quốc Trưởng với hơn 10 năm kinh nghiệm tu nghiệp tại Nhật Bản."
    },
    {
      number: "02",
      title: "Mức Giá Minh Bạch 20 – 80 Triệu",
      desc: "Nhập khẩu và hoàn thiện trực tiếp tại xưởng, xóa bỏ chi phí trung gian giúp mọi gia đình Việt dễ dàng tiếp cận đàn cơ Nhật nguyên bản."
    },
    {
      number: "03",
      title: "Bảo Hành Kỹ Thuật 5 – 10 Năm",
      desc: "Chính sách bảo hành rõ ràng (5 năm cho dòng phổ thông, lên đến 10 năm cho dòng cao cấp) kèm bộ quà tặng phụ kiện đầy đủ."
    },
    {
      number: "04",
      title: "Thử Đàn Thực Tế Tại Xưởng",
      desc: "Khách hàng được trực tiếp trải nghiệm đa dạng model, kiểm tra tận mắt kết cấu búa đàn, dây đồng và bảng cộng hưởng trước khi chọn."
    }
  ],

  // Phân loại nhanh theo Size Upright (Dựa trên thông số chuẩn bạn cung cấp)
  sizeGuides: [
    {
      code: "Size U1",
      height: "Cao 121 cm × Rộng 153 cm",
      tag: "Phòng nhỏ & Căn hộ",
      idealFor: "Phòng ngủ, phòng học diện tích 10 – 18m². Âm thanh gọn gàng, trong trẻo, không bị dội âm.",
      priceRange: "Từ 20 – 45 triệu"
    },
    {
      code: "Size U2",
      height: "Cao 127 cm × Rộng 154 cm",
      tag: "Không gian vừa",
      idealFor: "Phòng khách vừa 18 – 25m². Cân bằng hoàn hảo giữa độ ngân vang của dây trầm và sự gọn gàng.",
      priceRange: "Từ 35 – 55 triệu"
    },
    {
      code: "Size U3",
      height: "Cao 131 cm × Rộng 153 cm",
      tag: "Tiêu chuẩn biểu diễn",
      idealFor: "Dòng phổ biến nhất cho luyện thi và phòng khách rộng. Dây dài cho chất âm dày, vang và nội lực.",
      priceRange: "Từ 45 – 80 triệu"
    }
  ],

  // Dữ liệu mẫu tạm thời cho Trang chủ (Sẽ thay bằng thông số thật của 3-6 cây đàn ở Phiên 2)
  featuredPianos: [
    {
      id: "yamaha-u3h-sample",
      name: "Yamaha U3H",
      brand: "Yamaha",
      size: "U3 (131 cm)",
      finish: "Đen bóng (Ebony Polish)",
      tone: "Sáng vang, nội lực",
      warranty: "Bảo hành 10 năm",
      priceText: "Liên hệ / Cập nhật giá",
      badge: "Dòng bán chạy nhất",
      image: "./assets/pianos/yamaha-u3h-home.jpg",
      summary: "Mẫu Upright tiêu chuẩn cao 131cm được giới giảng dạy và học viên chuyên sâu tin dùng nhờ bộ máy ổn định và độ bền vượt thời gian."
    },
    {
      id: "kawai-upright-white-sample",
      name: "Kawai Upright Trắng Bóng",
      brand: "Kawai",
      size: "U1 / U2 (121 – 127 cm)",
      finish: "Trắng ngà bóng (Polished White)",
      tone: "Trầm ấm, giàu cảm xúc",
      warranty: "Bảo hành 5 – 10 năm",
      priceText: "Liên hệ / Cập nhật giá",
      badge: "Nội thất tinh tế",
      image: "./assets/pianos/kawai-white.jpg",
      summary: "Sở hữu chất âm ấm dày đặc trưng của Kawai cùng thiết kế màu trắng thanh lịch, phù hợp với không gian căn hộ và phòng khách hiện đại."
    },
    {
      id: "atlas-japan-sample",
      name: "Atlas Nội Địa Nhật",
      brand: "Atlas",
      size: "U2 / U3",
      finish: "Đen bóng cổ điển",
      tone: "Cân bằng, dễ kiểm soát phím",
      warranty: "Bảo hành 5 năm",
      priceText: "Từ 20 – 35 triệu",
      badge: "Tối ưu cho người mới",
      image: "./assets/workshop/atlas-action.jpg",
      summary: "Lựa chọn kinh tế thông minh cho bé mới làm quen đàn cơ. Khung gang đúc nguyên khối, bộ búa lông cừu Nhật được căn chỉnh kỹ lưỡng tại xưởng."
    },
    {
      id: "yamaha-custom-pink-sample",
      name: "Yamaha Phiên Bản Phối Màu Riêng",
      brand: "Yamaha",
      size: "U1 (121 cm)",
      finish: "Sơn bóng Pastel cao cấp",
      tone: "Trong trẻo, phím nhạy",
      warranty: "Bảo hành 5 – 10 năm",
      priceText: "Liên hệ / Đặt hoàn thiện",
      badge: "Sơn hoàn thiện theo yêu cầu",
      image: "./assets/pianos/yamaha-pink.jpg",
      summary: "Hoàn thiện bề mặt sơn bóng tỉ mỉ theo gu thẩm mỹ riêng của gia đình, truyền cảm hứng luyện tập mỗi ngày cho các bé."
    }
  ],

  // Danh mục Dịch vụ kỹ thuật
  services: [
    {
      title: "Lên Dây Đàn Piano (Tuning)",
      desc: "Căn chỉnh chuẩn cao độ A440Hz bằng kỹ thuật chuẩn Nhật, khắc phục tình trạng sai lệch dây do thay đổi độ ẩm thời tiết."
    },
    {
      title: "Bảo Dưỡng & Phục Hồi Bộ Máy",
      desc: "Vệ sinh, căn chỉnh độ đều phím (Regulation), mài định hình đầu búa và xử lý kẹt phím, phục hồi độ nhạy nguyên bản."
    },
    {
      title: "Vận Chuyển Piano Chuyên Nghiệp",
      desc: "Miễn phí vận chuyển tầng trệt khi mua đàn; đội ngũ chuyên trách có phương án an toàn khi đưa đàn lên lầu cao hoặc thang máy chung cư."
    },
    {
      title: "Thu Mua & Nâng Cấp Đời Đàn",
      desc: "Định giá minh bạch, hỗ trợ gia đình thu cũ đổi mới khi bé tiến bộ và cần chuyển lên các dòng đàn cao cấp hơn."
    }
  ],

  // Phụ kiện chính hãng
  accessories: [
    { name: "Ghế Đàn Piano", detail: "Ghế cố định & ghế tăng đơ điều chỉnh độ cao linh hoạt cho trẻ em." },
    { name: "Khăn Phủ Bảo Vệ", detail: "Khăn phủ nóc đàn (full nắp / nửa nắp) và khăn phủ phím chống bụi." },
    { name: "Thiết Bị Chống Ẩm", detail: "Ống sấy đàn chuyên dụng bảo vệ bộ máy gỗ trước khí hậu ẩm Việt Nam." },
    { name: "Phụ Kiện Chăm Sóc", detail: "Sáp đánh bóng sơn, máy gõ nhịp cơ (Metronome) và chén lót chân cách âm." }
  ],

  // Hình ảnh bàn giao thực tế tại nhà khách hàng
  deliveries: [
    {
      image: "./assets/pianos/yamaha-lam-go.jpg",
      caption: "Bàn giao Yamaha Upright tại phòng khách tường lam gỗ — Căn chỉnh hoàn thiện trước khi giao."
    },
    {
      image: "./assets/pianos/yamaha-u3h-home.jpg",
      caption: "Lắp đặt đàn Yamaha kèm đầy đủ ghế tăng đơ và khăn phủ phím MINANO PIANO."
    },
    {
      image: "./assets/pianos/kawai-white.jpg",
      caption: "Không gian luyện tập sáng ấm với cây Kawai trắng bóng cùng ghế đồng bộ."
    }
  ]
};
