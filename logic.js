const NOOF_ORDER_INGREDIENTS = 4;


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
        constructor(name, explanation)
        {
                this.name = name;
                this.explanation = explanation;
        }
}


const all_ingredients =
[
        new ingredient(
                new ecs( "Mugwort Leaf", "艾葉" ), 
                new ecs( "An earthy, herbaceous leaf traditionally used to repel insects and ward off dampness.", "帶有草本清香的葉片，傳統上用於驅蟲避邪及祛除濕氣。" )
                ),
        new ingredient(
                new ecs( "Clove", "丁香" ),
                new ecs( "A warm, spicy flower bud that anchors the scent, purifies the air, and deters mosquitoes.", "氣味濃郁辛香的花蕾，能穩固香氣、淨化空氣並驅趕蚊蟲。" )
                ),
        new ingredient(
                new ecs( "Angelica Root", "白芷" ),
                new ecs( "A woody, aromatic root prized for clearing nasal passages and dispelling dampness.", "帶有木質香氣的根部藥材，有助於通鼻竅及祛風除濕。" )),
        new ingredient(
                new ecs( "Patchouli", "藿香" ),
                new ecs( "A rich, musky herb that refreshes the mind and relieves summer heat and stuffiness.", "香氣醇厚的草本植物，能夠提神醒腦並緩解暑熱悶氣。" )
                ),
        new ingredient(
                new ecs( "Sweet Flag", "石菖蒲" ),
                new ecs( "A fresh, citrusy-woody rhizome known for sharpening focus and keeping pests away.", "散發清新木質柑橘調的根莖，有助於開竅醒神及驅蟲。" )
                ),
        new ingredient(
                new ecs( "Sandalwood", "檀香" ),
                new ecs( "A soft, creamy wood that calms the mind and provides a soothing, long-lasting base note.", "溫潤柔和的木質香料，能安神定志並提供持久舒緩的基調。" )
                )
];


function make_new_order()
{
	const new_order = [...all_ingredients];

	for (let i = new_order.length - 1; i > 0; i--)
	{
		const j = Math.floor(Math.random() * (i + 1));

		[new_order[i], new_order[j]] = [new_order[j], new_order[i]];
	}

        new_order.length = NOOF_ORDER_INGREDIENTS;

        debug_log_order(new_order);

	return new_order;
}

function debug_log_order(order)
{
        console.log("------------| new order |------------------------------------------------------------------------------");

	order.forEach((ingredient) =>
	{
		console.log
		(
			"< %s | %s > \n├ %s\n╰─ %s",
			ingredient.name.english,
			ingredient.name.chinese,
			ingredient.explanation.english,
			ingredient.explanation.chinese
		);
	}
	);
}
