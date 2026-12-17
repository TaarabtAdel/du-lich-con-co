export type ArticleCategory = 'Điểm tham quan' | 'Ẩm thực' | 'Trải nghiệm' | 'Kinh nghiệm';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  points?: string[];
  image?: string;
  imageCaption?: string;
}

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  subtitle: string;
  excerpt: string;
  shortBullets: string[];
  highlightBlock?: {
    cardTitle: string;
    theme: 'green' | 'lime' | 'blue';
    stacked?: boolean;
    icon: 'pin' | 'utensils' | 'camera';
  };
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'cac-diem-tham-quan-tren-dao-con-co',
    title: 'Các điểm tham quan trên đảo Cồn Cỏ không thể bỏ lỡ',
    category: 'Điểm tham quan',
    publishedAt: '10/12/2026',
    readTime: '5 phút đọc',
    image: '/images/cot-co-con-co.webp',
    imageAlt: 'Cột cờ Tổ quốc trên đảo Cồn Cỏ Quảng Trị',
    subtitle:
      'Hành trình khám phá Đảo Cồn Cỏ đưa du khách đi qua những địa danh vừa mang giá trị lịch sử hào hùng vừa sở hữu vẻ đẹp nguyên sơ hiếm có giữa biển Đông. Từ Cột cờ Tổ quốc uy nghiêm, Bến Nghè đón bình minh đến Ngọn Hải đăng nhìn trọn bốn bề sóng nước, mỗi điểm dừng chân đều để lại dấu ấn khó quên.',
    excerpt:
      'Tổng hợp đầy đủ những tọa độ đẹp nhất trên đảo Cồn Cỏ: Cột cờ Cồn Cỏ, Bến Nghè, Mỏm Hổ, Ngọn Hải đăng, Đài Tưởng niệm, rừng nguyên sinh và bãi tắm hoang sơ.',
    shortBullets: [
      'Cột cờ Cồn Cỏ',
      'Bến Nghè',
      'Mỏm Hổ',
      'Ngọn Hải đăng',
      'Đài Tưởng niệm',
      'Nhà Truyền thống',
      'Hệ thống Giao thông hào, Lô cốt',
      'Cụm cây Bàng vuông',
      'Bến Tranh, bãi tắm hoang sơ...',
    ],
    highlightBlock: {
      cardTitle: 'Các điểm tham quan trên đảo',
      theme: 'green',
      icon: 'pin',
    },
    sections: [
      {
        heading: '1. Cột cờ Cồn Cỏ & Đài Tưởng niệm lịch sử',
        paragraphs: [
          'Cột cờ Tổ quốc trên đảo Cồn Cỏ cao 38,8m là một trong những cột cờ biển đảo lớn nhất Việt Nam. Đứng dưới lá cờ đỏ sao vàng tung bay giữa nền trời xanh ngắt, du khách cảm nhận rõ niềm tự hào về chủ quyền biển đảo thiêng liêng.',
          'Gần khu vực trung tâm đảo là Đài Tưởng niệm các anh hùng liệt sỹ và Nhà Truyền thống huyện đảo, nơi lưu giữ hàng trăm hiện vật quý về lịch sử chiến đấu kiên cường của quân và dân Cồn Cỏ.',
        ],
        points: [
          'Check-in Cột cờ Tổ quốc vào buổi sáng hoặc chiều nắng nhẹ để có ánh sáng đẹp nhất.',
          'Kết hợp tham quan hệ thống Giao thông hào, Lô cốt cổ nằm ẩn mình dưới tán rừng xanh mát.',
        ],
      },
      {
        heading: '2. Bến Nghè, Mỏm Hổ & Bến Tranh hoang sơ',
        paragraphs: [
          'Bến Nghè là điểm đón những tia nắng bình minh đầu tiên trên đảo với làn nước trong vắt nhìn thấu đáy. Men theo cung đường ven biển là Mỏm Hổ – mũi đá bazan nhô ra biển với khung cảnh hùng vĩ, cực kỳ lý tưởng để săn ảnh toàn cảnh.',
        ],
        image: '/images/intro-beach.webp',
        imageCaption: 'Góc bờ đá núi lửa bazan và làn nước xanh ngọc đặc trưng của đảo Cồn Cỏ.',
        points: [
          'Bến Tranh có bãi cát trắng mịn pha vụn san hô, nước êm, thích hợp tắm biển buổi chiều.',
          'Tham quan cụm cây Bàng vuông cổ thụ – loài cây biểu tượng của vùng biển đảo Trường Sa và Cồn Cỏ.',
        ],
      },
      {
        heading: '3. Chinh phục Ngọn Hải đăng & Rừng nguyên sinh',
        paragraphs: [
          'Với độ phủ rừng lên tới gần 70%, con đường xuyên rừng nguyên sinh dẫn lên Ngọn Hải đăng mát rượi quanh năm. Từ đỉnh hải đăng, bạn có thể phóng tầm mắt 360 độ ngắm trọn hòn đảo xanh mướt giữa đại dương.',
        ],
        image: '/images/hai-dang-con-co.webp',
        imageCaption: 'Ngọn Hải đăng Cồn Cỏ vươn cao giữa thảm rừng nguyên sinh xanh thẳm.',
      },
    ],
  },
  {
    slug: 'cac-mon-ngon-dac-san-tren-dao-con-co',
    title: 'Các món ngon trên đảo Cồn Cỏ – Đậm vị hải sản biển đảo',
    category: 'Ẩm thực',
    publishedAt: '08/12/2026',
    readTime: '4 phút đọc',
    image: '/images/am-thuc-con-co.webp',
    imageAlt: 'Mâm hải sản tươi sống đặc sản Đảo Cồn Cỏ Quảng Trị',
    subtitle:
      'Không chỉ nổi tiếng bởi cảnh sắc hoang sơ, Đảo Cồn Cỏ còn níu chân du khách nhờ nguồn hải sản đánh bắt trong ngày cực kỳ tươi ngọt. Hàu khổng lồ, ốc mặt trăng, rong nho biển tự nhiên cùng đủ loại cá mú, mực tươi chế biến mộc mạc mang đến hương vị biển đảo khó nơi nào sánh bằng.',
    excerpt:
      'Khám phá thiên đường ẩm thực Cồn Cỏ với Hàu khổng lồ nướng mỡ hành, Ốc Mặt Trăng hấp sả, gỏi rong nho biển tự nhiên và hải sản tươi sống đánh bắt trong ngày.',
    shortBullets: [
      'Hàu khổng lồ',
      'Ốc Mặt Trăng',
      'Rong nho biển',
      'Hải sản tươi sống: cá, mực, tôm...',
      'Các món đặc sản biển đảo đậm vị Cồn Cỏ',
    ],
    highlightBlock: {
      cardTitle: 'Các món ngon trên đảo',
      theme: 'lime',
      stacked: true,
      icon: 'utensils',
    },
    sections: [
      {
        heading: '1. Hàu khổng lồ Cồn Cỏ – Món ngon trứ danh',
        paragraphs: [
          'Hàu ở vùng biển Cồn Cỏ sinh trưởng tự nhiên trên các rạn đá ngầm nên kích thước rất lớn, thịt dày, béo ngậy và ngọt thanh. Hàu thường được nướng mỡ hành rắc đậu phộng rang hoặc nấu cháo nóng hổi cho bữa tối trên đảo.',
        ],
        points: [
          'Nên thưởng thức ngay khi vừa nướng xong để giữ trọn vị ngọt sữa của thịt hàu.',
          'Kết hợp muối tiêu chanh ớt xanh Quảng Trị tăng thêm độ đậm đà.',
        ],
      },
      {
        heading: '2. Ốc Mặt Trăng & Rong nho biển tự nhiên',
        paragraphs: [
          'Ốc Mặt Trăng (còn gọi là ốc mắt ngọc) có lớp vỏ xà cừ lấp lánh, phần thịt giòn sần sật và thơm ngọt tự nhiên khi hấp sả ớt hoặc nướng mọi.',
          'Bên cạnh đó, rong nho biển mọc tự nhiên quanh các ghềnh đá Cồn Cỏ rất giàu dinh dưỡng. Món salad rong nho giòn tan chấm sốt mè rang giúp cân bằng vị giác tuyệt vời giữa bữa tiệc hải sản.',
        ],
        image: '/images/am-thuc-con-co.webp',
        imageCaption: 'Hải sản Cồn Cỏ được chế biến tươi ngon ngay sau khi ngư dân cập bến.',
      },
      {
        heading: '3. Hải sản tươi sống & quà mang về',
        paragraphs: [
          'Ngoài các bữa chính trong lịch trình tour, du khách có thể thưởng thức thêm mực lá nướng, cá mú hấp xì dầu, tôm hùm đá hoặc mua rong nho, trà giảo cổ lam đặc sản địa phương về làm quà cho người thân.',
        ],
      },
    ],
  },
  {
    slug: 'cac-hoat-dong-trai-nghiem-doc-dao-tai-con-co',
    title: 'Các hoạt động trải nghiệm độc đáo khi du lịch Đảo Cồn Cỏ',
    category: 'Trải nghiệm',
    publishedAt: '05/12/2026',
    readTime: '5 phút đọc',
    image: '/images/trai-nghiem-kayak.webp',
    imageAlt: 'Du khách chèo thuyền kayak trên làn nước xanh ngọc ở Đảo Cồn Cỏ',
    subtitle:
      'Đảo Cồn Cỏ mang đến nhịp sống chậm rãi, gần gũi với thiên nhiên nhưng cũng đầy ắp những hoạt động ngoài trời hấp dẫn. Từ tắm biển, chèo kayak, lặn ngắm san hô đến trekking xuyên rừng nguyên sinh và đón bình minh trên ghềnh đá, mỗi khoảnh khắc đều ngập tràn năng lượng.',
    excerpt:
      'Trải nghiệm trọn vẹn 2 ngày 1 đêm trên đảo Cồn Cỏ: tắm biển lặn ngắm san hô, chèo kayak, chinh phục Ngọn Hải đăng, trekking rừng nguyên sinh và đón bình minh.',
    shortBullets: [
      'Tắm biển, lặn ngắm san hô',
      'Chinh phục Ngọn Hải đăng',
      'Trekking rừng nguyên sinh',
      'Tìm hiểu đời sống đảo',
      'Checkin Cua Đá Cồn Cỏ',
      'Ngắm bình minh và hoàng hôn trên đảo',
    ],
    highlightBlock: {
      cardTitle: 'Các hoạt động trải nghiệm độc đáo',
      theme: 'blue',
      icon: 'camera',
    },
    sections: [
      {
        heading: '1. Tắm biển, chèo kayak & lặn ngắm san hô',
        paragraphs: [
          'Vùng biển quanh Cồn Cỏ được đánh giá là một trong những nơi có hệ sinh thái san hô đa dạng và nước biển trong xanh bậc nhất miền Trung. Vào buổi chiều nắng dịu, du khách có thể thỏa sức bơi lội tại Bến Tranh, Bến Nghè, chèo thuyền kayak hoặc đeo kính lặn ngắm những rạn san hô đầy màu sắc ngay gần bờ.',
        ],
        image: '/images/trai-nghiem-kayak.webp',
        imageCaption: 'Chèo thuyền kayak giữa làn nước xanh ngọc trong veo quanh đảo.',
      },
      {
        heading: '2. Trekking rừng nguyên sinh & chinh phục Ngọn Hải đăng',
        paragraphs: [
          'Cung đường đi bộ xuyên qua rừng cây nhiệt đới 3 tầng trên đảo mang lại cảm giác thư thái hiếm có. Bạn sẽ bắt gặp những gốc bàng vuông cổ thụ, lắng nghe tiếng chim rừng hòa cùng tiếng sóng biển trước khi đặt chân lên đỉnh Ngọn Hải đăng.',
        ],
        points: [
          'Nên mang giày thể thao nhẹ hoặc dép quai hậu để di chuyển thoải mái trên đường mòn.',
          'Check-in tượng Cua Đá Cồn Cỏ – biểu tượng check-in mới nổi bật ngay khi vừa cập cầu cảng.',
        ],
      },
      {
        heading: '3. Đón bình minh, hoàng hôn & giao lưu đời sống trên đảo',
        paragraphs: [
          'Dậy sớm lúc 5h30 sáng ra Bến Nghè đón mặt trời nhô lên từ đường chân trời biển Đông là trải nghiệm ai đến Cồn Cỏ cũng nên thử một lần. Sau đó, thong thả dạo quanh khu dân cư, trò chuyện cùng bà con và các chiến sỹ đang công tác trên đảo để cảm nhận sự mến khách chân tình của con người Quảng Trị.',
        ],
        image: '/images/binh-minh-con-co.webp',
        imageCaption: 'Khoảnh khắc bình minh rực rỡ trên ghềnh đá núi lửa Đảo Cồn Cỏ.',
      },
    ],
  },
  {
    slug: 'kinh-nghiem-di-tour-dao-con-co-2-ngay-1-dem',
    title: 'Kinh nghiệm đi tour Đảo Cồn Cỏ 2 ngày 1 đêm từ Cảng Cửa Việt',
    category: 'Kinh nghiệm',
    publishedAt: '01/12/2026',
    readTime: '4 phút đọc',
    image: '/images/binh-minh-con-co.webp',
    imageAlt: 'Bình minh trên đảo Cồn Cỏ Quảng Trị',
    subtitle:
      'Chuẩn bị đầy đủ giấy tờ, hành lý gọn nhẹ và nắm rõ thời điểm biển êm sẽ giúp chuyến du lịch Đảo Cồn Cỏ 2 ngày 1 đêm của bạn diễn ra suôn sẻ, trọn vẹn và nhiều kỷ niệm đáng nhớ nhất.',
    excerpt:
      'Thời điểm đẹp nhất để ra đảo Cồn Cỏ, thủ tục đi tàu cao tốc từ Cảng Cửa Việt, lưu ý hành lý và mẹo đặt tour trọn gói tiết kiệm cho gia đình và đoàn thể.',
    shortBullets: [
      'Thời điểm lý tưởng từ tháng 3 đến tháng 9',
      'Chuẩn bị CCCD để làm thủ tục Biên phòng',
      'Hành lý gọn nhẹ, đồ bơi và kem chống nắng',
    ],
    sections: [
      {
        heading: '1. Thời điểm đẹp nhất để du lịch Đảo Cồn Cỏ',
        paragraphs: [
          'Khoảng thời gian từ tháng 3 đến tháng 9 hàng năm là mùa biển êm, nắng đẹp, nước biển trong xanh nhất – rất thuận lợi cho tàu cao tốc di chuyển từ Cảng Cửa Việt ra đảo (chỉ khoảng 60 phút).',
        ],
      },
      {
        heading: '2. Giấy tờ & vật dụng cần mang theo',
        paragraphs: [
          'Vì Cồn Cỏ là huyện đảo tiền tiêu, mọi du khách ra đảo đều cần thực hiện thủ tục đăng ký Biên phòng (Phước An DMZ sẽ hỗ trợ trọn gói khi bạn đặt tour).',
        ],
        points: [
          'Bắt buộc mang theo Căn cước công dân (CCCD) bản gốc còn hạn hoặc giấy khai sinh bản sao đối với trẻ em.',
          'Chuẩn bị đồ bơi, mũ rộng vành, kính râm, kem chống nắng và thuốc say sóng (nếu cần).',
          'Mang theo sạc dự phòng để thoải mái chụp ảnh suốt hành trình tham quan quanh đảo.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getHighlightArticles(): Article[] {
  return ARTICLES.filter((a) => Boolean(a.highlightBlock));
}
