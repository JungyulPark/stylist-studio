/**
 * 상황별 옷차림 — "비 오는 날 코디", "출근룩", "하객룩" 같은 검색어를 받는 페이지 데이터.
 * /what-to-wear/{slug}, /ko/what-to-wear/{slug}
 *
 * 문구 규칙은 기온 페이지와 같다: 브랜드명·이모지 금지, 확인할 수 없는 수치 금지.
 */
import type { WtwLang } from './wtw-data'

export interface OccasionCopy {
  /** 그리드·빵부스러기에 쓰는 짧은 이름 */
  name: string
  /** 검색어를 그대로 담은 제목 (title 태그) */
  title: string
  h1: string
  lede: string
  outer: string
  top: string
  bottom: string
  shoes: string
  extra: string
  /** 기온 3구간 — 추울 때(10도 미만) / 선선할 때(10~19도) / 따뜻할 때(20도 이상) */
  byTemp: [string, string, string]
  tips: [string, string, string]
  avoid: string
}

export interface Occasion {
  slug: string
  images: [string, string]
  en: OccasionCopy
  ko: OccasionCopy
}

const SHOW = (n: number) => `/gallery/showcase/v2/look-0${n}.webp`
const EDIT = (slug: string, who: 'her' | 'him') => `/gallery/edit/${slug}-${who}.webp`

export const OCCASIONS: Occasion[] = [
  {
    slug: 'rainy-day', images: [EDIT('the-long-coat-returns', 'her'), EDIT('the-scarf-leads', 'him')],
    en: {
      name: 'Rainy day', title: 'What to Wear on a Rainy Day: Outfits That Stay Polished',
      h1: 'What to wear on a rainy day',
      lede: 'Keep the outer layer water-resistant, the hems off the ground and the shoes sealed. The rest can stay exactly as polished as a dry day.',
      outer: 'A water-resistant trench or a waxed or technical coat that covers the hips',
      top: 'A fine knit or shirt that dries quickly; avoid heavy cotton that holds water',
      bottom: 'Straight or slightly cropped trousers that clear the ground; dark colours hide splashes',
      shoes: 'Leather boots with rubber soles, or waterproof sneakers',
      extra: 'A compact umbrella and a bag that zips closed',
      byTemp: [
        'Below 10°C: a lined trench or wool coat with a water-resistant finish, a knit underneath, waterproof boots.',
        '10 to 19°C: an unlined trench over a fine knit, cropped trousers, rubber-soled leather shoes.',
        '20°C and up: a light water-resistant jacket or a packable shell over a cotton shirt, quick-dry trousers.',
      ],
      tips: [
        'Cropped trousers or a single cuff keep hems dry without looking like rain gear.',
        'Dark navy, charcoal and olive hide water marks; pale stone and ivory show every drop.',
        'Carry a thin scarf in your bag: rainy days feel colder than the reading.',
      ],
      avoid: 'Suede shoes, wide trousers that drag, and white sneakers on wet streets.',
    },
    ko: {
      name: '비 오는 날', title: '비 오는 날 코디: 젖어도 단정한 옷차림',
      h1: '비 오는 날 코디',
      lede: '아우터는 방수, 밑단은 땅에서 띄우고, 신발은 물이 새지 않게. 나머지는 맑은 날처럼 단정하게 입으면 됩니다.',
      outer: '엉덩이를 덮는 방수 트렌치코트, 왁스드나 기능성 코트',
      top: '빨리 마르는 얇은 니트나 셔츠. 물을 머금는 두꺼운 면은 피하기',
      bottom: '땅에 닿지 않는 일자나 살짝 짧은 팬츠. 어두운 색이 튄 자국을 가려줍니다',
      shoes: '고무 밑창 가죽 부츠, 방수 스니커즈',
      extra: '작은 우산, 지퍼로 닫히는 가방',
      byTemp: [
        '10도 미만: 안감 있는 트렌치나 방수 가공 울 코트, 안에 니트, 방수 부츠.',
        '10~19도: 얇은 니트 위에 안감 없는 트렌치, 기장이 짧은 팬츠, 고무 밑창 가죽 구두.',
        '20도 이상: 코튼 셔츠 위에 가벼운 방수 재킷이나 접이식 셸, 빨리 마르는 팬츠.',
      ],
      tips: [
        '기장이 짧은 팬츠나 한 번 접은 밑단은 비옷처럼 보이지 않으면서 밑단을 지켜줍니다.',
        '네이비, 차콜, 올리브는 물 자국을 가려주고, 연한 스톤이나 아이보리는 빗방울 하나하나가 보입니다.',
        '가방에 얇은 스카프를 넣어두세요. 비 오는 날은 기온보다 춥게 느껴집니다.',
      ],
      avoid: '스웨이드 신발, 바닥에 끌리는 와이드 팬츠, 젖은 거리의 흰 스니커즈.',
    },
  },
  {
    slug: 'snowy-day', images: [EDIT('the-texture-season', 'her'), EDIT('the-texture-season', 'him')],
    en: {
      name: 'Snowy day', title: 'What to Wear on a Snowy Day: Warm, Dry and Still Put Together',
      h1: 'What to wear on a snowy day',
      lede: 'Snow asks for grip underfoot, a coat that sheds flakes, and warmth at the edges. Get those right and the outfit can stay calm and tonal.',
      outer: 'A long down coat or a dense wool coat with a high collar',
      top: 'A fine thermal base layer under a dense knit',
      bottom: 'Wool or lined trousers tucked or cropped above the boot',
      shoes: 'Insulated, waterproof boots with deep grip',
      extra: 'A wool scarf worn close, lined gloves and a knit hat',
      byTemp: [
        'Below -5°C: long down, thermal base layer, lined trousers, insulated boots, hat and gloves.',
        '-5 to 0°C: heavy wool coat or short down over a dense knit, wool trousers, waterproof boots.',
        'Above 0°C (wet snow): a water-resistant coat matters more than thickness; keep feet dry first.',
      ],
      tips: [
        'Boots with grip are the one thing not to compromise on; everything else can be ordinary.',
        'Smooth outer fabrics shed snow; fuzzy textures collect it and stay wet.',
        'Choose one warm accent near the face, such as a camel scarf, so a dark winter outfit does not look flat.',
      ],
      avoid: 'Smooth-soled leather shoes, ankle-length trousers that leave a gap at the sock, and suede.',
    },
    ko: {
      name: '눈 오는 날', title: '눈 오는 날 코디: 따뜻하고 미끄럽지 않게, 그래도 단정하게',
      h1: '눈 오는 날 코디',
      lede: '눈 오는 날엔 미끄러지지 않는 바닥, 눈을 털어내는 코트, 가장자리의 보온이 필요합니다. 이 셋만 지키면 착장은 차분한 톤온톤으로 둬도 됩니다.',
      outer: '롱 다운 코트, 또는 목이 높은 촘촘한 울 코트',
      top: '두툼한 니트 안에 얇은 발열 이너',
      bottom: '부츠 위로 넣거나 짧게 떨어지는 울·안감 팬츠',
      shoes: '보온 방수 부츠, 접지력 좋은 밑창',
      extra: '목에 바짝 두른 울 스카프, 안감 장갑, 니트 비니',
      byTemp: [
        '영하 5도 미만: 롱 다운, 발열 이너, 안감 팬츠, 보온 부츠, 모자와 장갑.',
        '영하 5도~0도: 두꺼운 울 코트나 짧은 다운 안에 촘촘한 니트, 울 팬츠, 방수 부츠.',
        '영상(젖은 눈): 두께보다 방수가 중요합니다. 발부터 마르게 지키세요.',
      ],
      tips: [
        '접지력 있는 부츠만큼은 타협하지 마세요. 나머지는 평소 옷이어도 괜찮습니다.',
        '매끈한 겉감은 눈을 털어내고, 보송한 질감은 눈이 붙어 젖은 채로 남습니다.',
        '얼굴 가까이 카멜 스카프 같은 따뜻한 색 하나를 두면 어두운 겨울 착장이 밋밋해 보이지 않습니다.',
      ],
      avoid: '밑창이 매끈한 가죽 구두, 양말이 드러나는 짧은 팬츠, 스웨이드.',
    },
  },
  {
    slug: 'office', images: [SHOW(3), SHOW(2)],
    en: {
      name: 'Office', title: 'What to Wear to the Office: A Calm, Repeatable Work Wardrobe',
      h1: 'What to wear to the office',
      lede: 'A good work outfit looks considered and takes no thought in the morning. Build it from a jacket, a fine knit or shirt, and trousers in two neutrals.',
      outer: 'A tailored wool coat over an unstructured blazer',
      top: 'A fine knit, a crisp shirt or a knitted polo',
      bottom: 'Straight wool trousers or a midi skirt',
      shoes: 'Leather loafers, low boots or clean leather sneakers if the office allows',
      extra: 'A structured leather bag and a simple watch',
      byTemp: [
        'Below 10°C: long wool coat, blazer over a turtleneck, wool trousers, leather boots.',
        '10 to 19°C: blazer over a fine knit or shirt, a trench for the commute, loafers.',
        '20°C and up: unlined blazer or no jacket, cotton or linen-blend shirt, lightweight trousers.',
      ],
      tips: [
        'Pick two neutrals for the week, such as navy and grey, and every piece will go with every other.',
        'A knit under the jacket instead of a shirt looks just as polished and needs no ironing.',
        'Air-conditioned offices run cool in summer and warm in winter: layer so you can remove one piece.',
      ],
      avoid: 'Shiny suiting, loud logos and anything that needs constant adjusting at the desk.',
    },
    ko: {
      name: '출근룩', title: '출근룩: 매일 고민 없이 단정한 오피스 코디',
      h1: '출근룩',
      lede: '좋은 출근룩은 신경 쓴 듯 보이지만 아침에는 고민이 필요 없습니다. 재킷, 얇은 니트나 셔츠, 팬츠를 두 가지 뉴트럴로 맞추세요.',
      outer: '언스트럭처드 블레이저 위에 테일러드 울 코트',
      top: '얇은 니트, 빳빳한 셔츠, 니트 폴로',
      bottom: '일자 울 팬츠, 미디 스커트',
      shoes: '가죽 로퍼, 로우 부츠, 복장 규정이 허락하면 깔끔한 가죽 스니커즈',
      extra: '각 잡힌 가죽 가방, 심플한 시계',
      byTemp: [
        '10도 미만: 롱 울 코트, 터틀넥 위 블레이저, 울 팬츠, 가죽 부츠.',
        '10~19도: 얇은 니트나 셔츠 위 블레이저, 출근길용 트렌치, 로퍼.',
        '20도 이상: 안감 없는 블레이저 또는 재킷 없이, 코튼이나 린넨 혼방 셔츠, 가벼운 팬츠.',
      ],
      tips: [
        '한 주에 쓸 뉴트럴 두 가지(예: 네이비와 그레이)를 정하면 모든 옷이 서로 어울립니다.',
        '재킷 안에 셔츠 대신 니트를 입어도 충분히 단정하고, 다림질도 필요 없습니다.',
        '사무실은 여름엔 춥고 겨울엔 덥습니다. 한 겹을 벗을 수 있게 입으세요.',
      ],
      avoid: '광택 있는 수트 원단, 큰 로고, 자리에서 계속 매만져야 하는 옷.',
    },
  },
  {
    slug: 'wedding-guest', images: [SHOW(5), SHOW(6)],
    en: {
      name: 'Wedding guest', title: 'What to Wear as a Wedding Guest: Elegant Without Upstaging',
      h1: 'What to wear as a wedding guest',
      lede: 'Look like you made an effort for the couple, never like you are competing with them. Rich fabric, soft colour and one polished detail do it.',
      outer: 'A tailored coat or a soft blazer you can take off indoors',
      top: 'A silk or fine-knit top, or a crisp shirt under a suit',
      bottom: 'A midi dress or skirt, or a well-cut suit in a soft colour',
      shoes: 'Polished heels or flats; leather loafers or derbies',
      extra: 'A small bag, delicate jewellery or a pocket square',
      byTemp: [
        'Below 10°C: a long wool coat over a midi dress or a flannel suit, tights or a knit underneath.',
        '10 to 19°C: a silk or crepe dress with a light coat, or a suit with a fine knit.',
        '20°C and up: a fluid midi dress or a linen-blend suit; bring a light layer for the evening.',
      ],
      tips: [
        'Soft, muted colours such as sand, sage, dusty blue or navy photograph well and never compete with the couple.',
        'Fabric does the dressing up: silk, crepe and fine wool look formal even in simple shapes.',
        'Check the venue: lawns and cobbles call for block heels or flat shoes.',
      ],
      avoid: 'White, ivory and cream, anything sheer or very short, and head-to-toe black at a daytime wedding.',
    },
    ko: {
      name: '하객룩', title: '하객룩: 주인공보다 튀지 않으면서 우아하게',
      h1: '하객룩',
      lede: '두 사람을 위해 신경 쓴 티는 나되, 절대 주인공과 경쟁하지 않게. 좋은 소재, 부드러운 색, 단정한 디테일 하나면 됩니다.',
      outer: '실내에서 벗을 수 있는 테일러드 코트나 부드러운 블레이저',
      top: '실크나 얇은 니트 상의, 또는 수트 안의 빳빳한 셔츠',
      bottom: '미디 원피스나 스커트, 또는 부드러운 색의 잘 맞는 수트',
      shoes: '단정한 힐이나 플랫, 가죽 로퍼나 더비',
      extra: '작은 가방, 섬세한 주얼리나 포켓스퀘어',
      byTemp: [
        '10도 미만: 미디 원피스나 플란넬 수트 위에 롱 울 코트, 안에 타이츠나 니트.',
        '10~19도: 실크나 크레이프 원피스에 가벼운 코트, 또는 얇은 니트와 수트.',
        '20도 이상: 흐르는 미디 원피스나 린넨 혼방 수트. 저녁을 위한 가벼운 겉옷 하나.',
      ],
      tips: [
        '샌드, 세이지, 더스티 블루, 네이비처럼 부드럽고 차분한 색이 사진에 잘 나오고 주인공과 겹치지 않습니다.',
        '격식은 소재가 만듭니다. 실크, 크레이프, 고운 울은 단순한 형태로도 충분히 차려입은 느낌을 줍니다.',
        '장소를 확인하세요. 잔디나 돌길이라면 굽이 넓은 힐이나 플랫이 낫습니다.',
      ],
      avoid: '화이트, 아이보리, 크림, 비치거나 너무 짧은 옷, 낮 예식의 올블랙.',
    },
  },
  {
    slug: 'first-date', images: [SHOW(5), SHOW(4)],
    en: {
      name: 'First date', title: 'What to Wear on a First Date: Relaxed, Confident, Like Yourself',
      h1: 'What to wear on a first date',
      lede: 'The best first-date outfit looks like you on a good day: a little more considered than usual, never a costume. Comfort shows in how you carry yourself.',
      outer: 'A coat or jacket you like being seen in, such as a soft wool coat or suede jacket',
      top: 'A fine knit, a silk blouse or a well-fitting shirt in a colour near your face that suits you',
      bottom: 'Trousers or a skirt you can sit and walk in for hours',
      shoes: 'Shoes you have already worn in',
      extra: 'One personal detail: a watch, a ring, a scarf',
      byTemp: [
        'Below 10°C: a good coat over a soft knit, straight trousers or a skirt with boots.',
        '10 to 19°C: a light jacket or trench over a fine knit or blouse, loafers or clean sneakers.',
        '20°C and up: a linen shirt or a fluid dress, light trousers, simple sandals or loafers.',
      ],
      tips: [
        'Wear the colour that people compliment you in. Near your face it does more than any trend.',
        'Dress one step up from the place: a smart knit for a café, a jacket for a restaurant.',
        'Comfort first: tight shoes and fussy clothes show on your face.',
      ],
      avoid: 'Brand-new shoes, anything you have to keep adjusting, and an outfit that does not feel like you.',
    },
    ko: {
      name: '데이트룩', title: '첫 데이트룩: 편안하고 자신 있게, 나답게',
      h1: '첫 데이트룩',
      lede: '가장 좋은 첫 데이트룩은 컨디션 좋은 날의 나처럼 보이는 옷입니다. 평소보다 조금 더 신경 쓰되, 의상처럼 보이지 않게. 편안함은 태도에서 드러납니다.',
      outer: '부드러운 울 코트나 스웨이드 재킷처럼 입었을 때 기분 좋은 아우터',
      top: '얼굴 가까이 잘 받는 색의 얇은 니트, 실크 블라우스, 잘 맞는 셔츠',
      bottom: '몇 시간 앉고 걸어도 편한 팬츠나 스커트',
      shoes: '이미 발에 익은 신발',
      extra: '나만의 디테일 하나: 시계, 반지, 스카프',
      byTemp: [
        '10도 미만: 부드러운 니트 위에 좋은 코트, 일자 팬츠나 스커트에 부츠.',
        '10~19도: 얇은 니트나 블라우스 위에 가벼운 재킷이나 트렌치, 로퍼나 깔끔한 스니커즈.',
        '20도 이상: 린넨 셔츠나 흐르는 원피스, 가벼운 팬츠, 심플한 샌들이나 로퍼.',
      ],
      tips: [
        '칭찬을 자주 듣는 색을 입으세요. 얼굴 가까이에서는 어떤 트렌드보다 효과가 큽니다.',
        '장소보다 한 단계만 더 차려입으세요. 카페라면 단정한 니트, 레스토랑이라면 재킷.',
        '편안함이 먼저입니다. 꽉 끼는 신발과 신경 쓰이는 옷은 표정에 드러납니다.',
      ],
      avoid: '새로 산 신발, 계속 매만져야 하는 옷, 나답지 않은 착장.',
    },
  },
]

export function findOccasion(slug: string): Occasion | null {
  return OCCASIONS.find(o => o.slug === slug) || null
}

export const OCCASION_RANGES: Record<WtwLang, [string, string, string]> = {
  en: ['Cold', 'Mild', 'Warm'],
  ko: ['추울 때', '선선할 때', '따뜻할 때'],
}
