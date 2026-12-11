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
                new ecs("Old Sandalwood", "老山檀香"),
                new ecs("Anchors energy and calms restlessness with a warm, creamy wood note.", "溫潤沉穩的木質香氣，有助定神安撫並穩固氣場。"),
                "#F9E4E3"
        ),
        new ingredient(
                1,
                new ecs("Agarwood", "沉香"),
                new ecs("Deep resinous aroma traditionally used to steady focus and clear mental noise.", "深邃醇厚的沉香木氣息，有助收斂心神與穩定思緒。"),
                "#FCEAD8"
        ),
        new ingredient(
                2,
                new ecs("White Cardamom", "白荳蔻"),
                new ecs("Warm aromatic spice that refreshes stagnant air and lifts sluggishness.", "帶有辛香與清雅氣息的香料，有助化濁醒脾與提振精神。"),
                "#FBF2D6"
        ),
        new ingredient(
                3,
                new ecs("Cinnamon Bark", "桂皮"),
                new ecs("Warming spice note that brings vitality and brisk warmth to the blend.", "溫暖辛香的桂皮氣息，為配方增添溫潤活力。"),
                "#E4F3E7"
        ),
        new ingredient(
                4,
                new ecs("Rosemary", "迷迭香"),
                new ecs("Crisp herbal leaf known for keeping thoughts clear and alert.", "清冽草本香氣，有助保持頭腦清晰與專注度。"),
                "#E2EEF8"
        ),
        new ingredient(
                5,
                new ecs("Sweet Flag", "石菖蒲"),
                new ecs("Fresh herbal rhizome traditionally used to sharpen clarity and ward off stuffiness.", "清香醒神的草本根莖，傳統上用於開竅醒腦與化濁。"),
                "#ECE5F7"
        ),
        new ingredient(
                6,
                new ecs("Damask Rose", "大馬士革玫瑰"),
                new ecs("Rich floral aroma that softens tension and adds warm affection.", "濃郁芬芳的玫瑰花香，柔和舒緩並增添親和氣息。"),
                "#F8E3EB"
        ),
        new ingredient(
                7,
                new ecs("Osmanthus", "桂花"),
                new ecs("Sweet, gentle floral scent that feels welcoming and uplifting.", "清甜柔和的桂花香，帶來溫潤愉悅的氛圍。"),
                "#FFF0D6"
        ),
        new ingredient(
                8,
                new ecs("Albizia Flower", "合歡花"),
                new ecs("Soft floral note associated with easing emotional strain and harmony.", "柔和細膩的花香，有助舒緩情緒緊繃與營造和諧感。"),
                "#E6F4EE"
        ),
        new ingredient(
                9,
                new ecs("Tonka Bean", "零陵香豆"),
                new ecs("Warm vanilla-like aromatic seed that rounds out sweet and woody notes.", "帶有天然香草奶甜感的豆香，讓整體香氣圓潤持久。"),
                "#F4E8DC"
        ),
        new ingredient(
                10,
                new ecs("Sichuan Pepper", "花椒"),
                new ecs("Sharp, bright spice aroma used in traditional dry and protective blends.", "明亮辛香的花椒氣息，常見於傳統乾爽調香配方中。"),
                "#E5EFF7"
        ),
        new ingredient(
                11,
                new ecs("Blue Gum Eucalyptus", "藍膠尤加利葉"),
                new ecs("Cool, penetrating leaf scent that clears heavy air and sharpens focus.", "清涼穿透感強的尤加利葉香，有助提神醒腦與保持清爽。"),
                "#E3F2F0"
        ),
        new ingredient(
                12,
                new ecs("Jiangzhen Incense", "降真香"),
                new ecs("Classic incense wood with a steady, elevating aroma.", "傳統降真香氣息，沉穩清雅且富有層次。"),
                "#F5E5E2"
        ),
        new ingredient(
                13,
                new ecs("Mugwort Leaf", "艾葉"),
                new ecs("Earth-toned herbal leaf traditionally paired with dry, purifying blends.", "傳統草本艾葉氣息，溫和純淨並帶有自然草木感。"),
                "#E7F2E3"
        ),
        new ingredient(
                14,
                new ecs("Dried Tangerine Peel", "陳皮"),
                new ecs("Aged citrus peel offering warm brightness and smooth balance.", "陳香與柑橘清香交織的陳皮，讓香氣溫和通透。"),
                "#FDE9D7"
        )
];

const INGREDIENT_LOOKUP_BY_CHINESE =
{
        "老山檀香": all_ingredients[0],
        "沉香": all_ingredients[1],
        "白荳蔻": all_ingredients[2],
        "桂皮": all_ingredients[3],
        "迷迭香": all_ingredients[4],
        "石菖蒲": all_ingredients[5],
        "菖蒲": all_ingredients[5],
        "大馬士革玫瑰": all_ingredients[6],
        "玫瑰": all_ingredients[6],
        "玫瑰花": all_ingredients[6],
        "重瓣紅玫瑰": all_ingredients[6],
        "桂花": all_ingredients[7],
        "合歡花": all_ingredients[8],
        "零陵香豆（Tonka bean）": all_ingredients[9],
        "零陵香豆": all_ingredients[9],
        "零陵香": all_ingredients[9],
        "花椒": all_ingredients[10],
        "藍膠尤加利葉": all_ingredients[11],
        "降真香": all_ingredients[12],
        "艾葉": all_ingredients[13],
        "陳皮": all_ingredients[14]
};

const FORTUNE_CATALOG =
{
        "財運":
        [
                {
                        tier: "上上籤",
                        tier_english: "Supreme Fortune",
                        phrase: "金波湧月，財照玉堂。",
                        formula_name: "招財聚氣方",
                        mechanism: "檀香與沉香穩住強大氣場，桂皮與白荳蔻的濃郁辛香自古寓意豐饒招財，迷迭香維持決策腦力。香氣華貴豐滿，適合財運極佳時聚攏財氣。",
                        ingredient_names: ["老山檀香", "沉香", "白荳蔻", "桂皮", "迷迭香"]
                },
                {
                        tier: "上籤",
                        tier_english: "Upper Fortune",
                        phrase: "春水送財，花路正開。",
                        formula_name: "迎祥納福方",
                        mechanism: "降真香引吉瑞，牡丹皮帶有獨特清香，玫瑰象徵繁花富貴，廣藿香化解阻礙。氣味芬芳討喜，適合財運順遂時增添貴人運與好機遇。",
                        ingredient_names: ["降真香", "玫瑰", "陳皮", "桂花", "石菖蒲"]
                },
                {
                        tier: "中上籤",
                        tier_english: "Upper-Middle Fortune",
                        phrase: "曉光入戶，財氣初生。",
                        formula_name: "醒神開源方",
                        mechanism: "檸檬皮與香茅香氣上揚且充滿擴張力，辛夷通竅。以乾燥樹脂狀的「乳香」替換會滲油的蘇合香，強效醒神且不染污布袋。適合創業初期，以高昂的香氣激發敏銳的商業嗅覺。",
                        ingredient_names: ["迷迭香", "陳皮", "白荳蔻", "桂花", "艾葉"]
                },
                {
                        tier: "中籤",
                        tier_english: "Middle Fortune",
                        phrase: "花未全開，財守方來。",
                        formula_name: "穩中求進方",
                        mechanism: "運用木香與砂仁強化「芳香醒脾」之力。此方香氣敦厚踏實、充滿大地泥土與中藥木質的安全感，提醒求財需穩紮穩打、守住資源。",
                        ingredient_names: ["陳皮", "老山檀香", "白荳蔻", "艾葉", "沉香"]
                },
                {
                        tier: "中下籤",
                        tier_english: "Lower-Middle Fortune",
                        phrase: "守拙待時，財勿強求。",
                        formula_name: "淨化轉運方",
                        mechanism: "桂枝的辛甘與零陵香的特異香氣，能強效辟除空間與自身磁場的晦氣。適合投資受挫時，用以淨化負能量，沉澱心緒以待時機。",
                        ingredient_names: ["艾葉", "零陵香豆", "石菖蒲", "桂皮", "沉香"]
                }
        ],
        "愛情":
        [
                {
                        tier: "上上籤",
                        tier_english: "Supreme Fortune",
                        phrase: "宜逢良人，花開正好。",
                        formula_name: "傾心和合方",
                        mechanism: "以乾燥的零陵香豆取代會引發發霉的香草莢。玫瑰與桂花帶來極致的甜潤親和力，零陵香豆的天然香草奶甜味激發多巴胺，檀香營造深情氛圍，能無限放大溫柔魅力。",
                        ingredient_names: ["大馬士革玫瑰", "桂花", "合歡花", "老山檀香", "零陵香豆"]
                },
                {
                        tier: "上籤",
                        tier_english: "Upper Fortune",
                        phrase: "宜惜眼前，良緣漸成。",
                        formula_name: "惜緣溫心方",
                        mechanism: "以重瓣紅玫瑰替換易碎無味的桃花。玫瑰招人緣，茉莉與甜橙讓人放鬆，沉香定神搭配桂皮微溫的辛香。整體氣味微甜帶暖，讓相處自然無壓、感情穩步升溫。",
                        ingredient_names: ["重瓣紅玫瑰", "沉香", "桂皮", "桂花", "零陵香豆"]
                },
                {
                        tier: "中上籤",
                        tier_english: "Upper-Middle Fortune",
                        phrase: "宜守宜候，花期將至。",
                        formula_name: "靜候佳音方",
                        mechanism: "綠萼梅與梔子花氣味清雅脫俗，搭配佛手與白芷的清香透絡，帶有一絲清冷高潔感。適合曖昧期等待回應時，展現不卑不亢的自信與從容。",
                        ingredient_names: ["合歡花", "沉香", "桂花", "大馬士革玫瑰", "白荳蔻"]
                },
                {
                        tier: "中籤",
                        tier_english: "Middle Fortune",
                        phrase: "宜靜宜等，緣來不驚。",
                        formula_name: "忘憂平靜方",
                        mechanism: "捨棄遇潮會染黃布料的鬱金，改以佛手與香附搭配作為理氣解鬱組合。搭配茉莉與老山檀香的平和，能化解患得患失，幫助人在平淡期保持情緒平穩與獨立。",
                        ingredient_names: ["合歡花", "老山檀香", "桂花", "零陵香豆", "艾葉"]
                },
                {
                        tier: "中下籤",
                        tier_english: "Lower-Middle Fortune",
                        phrase: "宜正宜柔，雲開見月。",
                        formula_name: "柔肝解怨方",
                        mechanism: "捨棄氣味過於霸道似藥膳的當歸，改以氣味清雅的香櫞。柴胡與薄荷疏解鬱氣，香櫞與玫瑰理氣柔肝。氣味溫柔帶微涼，適合爭吵磨合後，釋懷負面情緒，以柔克剛。",
                        ingredient_names: ["大馬士革玫瑰", "合歡花", "艾葉", "桂花", "老山檀香"]
                }
        ],
        "事業":
        [
                {
                        tier: "上上籤",
                        tier_english: "Supreme Fortune",
                        phrase: "筆下生花，前程似錦。",
                        formula_name: "啟智生慧方",
                        mechanism: "沉香穩重定神，降真香提升氣場。藍膠尤加利與迷迭香取代易昇華的冰片與無味的遠志，能瞬間帶來極致的清涼穿透感，幫助巔峰期的大腦保持高度清晰與靈感湧現。",
                        ingredient_names: ["沉香", "藍膠尤加利葉", "石菖蒲", "迷迭香", "降真香"]
                },
                {
                        tier: "上籤",
                        tier_english: "Upper Fortune",
                        phrase: "燈火通明，志在青雲。",
                        formula_name: "提神明目方",
                        mechanism: "薄荷與迷迭香富含強效提神的醒腦揮發物，檸檬馬鞭草與菊花帶來清熱明目的微涼檸檬草香。適合長期熬夜奮戰時，清透的氣息能迅速掃除腦霧。",
                        ingredient_names: ["迷迭香", "藍膠尤加利葉", "石菖蒲", "陳皮", "白荳蔻"]
                },
                {
                        tier: "中上籤",
                        tier_english: "Upper-Middle Fortune",
                        phrase: "晨光入卷，智慧初開。",
                        formula_name: "疏肝解鬱方",
                        mechanism: "佛手與甜橙皮富含柑橘類精油，理氣舒壓；玫瑰茉莉愉悅心情。適合事業剛起步時，化解初期的緊繃壓力，保持積極正向的探索心態。",
                        ingredient_names: ["玫瑰", "桂花", "陳皮", "迷迭香", "老山檀香"]
                },
                {
                        tier: "中籤",
                        tier_english: "Middle Fortune",
                        phrase: "靜水藏珠，功待時成。",
                        formula_name: "沉心靜氣方",
                        mechanism: "以蒼朮與厚樸寬中燥濕，側柏葉帶來中式靜謐的松柏香氣，完美契合檀香與沉香的雙重木質調。沉穩厚實的香氣能克制浮躁，幫助靜心打磨實力。",
                        ingredient_names: ["老山檀香", "沉香", "艾葉", "白荳蔻", "桂皮"]
                },
                {
                        tier: "中下籤",
                        tier_english: "Lower-Middle Fortune",
                        phrase: "宜緩宜待，雲開見路。",
                        formula_name: "寬胸理氣方",
                        mechanism: "柴胡與香附疏肝解鬱，枳殼與蘇梗理氣寬胸。此方帶有獨特的藥草辛香，針對遇到瓶頸、胸悶氣結時，能強效疏通鬱結，轉換視角。",
                        ingredient_names: ["陳皮", "艾葉", "石菖蒲", "迷迭香", "老山檀香"]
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
                high_low_chim: chosen_entry.tier,
                high_low_chim_english: chosen_entry.tier_english,
                formula_name: chosen_entry.formula_name,
                mechanism: chosen_entry.mechanism,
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
                "Category: %s (%s) | Chim: %s (%s) | Phrase: %s | Formula: %s",
                draw_data.category_chinese,
                draw_data.category_english,
                draw_data.high_low_chim,
                draw_data.high_low_chim_english,
                draw_data.lucky_phrase,
                draw_data.formula_name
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
