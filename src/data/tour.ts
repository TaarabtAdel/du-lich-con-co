export interface PriceTier {
  groupSize: string;
  price: string;
}

export interface ItineraryStep {
  time: string;
  descriptionHtml: string;
}

export interface ItineraryPhoto {
  src: string;
  caption: string;
}

export interface ItineraryDay {
  badge: string;
  steps: ItineraryStep[];
  photos: ItineraryPhoto[];
}

export const SITE_INFO = {
  brandName: 'Phước An DMZ',
  tagline: 'DU LỊCH QUẢNG TRỊ',
  companyName: 'CÔNG TY DU LỊCH PHƯỚC AN DMZ',
  hotlineDisplay: '0911 212 246',
  hotlineHref: 'tel:0911212246',
  address: 'Đông Hà, tỉnh Quảng Trị',
  email: 'phuocqt1989@gmail.com',
  bookingEmail: 'phuocqt1989@gmail.com',
  website: 'www.phuocandmz.vn',
  zaloUrl: 'https://zalo.me/0911212246',
  messengerUrl: 'https://m.me/phuocandmz',
};

export const PRICE_TIERS: PriceTier[] = [
  { groupSize: 'Từ 3 – 7 khách', price: '2.250.000' },
  { groupSize: '8 – 10 khách', price: '1.990.000' },
  { groupSize: '11 – 15 khách', price: '1.850.000' },
  { groupSize: '16 – 25 khách', price: '1.750.000' },
  { groupSize: '26 – 45 khách', price: '1.650.000' },
];

export const TOUR_INCLUDED: string[] = [
  'Vé tàu cao tốc khứ hồi Cửa Việt – Cồn Cỏ.',
  'Xe điện tham quan đảo.',
  'Ăn 02 bữa chính, 01 bữa sáng.',
  'Nhà nghỉ tại đảo.',
  'Bảo hiểm du lịch.',
  'Thủ tục Biên phòng, phí tham quan.',
  'Hướng dẫn viên địa phương.',
  'Nước lọc, quà tặng nón Du lịch.',
];

export const TOUR_EXCLUDED: string[] = ['Các chi phí phát sinh khác.'];

export const HOME_INTRO = {
  title: 'Đảo Cồn Cỏ – Viên ngọc xanh giữa biển Đông',
  image: '/images/intro-beach.webp',
  imageAlt: 'Bãi đá núi lửa hoang sơ và nước biển xanh ngọc tại Đảo Cồn Cỏ',
  paragraph:
    'Đảo Cồn Cỏ cách đất liền tỉnh Quảng Trị khoảng 30 km, chiếm một vị trí chiến lược án ngữ toàn bộ vùng bờ biển Bắc Bộ, là mốc A11 trên đường cơ sở biển đảo Việt Nam. Cồn Cỏ còn được xem là một hòn đảo đẹp hoang sơ nhất cả nước, có độ phủ rừng gần 70% nên không khí ở đây rất trong lành, hải sản tươi ngon, kèm theo những bãi biển hoang sơ chờ bạn khám phá...',
};

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    badge: 'NGÀY 1',
    steps: [
      {
        time: '07h30:',
        descriptionHtml:
          'HDV đón khách tại <strong>Cảng Cửa Việt</strong>, xuất phát ra khơi trên tàu cao tốc, Quý khách ngắm nhìn biển Quê hương!',
      },
      {
        time: 'Đến Cồn Cỏ:',
        descriptionHtml:
          'Checkin <strong>Cua Đá Cồn Cỏ</strong>, một biểu tượng mới của Đảo. Nhận phòng, nghỉ ngơi, viếng <strong>Đài Tưởng niệm</strong> và tham quan <strong>Nhà Truyền thống</strong> của huyện đảo.',
      },
      {
        time: 'Trưa:',
        descriptionHtml: 'Ăn trưa tại nhà hàng, sau đó nghỉ trưa.',
      },
      {
        time: 'Chiều:',
        descriptionHtml:
          'Tham quan <strong>Cột cờ Cồn Cỏ</strong> – một trong những cột cờ biển đảo lớn nhất Việt Nam, nghe giới thiệu chung về Đảo. Sau đó tham quan <strong>Bến Nghè</strong> – điểm đón tia nắng đầu tiên của đảo, nghe kể về truyền thuyết cây <strong>Bàng vuông</strong>, con <strong>Cua Đá Cồn Cỏ</strong>...<br/>Men theo bờ biển, tiếp tục chụp hình tại <strong>Mỏm Hổ</strong> – vị trí nhô ra biển với khung cảnh tuyệt đẹp. Tham quan hệ thống <strong>Giao thông hào, Lô cốt</strong> trong chiến tranh. Tiếp tục tham quan <strong>Cụm cây Bàng vuông</strong>... Khám phá <strong>Rừng nguyên sinh</strong>, chinh phục <strong>Ngọn Hải đăng</strong> ngắm nhìn toàn cảnh Đảo Cồn Cỏ và biển Đông.<br/>Sau đó tự do tắm biển tại <strong>Bến Tranh</strong> hoặc <strong>Bến Nghè</strong>.',
      },
      {
        time: 'Tối:',
        descriptionHtml:
          'Ăn tối tại nhà hàng với các món hải sản nổi tiếng như: <strong>Hàu khổng lồ, Ốc Mặt Trăng, salad rong nho biển tự nhiên</strong>...',
      },
    ],
    photos: [
      { src: '/images/cua-da-con-co.webp', caption: 'Cua Đá Cồn Cỏ' },
      { src: '/images/cot-co-con-co.webp', caption: 'Cột cờ Cồn Cỏ' },
      { src: '/images/hai-dang-con-co.webp', caption: 'Ngọn Hải đăng' },
      { src: '/images/intro-beach.webp', caption: 'Mỏm Hổ & Bến Nghè' },
    ],
  },
  {
    badge: 'NGÀY 2',
    steps: [
      {
        time: 'Sáng:',
        descriptionHtml:
          'Quý khách dậy sớm, ngắm <strong>Bình minh Cồn Cỏ</strong>, tự do dạo bộ, tìm hiểu đời sống của Nhân dân và chiến sỹ nơi đây.',
      },
      {
        time: '08h00:',
        descriptionHtml: 'Quý khách lên tàu, về lại đất liền.',
      },
      {
        time: '09h30:',
        descriptionHtml: 'Đến Cảng Cửa Việt, chia tay Quý khách!',
      },
    ],
    photos: [{ src: '/images/binh-minh-con-co.webp', caption: 'Bình minh Cồn Cỏ' }],
  },
];
