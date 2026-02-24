export interface Tour {
  id: string;
  title: string;
  location: string;
  country: string;
  duration: string;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
  tags: string[];
  category: 'domestic' | 'international';
  isBestSeller?: boolean;
  isPopular?: boolean;
  discount?: string;
  groupSize?: string;
  languages?: string[];
  highlights?: string[];
  itinerary?: {
    day: number;
    title: string;
    description: string;
    meals?: string[];
    hotel?: string;
  }[];
}

export const TOURS: Tour[] = [
  {
    id: '1',
    title: 'ทัวร์โกลเด้นไทร์แองเกิ้ล',
    location: 'อัครา, อินเดีย',
    country: 'อินเดีย (India)',
    duration: '7 วัน 6 คืน',
    price: 45900,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzUSZ5kA_tBmjkCKfRmZdOpiEQpOWnH98jdMErdNzpatfb9ukvVe9WyXRG2z4litAmu_olvomIetMpJ_qMrADLkZTIN-Yy8CE0H042_99qwyR8YOdNDy7k_GjCWByBhY0icPYJL2xmYj0oxuT8428KbqWsBtlYaCcbPzanbBM0NCT2gX-jjZRQwFa9tgWJMAXjKoEwMIsCVAW9URJScoeXt09QGr-xczHbmmWk5etel6IufNrkTcnNDjg7ccmhkWdOvDcxjmFXBFgO',
    description: 'สัมผัสวัฒนธรรมอันรุ่มรวยของเดลี อัครา และชัยปุระ ในการเดินทางทางวัฒนธรรมที่ครอบคลุมนี้',
    tags: ['กรุ๊ปเล็ก', 'รวมอาหาร'],
    category: 'international',
    isBestSeller: true,
    groupSize: 'สูงสุด 12 ท่าน',
    languages: ['ไทย', 'อังกฤษ'],
    highlights: ['ชมทัชมาฮาลยามพระอาทิตย์ขึ้น', 'เยี่ยมชมป้อมอัครา', 'สำรวจเมืองสีชมพูชัยปุระ'],
  },
  {
    id: '2',
    title: 'หนีเที่ยวเกาะบาหลี',
    location: 'บาหลี, อินโดนีเซีย',
    country: 'อินโดนีเซีย (Indonesia)',
    duration: '10 วัน 9 คืน',
    price: 31500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYjNWf-3NncW2s5d64ob1_k371FhnIjWEHl7nlyIUJk-Bozk4iqdeZO08O7EWnZPhz8SUvpD0WVdDokIiU6VDxzo2LseOnw24TTQE07uWMocYESSP4_PJ6Ab1h3YMAopnzRZWG7k_b6F21thIA7m3ZCypElkZDpGWZAiDDPbuVwnFcQNm7YZ1u7zqM1XjfrXCRwJpszx8dj1wh5A0DTcOObvsotnYzH-F50fdoIS5it40lg7rIlLjK0E6L61Yl_qaAKDXJVIXVhYLh',
    description: 'พักผ่อนบนชายหาดบริสุทธิ์ สำรวจวัดโบราณ และเติมพลังท่ามกลางนาข้าวเขียวขจี',
    tags: ['พักรีสอร์ท', 'บริการสปา'],
    category: 'international',
    isPopular: true,
  },
  {
    id: '3',
    title: 'ผจญภัยเทือกเขาแอลป์สวิส',
    location: 'อินเทอร์ลาเคน, สวิตเซอร์แลนด์',
    country: 'สวิตเซอร์แลนด์ (Switzerland)',
    duration: '5 วัน 4 คืน',
    price: 56500,
    oldPrice: 66500,
    discount: '15%',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeBYT05511eYM8qEaCHmWN314SwEqA0XbViIqQvf-SwJDuk0CfcgoqYyE4fQjjfACSKWSADWq5c5mLjJvevF5X5Vdi20GKFVtuPQluS3S5FBLxgJXm1DcpRkoM4TVr0ay0xXhoZTfefsUDhqD6YWh4I6b0QRN0PlUYtwAkvFiA13gmQ-V6pHiGag5mapV4Mw8oWjx3eECiyvexab-eTdVOD4LVeW1g6-x3BB3LhOez0WPVoifS0IgaMdFaevjc-298609KisHPU54p',
    description: 'การเดินทางอันน่าทึ่งผ่านยอดเขาแห่งยุโรป พร้อมนั่งรถไฟชมวิวและการเดินป่า',
    tags: ['ตั๋วรถไฟ', 'ไกด์เดินป่า'],
    category: 'international',
  },
  {
    id: '4',
    title: 'มหัศจรรย์ล้านนา: เชียงใหม่',
    location: 'เชียงใหม่, ประเทศไทย',
    country: 'เชียงใหม่, ประเทศไทย',
    duration: '5 วัน 4 คืน',
    price: 15900,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0z34lh5O55tjvSxQlf-F5uMqWZzbEHJexm92-IiLVqHWds7H4tOQePtwNM9UDvQzkEzXJCtF6cpls0b0HOSdCXvpoQuZz6tJY2CW27ZKvCmoNb7Le7G-65u_Y4VAW0Nl0UPb1vzJS0PWNZArqw9rJaK5FOYLT0FmPo-blps-a28QqYk9iutaLy0grG4Pe2MtBLkUXzaqJ9vT3oKl30iwcw8ePrkh1k3MaJ_YuIqdv5jhiabeG08gDudlKNygkkvmxOycICtoKkzdR',
    description: 'สัมผัสวัฒนธรรมอันล้ำค่าและธรรมชาติที่สวยงามของภาคเหนือ จากยอดดอยอินทนนท์สู่ความงดงามของวัดเก่าแก่',
    tags: ['มรดกโลก', 'พิธีชงชา'],
    category: 'domestic',
    groupSize: 'สูงสุด 10 ท่าน',
    languages: ['ไทย', 'อังกฤษ'],
    highlights: [
      'สัมผัสวัฒนธรรมอันล้ำค่าและธรรมชาติที่สวยงามของภาคเหนือ',
      'เยือนยอดดอยอินทนนท์ที่สูงที่สุดในแดนสยาม',
      'ชมความงดงามของวัดเก่าแก่ในตัวเมืองเก่าเชียงใหม่',
      'เยี่ยมชมศูนย์อนุรักษ์ช้างและเรียนรู้วิถีชีวิต',
      'ลิ้มรสสตรีทฟู้ดต้นตำรับและเดินตลาดพื้นเมือง'
    ],
    itinerary: [
      {
        day: 1,
        title: 'เดินทางถึงเชียงใหม่ & ชมเมืองเก่า',
        description: 'ถึงท่าอากาศยานนานาชาติเชียงใหม่ ไกด์รอต้อนรับและนำท่านเข้าสู่ที่พัก ช่วงบ่ายเดินชมเมืองเก่า สักการะวัดเจดีย์หลวงและวัดพระสิงห์',
        meals: ['อาหารเย็น: ขันโตกดินเนอร์'],
        hotel: 'Tamarind Village หรือเทียบเท่า'
      },
      {
        day: 2,
        title: 'ศูนย์อนุรักษ์ช้าง',
        description: 'ออกเดินทางสู่ศูนย์อนุรักษ์ช้าง เรียนรู้เกี่ยวกับการอนุรักษ์ ทำอาหารให้ช้าง และสังเกตพฤติกรรมตามธรรมชาติ (ไม่มีการขี่ช้าง)',
        meals: ['อาหาร: เช้า, เที่ยง']
      },
      {
        day: 3,
        title: 'อุทยานแห่งชาติดอยอินทนนท์',
        description: 'เยือนจุดสูงสุดแดนสยาม สักการะพระมหาธาตุนภเมทนีดลและพระมหาธาตุนภพลภูมิสิริ เดินเส้นทางศึกษาธรรมชาติกิ่วแม่ปาน และแวะตลาดม้ง',
        meals: ['อาหาร: เช้า, เที่ยง']
      },
      {
        day: 4,
        title: 'เรียนทำอาหารไทย & ไนท์บาซาร์',
        description: 'ช่วงเช้าจ่ายตลาดซื้อวัตถุดิบ เรียนทำอาหารไทยครึ่งวัน ช่วงบ่ายพักผ่อนตามอัธยาศัย ตกเย็นเดินเล่นไนท์บาซาร์',
        meals: ['อาหาร: เช้า, เที่ยง (ฝีมือตนเอง)']
      },
      {
        day: 5,
        title: 'เดินทางกลับ',
        description: 'รับประทานอาหารเช้าที่โรงแรม พักผ่อนตามอัธยาศัยจนถึงเวลานัดหมาย รถรับส่งท่านสู่สนามบินเพื่อเดินทางกลับ',
        meals: ['อาหาร: เช้า']
      }
    ]
  },
  {
    id: '5',
    title: 'ทะเลภูเก็ต & เกาะพีพี',
    location: 'ภูเก็ต, ประเทศไทย',
    country: 'ภูเก็ต, ประเทศไทย',
    duration: '4 วัน 3 คืน',
    price: 12500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYqkD5OlFDYaofkel3IgT7zSL7Znv-aXoZv1ddxv5fenFNS36b9CM089u3uSLSwMFZFHPkufQs8B07RsuE0N5Hkg3ezfAgkY9HHcnwRlC5-96ZMEAQbWrer3yMmPGBLr8OmBY6vKcnWwDd-Zgm1HLdjobzAeNsXxEdHyI-gif5tcfhuwIqdmTp_qa0aPqTrRKN-W-o01ompbYbzMBPJ_KgLEdJDEDDQVLo10bqaFXz07lDLk_tHwxfUBGjS5Z8-vr3EW2lIA2iMCd',
    description: 'ดำน้ำชมปะการัง เที่ยวเกาะพีพี อ่าวมาหยา และจุดชมวิวเสม็ดนางชี',
    tags: ['ดำน้ำ', 'พักผ่อน'],
    category: 'domestic',
  },
  {
    id: '6',
    title: 'ย้อนรอยกรุงเก่า อยุธยา',
    location: 'อยุธยา, ประเทศไทย',
    country: 'อยุธยา, ประเทศไทย',
    duration: '1 วัน',
    price: 2500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmc0UookdkpU9xAufhIbO14w9z8LArRc5nFvNznCB3IPt30JuWB23o6Rj4_9dWhikRttdwP9bllOY1AS81K0dAkFnCqZy11LbUtQqWgd36YOolIR5HFzGxbVxPqVKwxaMf9Mjp0Kcoh2jViGkcd4sKjsCHnWEhV_PbrEzd3XX2W78AaWgRyCbdmczb6c8NfbaM15Wni85ywYgWJCSG8fsjeL9hlkQjeWEGKdjcVedN7tol4zmjpqHE8f9loy0x53n8lwTovxGUgttG',
    description: 'ไหว้พระ 9 วัด ชมโบราณสถานมรดกโลก และตลาดน้ำอโยธยา',
    tags: ['ประวัติศาสตร์', 'ไหว้พระ'],
    category: 'domestic',
  }
];
