var bingoList = {
	"info": {
		"combined": "true",
		"version": "HP2 v4.5 GL RU"
	},
	"normal": {
		"1": [
			{ "difficulty": 1, "id": "balcony", "amount": 1, "name": "Все 16 бобов на балконе Локхарта", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 1, "id": "gate", "amount": 1, "name": "Зайти за ворота Квиддича", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 1, "id": "bridge-slyth", "amount": 1, "name": "Починить мост на Слизерине", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "slytherin": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 1, "id": "buy-ingredients", "amount": 2, "name": "Купить каждый из ингредиентов зелий", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"2": [
			{ "difficulty": 2, "id": "peeves-kill", "amount": 1, "name": "Победить Пивза", "rowtypes": { "card": 0, "bean": 0, "star": 15 }, "skill": 0, "time": 1, "types": { "skurge": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 2, "id": "gnome-star", "amount": 1, "name": "Завершить испытание заклинания с Гномом в руке", "rowtypes": { "card": 0, "bean": 0, "star": 15 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "completion-stars" ] },
			{ "difficulty": 2, "id": "fireplace", "amount": 1, "name": "Подняться по камину на Гойле", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "goyle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 2, "id": "matches-250", "amount": 1, "name": "Проиграть матч по Квиддичу в 250 очков", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "quid": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "matches-6" ] },
			{ "difficulty": 2, "id": "forest-beans", "amount": 1, "name": "Собрать 16 бобов вокруг полого дерева в Лесу", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "forest": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"3": [
			{ "difficulty": 3, "id": "boom-jump", "amount": 1, "name": "Завершить Бумсланг", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "boom": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 3, "id": "diffindo-jump", "amount": 1, "name": "Завершить Диффиндо", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "diffindo": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "completion-stars" ] },
			{ "difficulty": 3, "id": "gryff-finish", "amount": 1, "name": "Завершить Гриффиндорский квест", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "gryff": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "completion-stars" ] },
			{ "difficulty": 3, "id": "boom-heads", "amount": 12, "name": "Срезать все головы Тентакул на Бумсланге", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "boom": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "tentaculas" ] },
		],
		"4": [
			{ "difficulty": 4, "id": "boom-frogs", "amount": 1, "name": "{3-4} шоколадные лягушки на Бумсланге", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "boom": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "frogs" ] },
			{ "difficulty": 4, "id": "willow-secrets", "amount": 2, "name": "Все секреты Ивы", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "willow": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 4, "id": "willow-lumos", "amount": 3, "name": "Заколдовать все 3 Горгульи на Иве", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "willow": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 4, "id": "bath-gnomes", "amount": 1, "name": "Создать {4-7} гномов в женском туалете", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 4, "id": "hospital-cauldron", "amount": 1, "name": "Использовать котел для зелий в больничном крыле", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "diffindo-stars-13" ] },
		],
		"5": [
			{ "difficulty": 5, "id": "gryff-stars", "amount": 1, "name": "{7-10} различных звезд Гриффиндорского квеста", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "gryff": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "stars-17", "stars-31", "stars-5" ] },
			{ "difficulty": 5, "id": "boom-secrets", "amount": 3, "name": "Все секреты Бумсланга", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "boom": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 5, "id": "skurge-jump", "amount": 1, "name": "Завершить Скурж", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "skurge": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "completion-stars" ] },
			{ "difficulty": 5, "id": "diffindo-stack", "amount": 5, "name": "Сложить стопку из 5 грибов на Диффиндо", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "diffindo": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"6": [
			{ "difficulty": 6, "id": "slyth-ing", "amount": 2, "name": "2 ингредиента зелий на Слизерине", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "slytherin": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 6, "id": "sponge-stars", "amount": 1, "name": "{7-10} различных звезд Спонжифая", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "sponge": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "stars-17", "stars-31", "stars-5" ] },
			{ "difficulty": 6, "id": "gnome-potion", "amount": 1, "name": "Сварить зелье Гномом", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "diffindo-stars-13" ] },
			{ "difficulty": 6, "id": "gnomes-clip", "amount": 1, "name": "Поместить {5-9} Гномов за границу карты", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": null },
		],
		"7": [
			{ "difficulty": 7, "id": "skurge-stars", "amount": 1, "name": "{7-10} различных звезд Скуржа", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "skurge": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "stars-17", "stars-31", "stars-5" ] },
			{ "difficulty": 7, "id": "gryff-secrets", "amount": 9, "name": "Все секреты Гриффиндорского квеста", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "gryff": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 7, "id": "goyle-lumos", "amount": 1, "name": "Заколдовать {7-10} различных Горгулий на Гойле", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "goyle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 7, "id": "frogs", "amount": 1, "name": "Съесть {5-8} шоколадных лягушек", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 7, "id": "malfoy", "amount": 1, "name": "Кинуть Гнома в Малфоя", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "slytherin": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": null },
		],
		"8": [
			{ "difficulty": 8, "id": "willow-beans", "amount": 28, "name": "Все 28 бобов на Иве", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "willow": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 8, "id": "chasm-beans", "amount": 6, "name": "Все 6 бобов в бездне", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "rictu": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 8, "id": "goyle-finish", "amount": 1, "name": "Завершить Гойла", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "goyle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 8, "id": "slytherin-jumpless", "amount": 1, "name": "Завершить Слизерин", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "slytherin": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 8, "id": "skurge-secrets", "amount": 7, "name": "Все секреты Скуржа", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "skurge": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"9": [
			{ "difficulty": 9, "id": "sponge-lumos", "amount": 5, "name": "Заколдовать все 5 Горгулий на Спонжифае", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "sponge": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 9, "id": "pots-8", "amount": 1, "name": "Опустошить {7-10} цветочных горшков", "rowtypes": { "card": 0, "bean": 10, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": null },
			{ "difficulty": 9, "id": "win-duels", "amount": 10, "name": "Выиграть все 10 поединков", "rowtypes": { "card": 20, "bean": 50, "star": 0 }, "skill": 0, "time": 1, "types": { "duels": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 9, "id": "decanters", "amount": 1, "name": "Опрокинуть {4-6} графинов", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": null },
			{ "difficulty": 9, "id": "gnomes-bicorn", "amount": 3, "name": "Кинуть 3 гномов в одну нору на Двуроге", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "bicorn": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": null },
		],
		"10": [
			{ "difficulty": 10, "id": "diffindo-stars-9", "amount": 1, "name": "{8-14} различных звезд Диффиндо", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "diffindo": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "stars-17", "stars-31", "stars-5" ] },
			{ "difficulty": 10, "id": "forest-jump", "amount": 1, "name": "Завершить Лес", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "forest": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 10, "id": "armor-10", "amount": 1, "name": "Опустошить {8-13} доспехов", "rowtypes": { "card": 0, "bean": 10, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -1 }, "weight": 0, "triggers": null },
			{ "difficulty": 10, "id": "boxes-7", "amount": 1, "name": "Опустошить {6-9} коробок с бобами", "rowtypes": { "card": 0, "bean": 10, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": null },
		],
		"11": [
			{ "difficulty": 11, "id": "silver-3", "amount": 1, "name": "Купить {1-2} серебряные карточки", "rowtypes": { "card": 5, "bean": 25, "star": 0 }, "skill": 0, "time": 1, "types": { "duels": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "buy-8" ] },
			{ "difficulty": 11, "id": "rictu-stars", "amount": 1, "name": "{7-10} различных звезд Риктусемпры", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "rictu": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "stars-17", "stars-31", "stars-5" ] },
			{ "difficulty": 11, "id": "stair-secrets", "amount": 10, "name": "Все секреты Большой лестницы", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 11, "id": "bicorn-finish", "amount": 1, "name": "Завершить Двурога", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "bicorn": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"12": [
			{ "difficulty": 12, "id": "cauldrons-10", "amount": 1, "name": "Опустошить {8-15} котлов", "rowtypes": { "card": 0, "bean": 10, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 12, "id": "buy-armor", "amount": 1, "name": "Купить Броню Квиддича", "rowtypes": { "card": 0, "bean": 25, "star": 0 }, "skill": 0, "time": 1, "types": { "duels": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 12, "id": "rictu-jump", "amount": 1, "name": "Завершить Риктусемпру", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "rictu": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "completion-stars" ] },
			{ "difficulty": 12, "id": "aragog", "amount": 1, "name": "Победить Арагога", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "forest": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"13": [
			{ "difficulty": 13, "id": "chests-skurge", "amount": 1, "name": "Открыть {6-10} сундуков на Скурже", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "skurge": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 13, "id": "quidditch-wins", "amount": 1, "name": "Выиграть {2-4} матчей по Квиддичу", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "quid": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "matches-6" ] },
			{ "difficulty": 13, "id": "goyle-secrets", "amount": 8, "name": "Все секреты Гойла", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "goyle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 13, "id": "rictu-secrets", "amount": 7, "name": "Все секреты Риктусемпры", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "rictu": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"14": [
			{ "difficulty": 14, "id": "chamber-secrets", "amount": 6, "name": "Все секреты Тайной комнаты", "rowtypes": { "card": 5, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "chamber": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 14, "id": "buy-broom", "amount": 1, "name": "Купить Нимбус 2001", "rowtypes": { "card": 0, "bean": 25, "star": 0 }, "skill": 0, "time": 1, "types": { "duels": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 14, "id": "entry-secrets", "amount": 12, "name": "Все секреты Холла", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 14, "id": "rictu-crabs", "amount": 1, "name": "Поместить {13-17} крабов в ямы на Риктусемпре", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "rictu": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"15": [
			{ "difficulty": 15, "id": "skurge-cards", "amount": 6, "name": "Все 6 карточек на Скурже", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "skurge": 1, "cauldrons": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "cards-23", "cards-37" ] },
			{ "difficulty": 15, "id": "chamber-damage", "amount": 1, "name": "Избежать урона от огня статуй змей в Тайной комнате", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "chamber": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 15, "id": "matches-6", "amount": 6, "name": "Иметь счет во всех 6 матчах по Квиддичу", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "quid": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 15, "id": "tentaculas", "amount": 1, "name": "Срезать {15-20} голов Тентакул", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "diffindo": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"16": [
			{ "difficulty": 16, "id": "goyle-cards", "amount": 6, "name": "Все 6 карточек на Гойле", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "goyle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "cards-23", "cards-37" ] },
			{ "difficulty": 16, "id": "bicorn-secrets", "amount": 7, "name": "Все секреты Двурога", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "bicorn": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 16, "id": "slyth-secrets", "amount": 8, "name": "Все секреты Слизерина", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "slytherin": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 16, "id": "bicorn-cards", "amount": 6, "name": "Все 6 карточек на Двуроге", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "bicorn": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "cards-23", "cards-37" ] },
		],
		"17": [
			{ "difficulty": 17, "id": "potions-15", "amount": 1, "name": "Иметь {5-8} зелий", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 17, "id": "stars-17", "amount": 1, "name": "{15-23} различных звезд испытаний", "rowtypes": { "card": 0, "bean": 0, "star": 50 }, "skill": 0, "time": 1, "types": { "stars": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": [ "stars-31" ] },
			{ "difficulty": 17, "id": "forest-secrets", "amount": 4, "name": "Все секреты Леса", "rowtypes": { "card": 10, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "forest": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"18": [
			{ "difficulty": 18, "id": "diffindo-stars-13", "amount": 1, "name": "Использовать {3-5} уникальных котла зелий", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "castle": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 18, "id": "imps", "amount": 1, "name": "Убить {5-9} Чертиков", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "kill": 1, "selfsynergy": -1 }, "weight": 0, "triggers": null },
			{ "difficulty": 18, "id": "bronze-4", "amount": 1, "name": "Купить {1-2} бронзовые карточки", "rowtypes": { "card": 5, "bean": 25, "star": 0 }, "skill": 0, "time": 1, "types": { "duels": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "buy-8" ] },
		],
		"19": [
			{ "difficulty": 19, "id": "diffindo-secrets", "amount": 1, "name": "Собрать {8-10} секретов на Диффиндо", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "diffindo": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 19, "id": "chamber-jump", "amount": 1, "name": "Завершить Тайную комнату", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "chamber": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 19, "id": "2-goal", "amount": 2, "name": "Побить рекорд в двух испытаниях заклинаний", "rowtypes": { "card": 0, "bean": 0, "star": 10 }, "skill": 0, "time": 1, "types": { "stars": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 19, "id": "chests-chamber", "amount": 1, "name": "Открыть {4-6} сундуков в Тайной комнате", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "chamber": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"20": [
			{ "difficulty": 20, "id": "chests-bicorn", "amount": 1, "name": "Открыть {8-14} сундуков на Двуроге", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "bicorn": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 20, "id": "sponge-secrets", "amount": 16, "name": "Все секреты Спонжифая", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "sponge": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 20, "id": "aragog-spiders", "amount": 1, "name": "Убить {10-14} пауков в битве с Арагогом", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "forest": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 20, "id": "gnome-mushrooms", "amount": 1, "name": "Сбить с ног {4-7} Гномов грибами", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -0.5 }, "weight": 0, "triggers": null },
		],
		"21": [
			{ "difficulty": 21, "id": "bicorn-ingredients", "amount": 8, "name": "Все 8 ингредиентов зелий на Двуроге", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "bicorn": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 21, "id": "basilisk", "amount": 1, "name": "Победить Василиска", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "chamber": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 21, "id": "spiders-out", "amount": 1, "name": "Убить {10-15} пауков вне битвы с Арагогом", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "kill": 1, "selfsynergy": -1 }, "weight": 0, "triggers": null },
			{ "difficulty": 21, "id": "buy-8", "amount": 1, "name": "Купить {2-4} карточки", "rowtypes": { "card": 10, "bean": 50, "star": 0 }, "skill": 0, "time": 1, "types": { "duels": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"22": [
			{ "difficulty": 22, "id": "completion-stars", "amount": 1, "name": "{4-5} завершающих звезд", "rowtypes": { "card": 0, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -2 }, "weight": 0, "triggers": null },
			{ "difficulty": 22, "id": "diffindo-cards", "amount": 6, "name": "Собрать 6 карточек на Диффиндо", "rowtypes": { "card": 10, "bean": 0, "star": 25 }, "skill": 0, "time": 1, "types": { "diffindo": 1, "selfsynergy": 0 }, "weight": 0, "triggers": [ "cards-23", "cards-37" ] },
			{ "difficulty": 22, "id": "pixies", "amount": 1, "name": "Убить {11-17} Пикси", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "kill": 1, "selfsynergy": -1 }, "weight": 0, "triggers": null },
			{ "difficulty": 22, "id": "ecto-bicorn", "amount": 1, "name": "Уничтожить {15-24} Эктоплазм на Двуроге", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "bicorn": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
		],
		"23": [
			{ "difficulty": 23, "id": "cards-23", "amount": 1, "name": "{20-27} карточки", "rowtypes": { "card": 40, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "cards": 1, "selfsynergy": -1 }, "weight": 0, "triggers": [ "cards-37" ] },
			{ "difficulty": 23, "id": "mucus-8", "amount": 1, "name": "Собрать {6-10} уникальных слизей флоббер-червя", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -1.5 }, "weight": 0, "triggers": null },
			{ "difficulty": 23, "id": "cauldrons-25", "amount":1, "name": "Опустошить {20-30} котлов", "rowtypes": { "card": 0, "bean": 20, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "cauldrons": 1, "selfsynergy": -1 }, "weight": 0, "triggers": null },
			{ "difficulty": 23, "id": "peeves-chests", "amount": 1, "name": "Открыть {3-5} сундуков с Пивзом", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -2 }, "weight": 0, "triggers": null },
		],
		"24": [
			{ "difficulty": 24, "id": "stars-31", "amount": 1, "name": "{27-36} различных звезд испытаний", "rowtypes": { "card": 0, "bean": 0, "star": 100 }, "skill": 0, "time": 1, "types": { "stars": 1, "selfsynergy": -1.5 }, "weight": 0, "triggers": [ "stars-17" ] },
			{ "difficulty": 24, "id": "stars-5", "amount": 4, "name": "{4-7} различных звезд на каждом испытании заклинания", "rowtypes": { "card": 0, "bean": 0, "star": 60 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": -2 }, "weight": 0, "triggers": [ "stars-17", "stars-31" ] },
			{ "difficulty": 24, "id": "bark", "amount": 1, "name": "Собрать {11-15} уникальных единиц коры рябины", "rowtypes": { "card": 0, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "multi": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 24, "id": "bronze-20", "amount": 1, "name": "{18-25} бронзовых карточек", "rowtypes": { "card": 40, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "cards": 1, "selfsynergy": -1 }, "weight": 0, "triggers": [ "cards-23", "cards-37", "bronze-30" ] },
		],
		"25": [
			{ "difficulty": 25, "id": "bronze-30", "amount": 1, "name": "{27-33} бронзовых карточек", "rowtypes": { "card": 60, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "cards": 1, "selfsynergy": -1.5 }, "weight": 0, "triggers": [ "cards-23", "cards-37", "bronze-20" ] },
			{ "difficulty": 25, "id": "cards-37", "amount": 1, "name": "{37-49} карточек", "rowtypes": { "card": 60, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "cards": 1, "selfsynergy": -1.5 }, "weight": 0, "triggers": [ "cards-23" ] },
			{ "difficulty": 25, "id": "gwc-lumos", "amount": 2, "name": "Заколдовать все 2 Горгульи на уровне с золотыми карточками", "rowtypes": { "card": 100, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "cards": 1, "selfsynergy": 0 }, "weight": 0, "triggers": null },
			{ "difficulty": 25, "id": "hpwc", "amount": 1, "name": "Карточка Гарри Поттера", "rowtypes": { "card": 100, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "cards": 1, "selfsynergy": -1 }, "weight": 0, "triggers": [ "cards-23", "cards-37" ] },
			{ "difficulty": 25, "id": "hpwc", "amount": 1, "name": "Карточка Гарри Поттера", "rowtypes": { "card": 100, "bean": 0, "star": 0 }, "skill": 0, "time": 1, "types": { "cards": 1, "selfsynergy": -1 }, "weight": 0, "triggers": [ "cards-23", "cards-37" ] },
		],
		"info": {
			"version": "v4.5 GL RU"
		},
		"rowtypes": {
			"card": 2,
			"bean": 1,
			"star": 3
		},
		"averageStandardDeviation": 54.28713604517094
	},
	"lockout": [
		"Have your opponent jump",
		"Have your opponent Brightness Boost",
		"Have your opponent Quidditch Warp",
		"Have your opponent collect a bean",
		"Have your opponent cast Spongify",
		"Have your opponent take damage",
	]
};
