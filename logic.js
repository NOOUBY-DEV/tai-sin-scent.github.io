const NOOF_ORDER_INGREDIENTS = 5;

const FORTUNE_CATEGORIES =
[
        {
                id: "finance",
                label_chinese: "財運",
                label_english: "Finance",
                source_section: "財運"
        },
        {
                id: "love",
                label_chinese: "愛情",
                label_english: "Love",
                source_section: "愛情"
        },
        {
                id: "school_or_work",
                label_chinese: "學業/事業",
                label_english: "School / Work",
                source_section: "事業"
        },
        {
                id: "health",
                label_chinese: "健康",
                label_english: "Health",
                source_section: "健康"
        },
        {
                id: "family",
                label_chinese: "家庭",
                label_english: "Family",
                source_section: "家庭"
        }
];

class ecs
{
        constructor(english, chinese)
        {
                this.english = english;
                this.chinese = chinese;
        }
}

class ingredient
{
        constructor(id, name, explanation, box_color)
        {
                this.id = id;
                this.name = name;
                this.explanation = explanation;
                this.box_color = box_color;
        }
}

const all_ingredients =
[
        new ingredient(
                0,
                new ecs("Peppermint", "薄荷"),
                new ecs("Crisp, cooling herbal leaf that refreshes the senses and clears mental fog.", "清涼通透的草本葉片，有助提神醒腦並帶來清爽感。"),
                "#E2F3EC"
        ),
        new ingredient(
                1,
                new ecs("Aged Tangerine Peel", "陳皮"),
                new ecs("Warm, bright citrus peel traditionally used to harmonize blends and ease heaviness.", "帶有溫潤柑橘香氣的陳皮，有助調和氣息與舒緩沉悶感。"),
                "#FCE7D2"
        ),
        new ingredient(
                2,
                new ecs("Rose", "玫瑰"),
                new ecs("Soft, fragrant floral note associated with warmth, relaxation, and gentle balance.", "清甜柔和的花香，有助舒緩情緒緊繃並增添溫潤氣息。"),
                "#F8E1EA"
        ),
        new ingredient(
                3,
                new ecs("Buddha's Hand", "佛手"),
                new ecs("Fragrant citrus fruit traditionally valued for uplifting mood and smoothing tension.", "散發清新柑橘香的佛手，有助理氣解鬱並帶來舒暢感。"),
                "#FFF0CE"
        ),
        new ingredient(
                4,
                new ecs("Sweet Wormwood", "青蒿"),
                new ecs("Light, cool herbal leaf used for a clean, airy finish in seasonal sachets.", "清幽微涼的草本葉片，為配方增添通透輕盈的氣息。"),
                "#E4F2E5"
        ),
        new ingredient(
                5,
                new ecs("Osmanthus", "桂花"),
                new ecs("Sweet, gentle floral scent that brings welcoming warmth and calm.", "清甜柔和的桂花香，營造溫潤愉悅且舒心的氛圍。"),
                "#FDEBC8"
        ),
        new ingredient(
                6,
                new ecs("Albizia Flower", "合歡花"),
                new ecs("Delicate floral note traditionally linked with harmony and soothing rest.", "柔和細膩的花香，有助安撫心緒並促進和諧感。"),
                "#E7F4EE"
        ),
        new ingredient(
                7,
                new ecs("Agarwood", "沉香"),
                new ecs("Deep resinous wood aroma that grounds focus and adds quiet depth.", "深邃醇厚的沉香木氣息，有助定神沉澱與穩固氣場。"),
                "#E8DFD5"
        ),
        new ingredient(
                8,
                new ecs("Old Sandalwood", "老山檀香"),
                new ecs("Smooth, creamy wood base that anchors the scent and calms restlessness.", "溫潤沉穩的老山檀香，作為定香基調並助心神安定。"),
                "#F6E4DA"
        ),
        new ingredient(
                9,
                new ecs("Costus Root", "木香"),
                new ecs("Earthy, warm root with a steady woody character for balanced blends.", "帶有沉穩木質與根香的木香，讓配方氣息更紮實協調。"),
                "#EFE5D8"
        ),
        new ingredient(
                10,
                new ecs("Cinnamon", "肉桂"),
                new ecs("Warm, spicy bark note that adds brisk energy and cozy depth.", "溫暖辛香的肉桂氣息，為香囊注入溫潤活力與層次。"),
                "#F9DFD6"
        ),
        new ingredient(
                11,
                new ecs("Angelica Root", "白芷"),
                new ecs("Aromatic root prized for a clean, penetrating herbal note.", "帶有清雅木質與草本香的白芷，有助通竅提香。"),
                "#E6EFF7"
        ),
        new ingredient(
                12,
                new ecs("Jasmine", "茉莉"),
                new ecs("Refined white floral scent that feels light, clear, and uplifting.", "清雅脫俗的茉莉花香，帶來明亮舒展的草花氣息。"),
                "#F3EFE6"
        ),
        new ingredient(
                13,
                new ecs("Atractylodes Rhizome", "蒼朮"),
                new ecs("Dry, earthy rhizome traditionally used in purifying, moisture-resisting blends.", "乾爽沉穩的草本根莖，常用於淨化空氣與祛除濕氣。"),
                "#E5EFE0"
        ),
        new ingredient(
                14,
                new ecs("Sweet Flag", "石菖蒲"),
                new ecs("Fresh, sharp herbal rhizome used to sharpen clarity and alertness.", "清香醒神的石菖蒲，有助保持頭腦清晰與專注。"),
                "#E6ECF7"
        ),
        new ingredient(
                15,
                new ecs("Mugwort Leaf", "艾葉"),
                new ecs("Classic herbal leaf with a clean, protective earthy aroma.", "傳統草本艾葉，散發純淨自然的草木氣息。"),
                "#E2EFE2"
        ),
        new ingredient(
                16,
                new ecs("Patchouli", "廣藿香"),
                new ecs("Rich, musky herbal note that grounds blends and clears heavy stuffiness.", "醇厚沉穩的廣藿香，有助化濁並增添深邃草本底蘊。"),
                "#E5ECE6"
        ),
        new ingredient(
                17,
                new ecs("Rosemary", "迷迭香"),
                new ecs("Crisp, invigorating leaf scent that supports alertness and focus.", "清冽醒神的迷迭香，有助維持清晰思緒與專注力。"),
                "#E1EEF8"
        ),
        new ingredient(
                18,
                new ecs("Lemongrass", "香茅"),
                new ecs("Bright, lemony grass aroma that freshens space and lifts mood.", "明亮清新的香茅氣息，帶來清爽活力與潔淨感。"),
                "#EAF4D8"
        ),
        new ingredient(
                19,
                new ecs("Sweet Orange Peel", "甜橙皮"),
                new ecs("Sunny, sweet citrus peel that adds cheerful warmth and brightness.", "香甜明亮的甜橙皮，為香氣增添溫暖陽光般的活力。"),
                "#FEE8C8"
        )
];

const INGREDIENT_LOOKUP_BY_CHINESE =
{
        "薄荷": all_ingredients[0],
        "陳皮": all_ingredients[1],
        "玫瑰": all_ingredients[2],
        "佛手": all_ingredients[3],
        "青蒿": all_ingredients[4],
        "桂花": all_ingredients[5],
        "合歡花": all_ingredients[6],
        "沉香": all_ingredients[7],
        "老山檀香": all_ingredients[8],
        "木香": all_ingredients[9],
        "肉桂": all_ingredients[10],
        "白芷": all_ingredients[11],
        "茉莉": all_ingredients[12],
        "蒼朮": all_ingredients[13],
        "石菖蒲": all_ingredients[14],
        "艾葉": all_ingredients[15],
        "廣藿香": all_ingredients[16],
        "迷迭香": all_ingredients[17],
        "香茅": all_ingredients[18],
        "甜橙皮": all_ingredients[19]
};

const FORTUNE_CATALOG =
{
        "健康":
        [
                {
                        tier: "極大吉",
                        tier_english: "Supreme Blessing",
                        phrase: "春深不語，身輕如葉。",
                        phrase_english: "Late spring speaks softly; the body feels light as a leaf.",
                        formula_name: "輕身悅神方",
                        formula_name_english: "Lightness & Uplift Blend",
                        mechanism: "青蒿與薄荷清透微涼，佛手與陳皮理氣健脾，玫瑰舒展身心。此方香氣輕靈上揚，帶有清新的柑橘花草茶香，適合神清氣爽時佩戴，幫助維持氣血通暢與身心輕盈。",
                        mechanism_english: "Sweet wormwood and peppermint feel crisp and cool, Buddha's hand and aged tangerine peel smooth qi, and rose eases tension.",
                        ingredient_names: ["薄荷", "陳皮", "玫瑰", "佛手", "青蒿"]
                },
                {
                        tier: "超大吉",
                        tier_english: "Grand Blessing",
                        phrase: "月落枕邊，氣順心安。",
                        phrase_english: "Moonlight rests by the pillow; breath flows smoothly and heart is at ease.",
                        formula_name: "安神定志方",
                        formula_name_english: "Calm & Restful Blend",
                        mechanism: "沉香與老山檀香作為強效定香基底，合歡花與玫瑰溫柔安撫，桂花增添愉悅甜香。香氣溫潤深沉，能透過嗅覺舒緩身心，享受一夜好眠與高品質休息。",
                        mechanism_english: "Agarwood and old sandalwood anchor a deep base while albizia flower, rose, and sweet osmanthus bring gentle comfort.",
                        ingredient_names: ["桂花", "合歡花", "沉香", "老山檀香", "玫瑰"]
                },
                {
                        tier: "大大吉",
                        tier_english: "Great Blessing",
                        phrase: "微光入息，元氣充盈。",
                        phrase_english: "Soft light enters with the breath as vitality fills up.",
                        formula_name: "培元養氣方",
                        formula_name_english: "Vitality & Warmth Blend",
                        mechanism: "補氣需醒脾，以木香、陳皮與佛手理氣醒脾，搭配肉桂溫通經脈、老山檀香穩固底蘊。醇厚的草本木香與微辛感能溫和滋養，充沛活力，適合日常保養與元氣充電。",
                        mechanism_english: "Costus root, aged tangerine peel, and Buddha's hand pair with warming cinnamon and old sandalwood for steady vitality.",
                        ingredient_names: ["木香", "陳皮", "肉桂", "老山檀香", "佛手"]
                },
                {
                        tier: "大吉",
                        tier_english: "High Blessing",
                        phrase: "靜水養心，從容自在。",
                        phrase_english: "Still water nourishes the heart with unhurried ease.",
                        formula_name: "靜心平肝方",
                        formula_name_english: "Composed Mind Blend",
                        mechanism: "青蒿與白芷芳香通竅，搭配茉莉帶來清雅白花香，薄荷與佛手清涼舒暢。此方清幽微涼的花草氣息能帶來內心的平靜與舒展，讓每日都保持心平氣和的好狀態。",
                        mechanism_english: "Sweet wormwood and angelica root combine with light jasmine, cooling peppermint, and bright Buddha's hand.",
                        ingredient_names: ["薄荷", "青蒿", "白芷", "茉莉", "佛手"]
                },
                {
                        tier: "吉",
                        tier_english: "Good Blessing",
                        phrase: "晨露潤苗，元氣守護。",
                        phrase_english: "Morning dew moistens young sprouts as vital energy stands guard.",
                        formula_name: "清氣守護方",
                        formula_name_english: "Crisp Shield Blend",
                        mechanism: "傳統經典的草本守護香囊配方。蒼朮和艾葉清新空氣，廣藿香和石菖蒲芳香化濁。濃郁的木質草本揮發油能帶來滿滿的潔淨感，為日常出行建立一道清新的芳香保護屏障。",
                        mechanism_english: "Atractylodes and mugwort pair with patchouli, sweet flag, angelica root, and peppermint for a clean, wood-herbal aroma.",
                        ingredient_names: ["蒼朮", "白芷", "石菖蒲", "艾葉", "廣藿香", "薄荷"]
                }
        ],
        "事業":
        [
                {
                        tier: "極大吉",
                        tier_english: "Supreme Blessing",
                        phrase: "筆下生花，前程似錦。",
                        phrase_english: "Ideas bloom on the page; bright prospects lie ahead.",
                        formula_name: "啟智生慧方",
                        formula_name_english: "Clarity & Insight Blend",
                        mechanism: "沉香與老山檀香穩重定神、提升氣場，石菖蒲、迷迭香與薄荷能瞬間帶來極致的清涼穿透感，幫助大腦保持高度清晰與靈感湧現，在關鍵時刻大放異彩。",
                        mechanism_english: "Agarwood and old sandalwood steady the mood while sweet flag, rosemary, and peppermint bring a crisp, alert finish.",
                        ingredient_names: ["沉香", "石菖蒲", "迷迭香", "薄荷", "老山檀香"]
                },
                {
                        tier: "超大吉",
                        tier_english: "Grand Blessing",
                        phrase: "燈火通明，志在青雲。",
                        phrase_english: "Bright lamps shine on as ambition aims high.",
                        formula_name: "提神明目方",
                        formula_name_english: "Focus & Refresh Blend",
                        mechanism: "薄荷與迷迭香富含提神醒腦的天然揮發物，香茅與佛手帶來清涼明目的檸檬柑橘草香。清透的氣息能瞬間注入專注力，讓思緒敏銳高效、一路順暢。",
                        mechanism_english: "Peppermint and rosemary pair with lemongrass and Buddha's hand for a bright, citrus-herbal scent that feels crisp and awake.",
                        ingredient_names: ["薄荷", "迷迭香", "青蒿", "香茅", "佛手"]
                },
                {
                        tier: "大大吉",
                        tier_english: "Great Blessing",
                        phrase: "晨光入卷，智慧初開。",
                        phrase_english: "Morning light reaches the pages as fresh insight awakens.",
                        formula_name: "舒心展志方",
                        formula_name_english: "Open Mind & Drive Blend",
                        mechanism: "佛手與甜橙皮富含柑橘類精油，帶來明亮活力；玫瑰與茉莉愉悅心情，木香穩住節奏。清甜花果香能激發創造力與行動力，適合開展新計畫時佩戴，保持積極正向的探索熱忱。",
                        mechanism_english: "Buddha's hand and sweet orange peel add citrus brightness, rose and jasmine soften the mood, and costus root anchors the blend.",
                        ingredient_names: ["佛手", "木香", "甜橙皮", "玫瑰", "茉莉"]
                },
                {
                        tier: "大吉",
                        tier_english: "High Blessing",
                        phrase: "靜水藏珠，蓄勢騰飛。",
                        phrase_english: "Still waters hold pearls while momentum gathers to rise.",
                        formula_name: "沉心靜氣方",
                        formula_name_english: "Composed Focus Blend",
                        mechanism: "以蒼朮與廣藿香調和氣息，木香帶來中式靜謐的木質香氣，完美契合檀香與沉香的雙重木質調。沉穩厚實的香氣能讓人從容定心、穩健前行，迎接亮眼成果。",
                        mechanism_english: "Atractylodes and patchouli blend with costus root, old sandalwood, and agarwood for a calm, wood-forward aroma.",
                        ingredient_names: ["老山檀香", "蒼朮", "沉香", "木香", "廣藿香"]
                },
                {
                        tier: "吉",
                        tier_english: "Good Blessing",
                        phrase: "順風順水，豁然開朗。",
                        phrase_english: "With fair wind and smooth water, the outlook opens wide.",
                        formula_name: "暢意開懷方",
                        formula_name_english: "Clear Outlook Blend",
                        mechanism: "陳皮、木香與佛手強效順暢氣息，薄荷與青蒿帶來清涼開闊感。此方帶有獨特的柑橘草本清香，能幫助打開思路、轉換全新視角，讓工作節奏更加流暢自如。",
                        mechanism_english: "Aged tangerine peel, costus root, and Buddha's hand meet cooling peppermint and sweet wormwood for an open, airy finish.",
                        ingredient_names: ["陳皮", "木香", "佛手", "薄荷", "青蒿"]
                }
        ],
        "家庭":
        [
                {
                        tier: "極大吉",
                        tier_english: "Supreme Blessing",
                        phrase: "燈暖一屋，笑語常棲。",
                        phrase_english: "Warm lamps fill the house and laughter lingers daily.",
                        formula_name: "滿室生香方",
                        formula_name_english: "Warm Hearth Blend",
                        mechanism: "桂花甜潤，肉桂帶有溫暖馥郁的辛香，陳皮與甜橙皮增添陽光果香，老山檀香提供沉穩的木質底蘊。能營造出如冬日暖陽般的家庭氛圍，增進家人之間的幸福凝聚力。",
                        mechanism_english: "Sweet osmanthus, warm cinnamon, aged tangerine peel, sweet orange peel, and old sandalwood create a cozy, welcoming home note.",
                        ingredient_names: ["桂花", "肉桂", "陳皮", "老山檀香", "甜橙皮"]
                },
                {
                        tier: "超大吉",
                        tier_english: "Grand Blessing",
                        phrase: "風過窗紗，滿室清歡。",
                        phrase_english: "Breeze passes the sheer curtain, bringing quiet joy through the room.",
                        formula_name: "清心和氣方",
                        formula_name_english: "Breezy Harmony Blend",
                        mechanism: "茉莉與桂花清雅脫俗，香茅與佛手富含天然清新成分，淨化居家空氣，薄荷增添一絲微涼。帶來如微風拂過般的清爽愜意，讓家中時時刻刻充滿歡聲笑語。",
                        mechanism_english: "Jasmine and osmanthus pair with bright lemongrass, Buddha's hand, and a light touch of peppermint for an airy room scent.",
                        ingredient_names: ["茉莉", "香茅", "薄荷", "佛手", "桂花"]
                },
                {
                        tier: "大大吉",
                        tier_english: "Great Blessing",
                        phrase: "露棲階前，和氣綿長。",
                        phrase_english: "Dew settles on the steps as lasting harmony grows.",
                        formula_name: "安居寧神方",
                        formula_name_english: "Peaceful Home Blend",
                        mechanism: "佛手與桂花帶來溫柔能量，合歡花與玫瑰象徵和合美滿，老山檀香增添安穩感。香氣柔和且充滿安全感，讓家人相處更加融洽，家庭氣氛溫馨升溫。",
                        mechanism_english: "Buddha's hand and osmanthus join albizia flower, rose, and old sandalwood for a soft, steady household aroma.",
                        ingredient_names: ["合歡花", "老山檀香", "佛手", "玫瑰", "桂花"]
                },
                {
                        tier: "大吉",
                        tier_english: "High Blessing",
                        phrase: "花開滿園，相伴暖心。",
                        phrase_english: "Blossoms fill the garden and warm companionship stays close.",
                        formula_name: "溫陽暖居方",
                        formula_name_english: "Sunny Comfort Blend",
                        mechanism: "以甜橙皮與桂花點綴艾葉與肉桂的溫暖，白芷通竅提香，氣味明亮醇厚、溫潤怡人。為居家空間注入滿滿的陽光氣息與生機活力，讓一家人倍感溫馨舒適。",
                        mechanism_english: "Sweet orange peel and osmanthus brighten mugwort, cinnamon, and angelica root with a warm, sunny balance.",
                        ingredient_names: ["艾葉", "甜橙皮", "肉桂", "桂花", "白芷"]
                },
                {
                        tier: "吉",
                        tier_english: "Good Blessing",
                        phrase: "吉祥安康，家和萬事興。",
                        phrase_english: "Peace and wellness prevail; harmony at home brings everything forward.",
                        formula_name: "淨宅納福方",
                        formula_name_english: "Fresh Sanctuary Blend",
                        mechanism: "結合香茅、廣藿香、艾葉與蒼朮的天然草本揮發油，搭配白芷的純淨草本香，極具穿透力，能讓居家環境保持乾爽清新、潔淨宜人，全方位守護全家的安寧與幸福。",
                        mechanism_english: "Lemongrass, patchouli, mugwort, atractylodes, and angelica root deliver a crisp, dry herbal scent for living spaces.",
                        ingredient_names: ["香茅", "廣藿香", "艾葉", "蒼朮", "白芷"]
                }
        ],
        "財運":
        [
                {
                        tier: "極大吉",
                        tier_english: "Supreme Blessing",
                        phrase: "金波湧月，財照玉堂。",
                        phrase_english: "Golden waves rise with the moon; fortune lights the hall.",
                        formula_name: "招財聚氣方",
                        formula_name_english: "Wealth & Qi Gathering Blend",
                        mechanism: "檀香與沉香穩住強大氣場，肉桂與陳皮的濃郁香氣自古寓意豐饒富足，迷迭香與石菖蒲維持清晰決策力。香氣華貴豐滿，幫助凝聚好運與豐盛能量。",
                        mechanism_english: "Sandalwood and agarwood ground a strong aura, cinnamon and aged tangerine peel evoke abundance, and rosemary with sweet flag support sharp decisions.",
                        ingredient_names: ["老山檀香", "沉香", "肉桂", "迷迭香", "石菖蒲", "陳皮"]
                },
                {
                        tier: "超大吉",
                        tier_english: "Grand Blessing",
                        phrase: "春水送財，花路正開。",
                        phrase_english: "Spring waters bring prosperity as the path of blossoms opens.",
                        formula_name: "迎祥納福方",
                        formula_name_english: "Auspicious Fortune Blend",
                        mechanism: "沉香引來吉瑞氣場，玫瑰與桂花象徵繁花富貴，廣藿香與佛手帶來順遂能量。氣味芬芳討喜，能增添貴人緣與好機遇，讓財富之路越走越寬廣。",
                        mechanism_english: "Agarwood sets a calm, auspicious tone, rose and osmanthus bring sweet warmth, and patchouli with Buddha's hand keep momentum smooth.",
                        ingredient_names: ["沉香", "玫瑰", "廣藿香", "佛手", "桂花"]
                },
                {
                        tier: "大大吉",
                        tier_english: "Great Blessing",
                        phrase: "曉光入戶，財氣生輝。",
                        phrase_english: "Dawn light enters the doorway, bright with fresh fortune.",
                        formula_name: "醒神開源方",
                        formula_name_english: "Alertness & Opportunity Blend",
                        mechanism: "甜橙皮與香茅香氣上揚且充滿擴張力，白芷與薄荷通竅醒神，搭配沉香穩住氣場。高昂明亮的香氣能激發敏銳的商業靈感，把握每一個創富良機。",
                        mechanism_english: "Sweet orange peel and lemongrass lift the mood, angelica root and peppermint refresh clarity, and agarwood keeps things steady.",
                        ingredient_names: ["甜橙皮", "香茅", "薄荷", "白芷", "沉香"]
                },
                {
                        tier: "大吉",
                        tier_english: "High Blessing",
                        phrase: "步步高升，富貴盈門。",
                        phrase_english: "Step by steady step upward, with abundance filling the home.",
                        formula_name: "穩中求進方",
                        formula_name_english: "Steady Progress Blend",
                        mechanism: "運用木香、陳皮與廣藿香的醇厚香氣，搭配老山檀香與蒼朮，帶來敦厚踏實、充滿大地能量的安全感。幫助在理財與事業規劃上穩紮穩打、累積豐碩成果，讓財庫日漸充盈。",
                        mechanism_english: "Costus root, aged tangerine peel, and patchouli pair with old sandalwood and atractylodes for a grounded, steady rhythm.",
                        ingredient_names: ["蒼朮", "陳皮", "木香", "老山檀香", "廣藿香"]
                },
                {
                        tier: "吉",
                        tier_english: "Good Blessing",
                        phrase: "瑞氣盈室，好運連連。",
                        phrase_english: "Auspicious air fills the room and good luck follows in waves.",
                        formula_name: "納吉生財方",
                        formula_name_english: "Good Fortune & Growth Blend",
                        mechanism: "肉桂的辛甘與迷迭香、石菖蒲的清新穿透香氣，搭配艾葉與白芷，能為空間與自身帶來煥然一新的正能量，吸引好運與契機靠近，迎接源源不絕的驚喜與收穫。",
                        mechanism_english: "Warm cinnamon, crisp rosemary, and sweet flag join mugwort and angelica root for a fresh, lively scent profile.",
                        ingredient_names: ["艾葉", "肉桂", "石菖蒲", "白芷", "迷迭香"]
                }
        ],
        "愛情":
        [
                {
                        tier: "極大吉",
                        tier_english: "Supreme Blessing",
                        phrase: "宜逢良人，花開正好。",
                        phrase_english: "Favorable for meeting a kindred spirit just as flowers bloom.",
                        formula_name: "傾心和合方",
                        formula_name_english: "Warm Harmony Blend",
                        mechanism: "玫瑰與桂花帶來極致的甜潤親和力，甜橙皮與合歡花營造幸福愉悅感，老山檀香增添深情氛圍，無限放大個人的溫柔魅力，吸引美好良緣。",
                        mechanism_english: "Rose and osmanthus bring soft sweetness, sweet orange peel and albizia flower add lightness, and old sandalwood deepens warmth.",
                        ingredient_names: ["玫瑰", "桂花", "合歡花", "老山檀香", "甜橙皮"]
                },
                {
                        tier: "超大吉",
                        tier_english: "Grand Blessing",
                        phrase: "宜惜眼前，良緣美滿。",
                        phrase_english: "Cherish what is right before you; a good bond comes together.",
                        formula_name: "惜緣溫心方",
                        formula_name_english: "Heartwarming Bond Blend",
                        mechanism: "玫瑰增添好人緣，茉莉與甜橙皮讓人心情愉悅放鬆，沉香定神搭配肉桂微溫的辛香。整體氣味微甜帶暖，讓彼此相處自然甜蜜、感情持續升溫。",
                        mechanism_english: "Rose, jasmine, and sweet orange peel create an inviting aroma, balanced by agarwood and a gentle touch of cinnamon.",
                        ingredient_names: ["玫瑰", "茉莉", "甜橙皮", "沉香", "肉桂"]
                },
                {
                        tier: "大大吉",
                        tier_english: "Great Blessing",
                        phrase: "錦書將至，花期正盛。",
                        phrase_english: "Good news is on its way while the season of bloom is full.",
                        formula_name: "喜迎佳音方",
                        formula_name_english: "Welcoming Good News Blend",
                        mechanism: "茉莉與桂花氣味清雅脫俗，搭配佛手與白芷的清香及沉香的沉穩，散發獨特的氣質與魅力。適合日常佩戴，展現從容自信的風采，靜待美好佳音降臨。",
                        mechanism_english: "Jasmine and osmanthus offer delicate floral notes alongside bright Buddha's hand, angelica root, and calm agarwood.",
                        ingredient_names: ["茉莉", "佛手", "沉香", "白芷", "桂花"]
                },
                {
                        tier: "大吉",
                        tier_english: "High Blessing",
                        phrase: "歲月靜好，心悅神怡。",
                        phrase_english: "Peaceful days unfold with a calm and joyful heart.",
                        formula_name: "悅心自在方",
                        formula_name_english: "Serene Ease Blend",
                        mechanism: "佛手與陳皮帶來舒暢感，搭配茉莉、玫瑰與老山檀香的溫柔平和，讓人由內而外散發優雅從容的氣質，在感情中保持愉悅、自信與美好的狀態。",
                        mechanism_english: "Buddha's hand and aged tangerine peel bring brightness, paired with jasmine, rose, and old sandalwood for unhurried calm.",
                        ingredient_names: ["茉莉", "佛手", "老山檀香", "玫瑰", "陳皮"]
                },
                {
                        tier: "吉",
                        tier_english: "Good Blessing",
                        phrase: "溫柔相伴，花好月圓。",
                        phrase_english: "Gentle companionship under full blossoms and a full moon.",
                        formula_name: "柔情蜜意方",
                        formula_name_english: "Gentle Affection Blend",
                        mechanism: "甜橙皮、合歡花與玫瑰帶來清雅甜美的花果香，青蒿與薄荷增添一抹清爽微涼。氣味溫柔怡人，能促進彼此的默契與理解，讓每一天的相處都充滿甜蜜與和諧。",
                        mechanism_english: "Sweet orange peel, albizia flower, and rose add soft floral-citrus warmth, lifted by a cool hint of sweet wormwood and peppermint.",
                        ingredient_names: ["薄荷", "玫瑰", "青蒿", "甜橙皮", "合歡花"]
                }
        ]
};

function resolve_category_meta(category_id)
{
        for (let index = 0; index < FORTUNE_CATEGORIES.length; index++)
        {
                if (FORTUNE_CATEGORIES[index].id === category_id)
                {
                        return FORTUNE_CATEGORIES[index];
                }
        }
        return FORTUNE_CATEGORIES[0];
}

function resolve_ingredient_by_chinese(chinese_name, fallback_index)
{
        if (INGREDIENT_LOOKUP_BY_CHINESE[chinese_name])
        {
                return INGREDIENT_LOOKUP_BY_CHINESE[chinese_name];
        }
        return all_ingredients[fallback_index % all_ingredients.length];
}

function preload_fortune_draw(category_id)
{
        const category_meta = resolve_category_meta(category_id);
        const section_entries = FORTUNE_CATALOG[category_meta.source_section] || FORTUNE_CATALOG["財運"];
        const chosen_index = Math.floor(Math.random() * section_entries.length);
        const chosen_entry = section_entries[chosen_index];

        const selected_ingredients = [];
        for (let index = 0; index < NOOF_ORDER_INGREDIENTS; index++)
        {
                const raw_name = chosen_entry.ingredient_names[index];
                selected_ingredients.push(resolve_ingredient_by_chinese(raw_name, index));
        }

        const preloaded_draw =
        {
                category_id: category_meta.id,
                category_chinese: category_meta.label_chinese,
                category_english: category_meta.label_english,
                lucky_phrase: chosen_entry.phrase,
                lucky_phrase_english: chosen_entry.phrase_english,
                high_low_chim: chosen_entry.tier,
                high_low_chim_english: chosen_entry.tier_english,
                formula_name: chosen_entry.formula_name,
                formula_name_english: chosen_entry.formula_name_english,
                mechanism: chosen_entry.mechanism,
                mechanism_english: chosen_entry.mechanism_english,
                all_ingredient_names: [...chosen_entry.ingredient_names],
                ingredients: selected_ingredients
        };

        debug_log_draw(preloaded_draw);
        return preloaded_draw;
}

function make_new_order(preloaded_draw)
{
        if (preloaded_draw && Array.isArray(preloaded_draw.ingredients) && preloaded_draw.ingredients.length === NOOF_ORDER_INGREDIENTS)
        {
                return [...preloaded_draw.ingredients];
        }

        const fallback_order = [...all_ingredients];
        for (let i = fallback_order.length - 1; i > 0; i--)
        {
                const j = Math.floor(Math.random() * (i + 1));
                [fallback_order[i], fallback_order[j]] = [fallback_order[j], fallback_order[i]];
        }

        fallback_order.length = NOOF_ORDER_INGREDIENTS;
        return fallback_order;
}

function debug_log_draw(draw_data)
{
        console.log("------------| preloaded draw |--------------------------------------------------------------------------");
        console.log(
                "Category: %s (%s) | Chim: %s (%s) | Phrase: %s | Formula: %s (%s)",
                draw_data.category_chinese,
                draw_data.category_english,
                draw_data.high_low_chim,
                draw_data.high_low_chim_english,
                draw_data.lucky_phrase,
                draw_data.formula_name,
                draw_data.formula_name_english
        );

        draw_data.ingredients.forEach((item) =>
        {
                console.log
                (
                        "< #%d %s | %s > \n├ %s\n╰─ %s",
                        item.id,
                        item.name.english,
                        item.name.chinese,
                        item.explanation.english,
                        item.explanation.chinese
                );
        });
}
