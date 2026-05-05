// 英単語学習アプリ データ
// 各単語: { en, ja, level (1-3), example_en, example_ja, emoji }

const VOCAB_DATA = {
  "categories": [
    {
      "id": "home",
      "name": "家の中",
      "name_en": "Around the House",
      "icon": "🏠",
      "color": "#8B6F47",
      "words": [
        {
          "en": "ceiling",
          "ja": "天井",
          "level": 1,
          "emoji": "⬆️",
          "example_en": "There's a spider on the ceiling.",
          "example_ja": "天井にクモがいる。"
        },
        {
          "en": "floor",
          "ja": "床",
          "level": 1,
          "emoji": "⬇️",
          "example_en": "Please don't sit on the floor.",
          "example_ja": "床に座らないで。"
        },
        {
          "en": "wall",
          "ja": "壁",
          "level": 1,
          "emoji": "🧱",
          "example_en": "I want to paint the wall blue.",
          "example_ja": "壁を青く塗りたい。"
        },
        {
          "en": "curtain",
          "ja": "カーテン",
          "level": 1,
          "emoji": "🪟",
          "example_en": "Could you close the curtains?",
          "example_ja": "カーテンを閉めてくれる?"
        },
        {
          "en": "blinds",
          "ja": "ブラインド",
          "level": 2,
          "emoji": "🪟",
          "example_en": "The blinds are stuck again.",
          "example_ja": "ブラインドがまた動かない。"
        },
        {
          "en": "carpet",
          "ja": "カーペット",
          "level": 1,
          "emoji": "🟫",
          "example_en": "I spilled coffee on the carpet.",
          "example_ja": "カーペットにコーヒーをこぼした。"
        },
        {
          "en": "rug",
          "ja": "ラグ・敷物",
          "level": 2,
          "emoji": "🟫",
          "example_en": "This rug is from Morocco.",
          "example_ja": "このラグはモロッコ製です。"
        },
        {
          "en": "couch",
          "ja": "ソファ",
          "level": 1,
          "emoji": "🛋️",
          "example_en": "Let's watch a movie on the couch.",
          "example_ja": "ソファで映画見よう。"
        },
        {
          "en": "cushion",
          "ja": "クッション",
          "level": 1,
          "emoji": "🟪",
          "example_en": "Pass me that cushion, please.",
          "example_ja": "そのクッション取って。"
        },
        {
          "en": "armchair",
          "ja": "肘掛け椅子",
          "level": 2,
          "emoji": "🪑",
          "example_en": "Grandpa fell asleep in the armchair.",
          "example_ja": "おじいちゃんが肘掛け椅子で寝てる。"
        },
        {
          "en": "bookshelf",
          "ja": "本棚",
          "level": 1,
          "emoji": "📚",
          "example_en": "My bookshelf is overflowing.",
          "example_ja": "本棚が溢れそう。"
        },
        {
          "en": "drawer",
          "ja": "引き出し",
          "level": 1,
          "emoji": "🗄️",
          "example_en": "The keys are in the top drawer.",
          "example_ja": "鍵は一番上の引き出しにある。"
        },
        {
          "en": "closet",
          "ja": "クローゼット",
          "level": 1,
          "emoji": "🚪",
          "example_en": "I need to clean out my closet.",
          "example_ja": "クローゼットを片付けないと。"
        },
        {
          "en": "hanger",
          "ja": "ハンガー",
          "level": 1,
          "emoji": "🧥",
          "example_en": "Do you have any extra hangers?",
          "example_ja": "ハンガーの予備ある?"
        },
        {
          "en": "mirror",
          "ja": "鏡",
          "level": 1,
          "emoji": "🪞",
          "example_en": "The mirror is foggy.",
          "example_ja": "鏡が曇ってる。"
        },
        {
          "en": "lamp",
          "ja": "ランプ",
          "level": 1,
          "emoji": "💡",
          "example_en": "Could you turn off the lamp?",
          "example_ja": "ランプ消してくれる?"
        },
        {
          "en": "switch",
          "ja": "スイッチ",
          "level": 1,
          "emoji": "🔘",
          "example_en": "The light switch is broken.",
          "example_ja": "電気のスイッチが壊れてる。"
        },
        {
          "en": "outlet",
          "ja": "コンセント",
          "level": 2,
          "emoji": "🔌",
          "example_en": "Where's the nearest outlet?",
          "example_ja": "一番近いコンセントどこ?"
        },
        {
          "en": "vacuum",
          "ja": "掃除機",
          "level": 1,
          "emoji": "🧹",
          "example_en": "I vacuum every Sunday.",
          "example_ja": "毎週日曜日に掃除機をかける。"
        },
        {
          "en": "broom",
          "ja": "ほうき",
          "level": 2,
          "emoji": "🧹",
          "example_en": "Pass me the broom, please.",
          "example_ja": "ほうきを取って。"
        },
        {
          "en": "trash can",
          "ja": "ゴミ箱",
          "level": 1,
          "emoji": "🗑️",
          "example_en": "The trash can is full.",
          "example_ja": "ゴミ箱がいっぱい。"
        },
        {
          "en": "stairs",
          "ja": "階段",
          "level": 1,
          "emoji": "🪜",
          "example_en": "Be careful on the stairs.",
          "example_ja": "階段気をつけて。"
        },
        {
          "en": "doorbell",
          "ja": "ドアベル",
          "level": 2,
          "emoji": "🔔",
          "example_en": "Did you hear the doorbell?",
          "example_ja": "ドアベル聞こえた?"
        },
        {
          "en": "doormat",
          "ja": "玄関マット",
          "level": 2,
          "emoji": "🚪",
          "example_en": "Wipe your shoes on the doormat.",
          "example_ja": "玄関マットで靴拭いて。"
        },
        {
          "en": "ceiling fan",
          "ja": "シーリングファン",
          "level": 2,
          "emoji": "🌀",
          "example_en": "Turn on the ceiling fan, it's hot.",
          "example_ja": "暑いからシーリングファン回して。"
        },
        {
          "en": "air conditioner",
          "ja": "エアコン",
          "level": 1,
          "emoji": "❄️",
          "example_en": "Can we turn on the air conditioner?",
          "example_ja": "エアコンつけていい?"
        },
        {
          "en": "remote control",
          "ja": "リモコン",
          "level": 1,
          "emoji": "📱",
          "example_en": "Have you seen the remote control?",
          "example_ja": "リモコン見なかった?"
        },
        {
          "en": "vase",
          "ja": "花瓶",
          "level": 2,
          "emoji": "🏺",
          "example_en": "Put the flowers in the vase.",
          "example_ja": "花を花瓶に入れて。"
        },
        {
          "en": "frame",
          "ja": "額縁",
          "level": 2,
          "emoji": "🖼️",
          "example_en": "I bought a new frame for the photo.",
          "example_ja": "写真用の新しい額縁を買った。"
        },
        {
          "en": "shelf",
          "ja": "棚",
          "level": 1,
          "emoji": "📚",
          "example_en": "It's on the top shelf.",
          "example_ja": "一番上の棚にあるよ。"
        },
        {
          "en": "balcony",
          "ja": "バルコニー",
          "level": 2,
          "emoji": "🏡",
          "example_en": "We have coffee on the balcony.",
          "example_ja": "バルコニーでコーヒーを飲む。"
        },
        {
          "en": "garage",
          "ja": "ガレージ",
          "level": 1,
          "emoji": "🚗",
          "example_en": "Park the car in the garage.",
          "example_ja": "車をガレージに止めて。"
        },
        {
          "en": "basement",
          "ja": "地下室",
          "level": 2,
          "emoji": "⬇️",
          "example_en": "The boxes are in the basement.",
          "example_ja": "箱は地下室にある。"
        },
        {
          "en": "attic",
          "ja": "屋根裏",
          "level": 2,
          "emoji": "🏠",
          "example_en": "Old toys are in the attic.",
          "example_ja": "古いおもちゃは屋根裏にある。"
        },
        {
          "en": "hallway",
          "ja": "廊下",
          "level": 2,
          "emoji": "🚪",
          "example_en": "Don't run in the hallway.",
          "example_ja": "廊下を走らないで。"
        },
        {
          "en": "fireplace",
          "ja": "暖炉",
          "level": 2,
          "emoji": "🔥",
          "example_en": "Light the fireplace, it's cold.",
          "example_ja": "寒いから暖炉に火を入れて。"
        },
        {
          "en": "chandelier",
          "ja": "シャンデリア",
          "level": 3,
          "emoji": "💡",
          "example_en": "What an elegant chandelier.",
          "example_ja": "なんて優雅なシャンデリア。"
        },
        {
          "en": "wallpaper",
          "ja": "壁紙",
          "level": 2,
          "emoji": "🧱",
          "example_en": "We're changing the wallpaper.",
          "example_ja": "壁紙を張り替える。"
        },
        {
          "en": "ladder",
          "ja": "はしご",
          "level": 1,
          "emoji": "🪜",
          "example_en": "Hold the ladder steady.",
          "example_ja": "はしごをしっかり押さえて。"
        },
        {
          "en": "toolbox",
          "ja": "工具箱",
          "level": 2,
          "emoji": "🧰",
          "example_en": "Where's the toolbox?",
          "example_ja": "工具箱どこ?"
        },
        {
          "en": "appliance",
          "ja": "家電製品",
          "level": 2,
          "emoji": "🔌",
          "example_en": "We need new appliances.",
          "example_ja": "新しい家電が必要。"
        },
        {
          "en": "furniture",
          "ja": "家具",
          "level": 1,
          "emoji": "🛋️",
          "example_en": "We're buying new furniture.",
          "example_ja": "新しい家具を買う。"
        },
        {
          "en": "porch",
          "ja": "ポーチ・玄関",
          "level": 2,
          "emoji": "🏠",
          "example_en": "Sit on the porch and relax.",
          "example_ja": "ポーチに座ってゆっくりして。"
        },
        {
          "en": "yard",
          "ja": "庭",
          "level": 1,
          "emoji": "🌳",
          "example_en": "The kids are in the yard.",
          "example_ja": "子供たちは庭にいる。"
        },
        {
          "en": "fence",
          "ja": "フェンス",
          "level": 1,
          "emoji": "🚧",
          "example_en": "We need to repair the fence.",
          "example_ja": "フェンスを直さないと。"
        },
        {
          "en": "gate",
          "ja": "門",
          "level": 1,
          "emoji": "🚪",
          "example_en": "Close the gate behind you.",
          "example_ja": "門を閉めて。"
        },
        {
          "en": "mailbox",
          "ja": "郵便受け",
          "level": 1,
          "emoji": "📬",
          "example_en": "Check the mailbox, please.",
          "example_ja": "郵便受け見てきて。"
        },
        {
          "en": "windowsill",
          "ja": "窓枠・窓辺",
          "level": 3,
          "emoji": "🪟",
          "example_en": "The cat sleeps on the windowsill.",
          "example_ja": "猫が窓辺で寝てる。"
        },
        {
          "en": "thermostat",
          "ja": "温度調節器",
          "level": 3,
          "emoji": "🌡️",
          "example_en": "Adjust the thermostat.",
          "example_ja": "温度調節して。"
        },
        {
          "en": "smoke detector",
          "ja": "火災報知器",
          "level": 2,
          "emoji": "🔥",
          "example_en": "Replace the smoke detector battery.",
          "example_ja": "火災報知器の電池を替えて。"
        }
      ]
    },
    {
      "id": "kitchen",
      "name": "キッチン",
      "name_en": "Kitchen",
      "icon": "🍳",
      "color": "#C17C3F",
      "words": [
        {
          "en": "sink",
          "ja": "シンク・流し",
          "level": 1,
          "emoji": "🚰",
          "example_en": "Leave the dishes in the sink.",
          "example_ja": "お皿はシンクに置いておいて。"
        },
        {
          "en": "faucet",
          "ja": "蛇口",
          "level": 2,
          "emoji": "🚰",
          "example_en": "The faucet is dripping.",
          "example_ja": "蛇口から水が漏れてる。"
        },
        {
          "en": "stove",
          "ja": "コンロ",
          "level": 1,
          "emoji": "🔥",
          "example_en": "Don't leave the stove on.",
          "example_ja": "コンロをつけっぱなしにしないで。"
        },
        {
          "en": "oven",
          "ja": "オーブン",
          "level": 1,
          "emoji": "🔥",
          "example_en": "Preheat the oven to 180.",
          "example_ja": "オーブンを180度に予熱して。"
        },
        {
          "en": "microwave",
          "ja": "電子レンジ",
          "level": 1,
          "emoji": "📡",
          "example_en": "I'll just microwave it.",
          "example_ja": "レンジで温めるね。"
        },
        {
          "en": "refrigerator",
          "ja": "冷蔵庫",
          "level": 1,
          "emoji": "🧊",
          "example_en": "Put the milk in the refrigerator.",
          "example_ja": "牛乳を冷蔵庫に入れて。"
        },
        {
          "en": "freezer",
          "ja": "冷凍庫",
          "level": 1,
          "emoji": "🧊",
          "example_en": "The ice cream is in the freezer.",
          "example_ja": "アイスは冷凍庫にあるよ。"
        },
        {
          "en": "dishwasher",
          "ja": "食洗機",
          "level": 1,
          "emoji": "🍽️",
          "example_en": "Load the dishwasher, please.",
          "example_ja": "食洗機に皿入れて。"
        },
        {
          "en": "kettle",
          "ja": "やかん",
          "level": 2,
          "emoji": "🫖",
          "example_en": "The kettle is boiling.",
          "example_ja": "やかんが沸いてる。"
        },
        {
          "en": "pot",
          "ja": "鍋",
          "level": 1,
          "emoji": "🍲",
          "example_en": "Use the big pot for the soup.",
          "example_ja": "スープには大きい鍋を使って。"
        },
        {
          "en": "pan",
          "ja": "フライパン",
          "level": 1,
          "emoji": "🍳",
          "example_en": "Heat the pan first.",
          "example_ja": "まずフライパンを熱して。"
        },
        {
          "en": "frying pan",
          "ja": "フライパン",
          "level": 1,
          "emoji": "🍳",
          "example_en": "I bought a new frying pan.",
          "example_ja": "新しいフライパン買った。"
        },
        {
          "en": "lid",
          "ja": "蓋",
          "level": 1,
          "emoji": "⚪",
          "example_en": "Put the lid on the pot.",
          "example_ja": "鍋に蓋をして。"
        },
        {
          "en": "cutting board",
          "ja": "まな板",
          "level": 1,
          "emoji": "🪵",
          "example_en": "Use a different cutting board for meat.",
          "example_ja": "肉用には別のまな板を使って。"
        },
        {
          "en": "knife",
          "ja": "包丁・ナイフ",
          "level": 1,
          "emoji": "🔪",
          "example_en": "This knife isn't sharp enough.",
          "example_ja": "この包丁切れ味悪い。"
        },
        {
          "en": "spatula",
          "ja": "フライ返し",
          "level": 2,
          "emoji": "🥄",
          "example_en": "Pass me the spatula.",
          "example_ja": "フライ返し取って。"
        },
        {
          "en": "ladle",
          "ja": "おたま",
          "level": 2,
          "emoji": "🥄",
          "example_en": "Use the ladle for the soup.",
          "example_ja": "スープにはおたまを使って。"
        },
        {
          "en": "whisk",
          "ja": "泡立て器",
          "level": 2,
          "emoji": "🥚",
          "example_en": "Whisk the eggs well.",
          "example_ja": "卵をよく泡立てて。"
        },
        {
          "en": "tongs",
          "ja": "トング",
          "level": 2,
          "emoji": "🤏",
          "example_en": "Use tongs to flip the meat.",
          "example_ja": "肉をひっくり返すのにトング使って。"
        },
        {
          "en": "grater",
          "ja": "おろし器",
          "level": 2,
          "emoji": "🧀",
          "example_en": "Where's the cheese grater?",
          "example_ja": "チーズおろし器どこ?"
        },
        {
          "en": "peeler",
          "ja": "ピーラー・皮むき器",
          "level": 2,
          "emoji": "🥔",
          "example_en": "Use a peeler for the potatoes.",
          "example_ja": "じゃがいもにはピーラー使って。"
        },
        {
          "en": "strainer",
          "ja": "ざる・こし器",
          "level": 2,
          "emoji": "🥣",
          "example_en": "Drain the pasta in the strainer.",
          "example_ja": "パスタをざるで湯切りして。"
        },
        {
          "en": "colander",
          "ja": "水切りざる",
          "level": 3,
          "emoji": "🥣",
          "example_en": "Rinse the rice in the colander.",
          "example_ja": "ざるで米をすすいで。"
        },
        {
          "en": "mixing bowl",
          "ja": "ボウル",
          "level": 1,
          "emoji": "🥣",
          "example_en": "I need a bigger mixing bowl.",
          "example_ja": "もっと大きいボウルが必要。"
        },
        {
          "en": "measuring cup",
          "ja": "計量カップ",
          "level": 2,
          "emoji": "🥤",
          "example_en": "Use a measuring cup for accuracy.",
          "example_ja": "正確に量るには計量カップを使って。"
        },
        {
          "en": "rolling pin",
          "ja": "麺棒",
          "level": 3,
          "emoji": "🥖",
          "example_en": "Roll out the dough with a rolling pin.",
          "example_ja": "麺棒で生地を伸ばして。"
        },
        {
          "en": "apron",
          "ja": "エプロン",
          "level": 1,
          "emoji": "👩‍🍳",
          "example_en": "Put on an apron before cooking.",
          "example_ja": "料理する前にエプロンつけて。"
        },
        {
          "en": "oven mitt",
          "ja": "オーブンミトン",
          "level": 2,
          "emoji": "🧤",
          "example_en": "Use oven mitts, the tray is hot.",
          "example_ja": "天板熱いから、ミトン使って。"
        },
        {
          "en": "dish towel",
          "ja": "ふきん",
          "level": 2,
          "emoji": "🧻",
          "example_en": "Hand me a dish towel.",
          "example_ja": "ふきん取って。"
        },
        {
          "en": "paper towel",
          "ja": "キッチンペーパー",
          "level": 1,
          "emoji": "🧻",
          "example_en": "We're out of paper towels.",
          "example_ja": "キッチンペーパー切れてる。"
        },
        {
          "en": "sponge",
          "ja": "スポンジ",
          "level": 1,
          "emoji": "🧽",
          "example_en": "The sponge needs to be replaced.",
          "example_ja": "スポンジ替えないと。"
        },
        {
          "en": "dish soap",
          "ja": "食器用洗剤",
          "level": 1,
          "emoji": "🧴",
          "example_en": "Add more dish soap.",
          "example_ja": "食器用洗剤もっと入れて。"
        },
        {
          "en": "blender",
          "ja": "ミキサー",
          "level": 1,
          "emoji": "🥤",
          "example_en": "Use the blender for smoothies.",
          "example_ja": "スムージーにはミキサー使って。"
        },
        {
          "en": "toaster",
          "ja": "トースター",
          "level": 1,
          "emoji": "🍞",
          "example_en": "Pop it in the toaster.",
          "example_ja": "トースターに入れて。"
        },
        {
          "en": "coffee maker",
          "ja": "コーヒーメーカー",
          "level": 1,
          "emoji": "☕",
          "example_en": "The coffee maker is broken.",
          "example_ja": "コーヒーメーカーが壊れてる。"
        },
        {
          "en": "rice cooker",
          "ja": "炊飯器",
          "level": 1,
          "emoji": "🍚",
          "example_en": "The rice cooker just beeped.",
          "example_ja": "炊飯器が鳴った。"
        },
        {
          "en": "pantry",
          "ja": "食料庫",
          "level": 2,
          "emoji": "🥫",
          "example_en": "Check the pantry for snacks.",
          "example_ja": "食料庫におやつあるか見て。"
        },
        {
          "en": "cabinet",
          "ja": "戸棚",
          "level": 1,
          "emoji": "🗄️",
          "example_en": "It's in the top cabinet.",
          "example_ja": "上の戸棚にある。"
        },
        {
          "en": "countertop",
          "ja": "調理台",
          "level": 2,
          "emoji": "🏞️",
          "example_en": "Wipe the countertop.",
          "example_ja": "調理台拭いて。"
        },
        {
          "en": "tray",
          "ja": "トレー",
          "level": 1,
          "emoji": "🍽️",
          "example_en": "Carry it on a tray.",
          "example_ja": "トレーに乗せて運んで。"
        },
        {
          "en": "bowl",
          "ja": "ボウル・お椀",
          "level": 1,
          "emoji": "🥣",
          "example_en": "Pass me a bowl.",
          "example_ja": "ボウルとって。"
        },
        {
          "en": "plate",
          "ja": "皿",
          "level": 1,
          "emoji": "🍽️",
          "example_en": "Set the plates on the table.",
          "example_ja": "テーブルに皿を並べて。"
        },
        {
          "en": "saucer",
          "ja": "受け皿",
          "level": 3,
          "emoji": "🍵",
          "example_en": "Place the cup on the saucer.",
          "example_ja": "カップを受け皿に。"
        },
        {
          "en": "mug",
          "ja": "マグカップ",
          "level": 1,
          "emoji": "☕",
          "example_en": "I want a mug of tea.",
          "example_ja": "マグでお茶飲みたい。"
        },
        {
          "en": "fork",
          "ja": "フォーク",
          "level": 1,
          "emoji": "🍴",
          "example_en": "Use a fork, not your hands.",
          "example_ja": "手じゃなくてフォーク使って。"
        },
        {
          "en": "spoon",
          "ja": "スプーン",
          "level": 1,
          "emoji": "🥄",
          "example_en": "Stir with a spoon.",
          "example_ja": "スプーンで混ぜて。"
        },
        {
          "en": "chopsticks",
          "ja": "箸",
          "level": 1,
          "emoji": "🥢",
          "example_en": "Can you use chopsticks?",
          "example_ja": "箸使える?"
        },
        {
          "en": "napkin",
          "ja": "ナプキン",
          "level": 1,
          "emoji": "🍽️",
          "example_en": "Pass me a napkin.",
          "example_ja": "ナプキン取って。"
        },
        {
          "en": "tablecloth",
          "ja": "テーブルクロス",
          "level": 2,
          "emoji": "🍽️",
          "example_en": "Use the white tablecloth.",
          "example_ja": "白のテーブルクロス使って。"
        },
        {
          "en": "leftovers",
          "ja": "残り物",
          "level": 2,
          "emoji": "🥡",
          "example_en": "I'll eat the leftovers tomorrow.",
          "example_ja": "残り物は明日食べる。"
        },
        {
          "en": "ingredient",
          "ja": "材料",
          "level": 1,
          "emoji": "🧂",
          "example_en": "I need a few more ingredients.",
          "example_ja": "材料もう少し必要。"
        },
        {
          "en": "recipe",
          "ja": "レシピ",
          "level": 1,
          "emoji": "📖",
          "example_en": "Follow the recipe carefully.",
          "example_ja": "レシピをしっかり見て。"
        }
      ]
    },
    {
      "id": "food",
      "name": "食べ物",
      "name_en": "Food & Ingredients",
      "icon": "🥗",
      "color": "#7B9E54",
      "words": [
        {
          "en": "cabbage",
          "ja": "キャベツ",
          "level": 1,
          "emoji": "🥬",
          "example_en": "I need half a cabbage.",
          "example_ja": "キャベツ半分必要。"
        },
        {
          "en": "lettuce",
          "ja": "レタス",
          "level": 1,
          "emoji": "🥬",
          "example_en": "Wash the lettuce thoroughly.",
          "example_ja": "レタスをよく洗って。"
        },
        {
          "en": "spinach",
          "ja": "ほうれん草",
          "level": 1,
          "emoji": "🥬",
          "example_en": "Spinach is rich in iron.",
          "example_ja": "ほうれん草は鉄分豊富。"
        },
        {
          "en": "broccoli",
          "ja": "ブロッコリー",
          "level": 1,
          "emoji": "🥦",
          "example_en": "Steam the broccoli for 3 minutes.",
          "example_ja": "ブロッコリーを3分蒸して。"
        },
        {
          "en": "cauliflower",
          "ja": "カリフラワー",
          "level": 2,
          "emoji": "🥦",
          "example_en": "Cauliflower rice is healthy.",
          "example_ja": "カリフラワーライスは健康的。"
        },
        {
          "en": "carrot",
          "ja": "にんじん",
          "level": 1,
          "emoji": "🥕",
          "example_en": "Grate the carrot finely.",
          "example_ja": "にんじんを細かくおろして。"
        },
        {
          "en": "onion",
          "ja": "玉ねぎ",
          "level": 1,
          "emoji": "🧅",
          "example_en": "Onions make me cry.",
          "example_ja": "玉ねぎ切ると涙が出る。"
        },
        {
          "en": "garlic",
          "ja": "にんにく",
          "level": 1,
          "emoji": "🧄",
          "example_en": "Add two cloves of garlic.",
          "example_ja": "にんにく2片を加えて。"
        },
        {
          "en": "ginger",
          "ja": "しょうが",
          "level": 1,
          "emoji": "🫚",
          "example_en": "Grate some fresh ginger.",
          "example_ja": "生姜を少しすりおろして。"
        },
        {
          "en": "potato",
          "ja": "じゃがいも",
          "level": 1,
          "emoji": "🥔",
          "example_en": "Peel the potatoes first.",
          "example_ja": "まずじゃがいもの皮をむいて。"
        },
        {
          "en": "sweet potato",
          "ja": "さつまいも",
          "level": 1,
          "emoji": "🍠",
          "example_en": "Roasted sweet potatoes are delicious.",
          "example_ja": "焼き芋は美味しい。"
        },
        {
          "en": "eggplant",
          "ja": "なす",
          "level": 1,
          "emoji": "🍆",
          "example_en": "Grilled eggplant is my favorite.",
          "example_ja": "焼きなすが大好物。"
        },
        {
          "en": "cucumber",
          "ja": "きゅうり",
          "level": 1,
          "emoji": "🥒",
          "example_en": "Slice the cucumber thinly.",
          "example_ja": "きゅうりを薄切りに。"
        },
        {
          "en": "tomato",
          "ja": "トマト",
          "level": 1,
          "emoji": "🍅",
          "example_en": "These tomatoes are very ripe.",
          "example_ja": "このトマトすごく熟してる。"
        },
        {
          "en": "bell pepper",
          "ja": "パプリカ",
          "level": 2,
          "emoji": "🫑",
          "example_en": "Add some red bell pepper.",
          "example_ja": "赤パプリカを加えて。"
        },
        {
          "en": "mushroom",
          "ja": "きのこ",
          "level": 1,
          "emoji": "🍄",
          "example_en": "What kind of mushrooms are these?",
          "example_ja": "これ何のきのこ?"
        },
        {
          "en": "corn",
          "ja": "とうもろこし",
          "level": 1,
          "emoji": "🌽",
          "example_en": "Fresh corn is so sweet.",
          "example_ja": "とれたてのとうもろこしは甘い。"
        },
        {
          "en": "apple",
          "ja": "りんご",
          "level": 1,
          "emoji": "🍎",
          "example_en": "An apple a day keeps the doctor away.",
          "example_ja": "1日1個のりんごで医者いらず。"
        },
        {
          "en": "strawberry",
          "ja": "いちご",
          "level": 1,
          "emoji": "🍓",
          "example_en": "Strawberries are in season.",
          "example_ja": "いちごが旬だね。"
        },
        {
          "en": "grape",
          "ja": "ぶどう",
          "level": 1,
          "emoji": "🍇",
          "example_en": "These grapes are seedless.",
          "example_ja": "このぶどう種なし。"
        },
        {
          "en": "peach",
          "ja": "桃",
          "level": 1,
          "emoji": "🍑",
          "example_en": "The peach is perfectly ripe.",
          "example_ja": "桃がちょうど食べ頃。"
        },
        {
          "en": "watermelon",
          "ja": "スイカ",
          "level": 1,
          "emoji": "🍉",
          "example_en": "Watermelon is perfect for summer.",
          "example_ja": "スイカは夏にぴったり。"
        },
        {
          "en": "beef",
          "ja": "牛肉",
          "level": 1,
          "emoji": "🥩",
          "example_en": "I prefer beef over pork.",
          "example_ja": "豚肉より牛肉派。"
        },
        {
          "en": "pork",
          "ja": "豚肉",
          "level": 1,
          "emoji": "🥩",
          "example_en": "Cook the pork thoroughly.",
          "example_ja": "豚肉はしっかり火を通して。"
        },
        {
          "en": "chicken",
          "ja": "鶏肉",
          "level": 1,
          "emoji": "🍗",
          "example_en": "Marinate the chicken overnight.",
          "example_ja": "鶏肉を一晩漬け込んで。"
        },
        {
          "en": "salmon",
          "ja": "鮭・サーモン",
          "level": 1,
          "emoji": "🐟",
          "example_en": "Grilled salmon for dinner.",
          "example_ja": "夕飯は焼き鮭。"
        },
        {
          "en": "tuna",
          "ja": "マグロ",
          "level": 1,
          "emoji": "🐟",
          "example_en": "Fresh tuna sashimi is amazing.",
          "example_ja": "新鮮なマグロの刺身は最高。"
        },
        {
          "en": "shrimp",
          "ja": "えび",
          "level": 1,
          "emoji": "🦐",
          "example_en": "Peel the shrimp before cooking.",
          "example_ja": "調理前にえびの殻をむいて。"
        },
        {
          "en": "egg",
          "ja": "卵",
          "level": 1,
          "emoji": "🥚",
          "example_en": "How do you like your eggs?",
          "example_ja": "卵どう焼く?"
        },
        {
          "en": "tofu",
          "ja": "豆腐",
          "level": 1,
          "emoji": "⬜",
          "example_en": "Drain the tofu first.",
          "example_ja": "まず豆腐の水切りをして。"
        },
        {
          "en": "rice",
          "ja": "米・ご飯",
          "level": 1,
          "emoji": "🍚",
          "example_en": "Rinse the rice three times.",
          "example_ja": "米を3回といで。"
        },
        {
          "en": "noodles",
          "ja": "麺",
          "level": 1,
          "emoji": "🍜",
          "example_en": "The noodles are overcooked.",
          "example_ja": "麺が茹ですぎ。"
        },
        {
          "en": "bread",
          "ja": "パン",
          "level": 1,
          "emoji": "🍞",
          "example_en": "I bake bread on weekends.",
          "example_ja": "週末はパンを焼く。"
        },
        {
          "en": "cheese",
          "ja": "チーズ",
          "level": 1,
          "emoji": "🧀",
          "example_en": "What kind of cheese do you like?",
          "example_ja": "どんなチーズが好き?"
        },
        {
          "en": "butter",
          "ja": "バター",
          "level": 1,
          "emoji": "🧈",
          "example_en": "Spread butter on the toast.",
          "example_ja": "トーストにバターを塗って。"
        },
        {
          "en": "yogurt",
          "ja": "ヨーグルト",
          "level": 1,
          "emoji": "🥣",
          "example_en": "I have yogurt every morning.",
          "example_ja": "毎朝ヨーグルトを食べる。"
        },
        {
          "en": "salt",
          "ja": "塩",
          "level": 1,
          "emoji": "🧂",
          "example_en": "Add a pinch of salt.",
          "example_ja": "塩を一つまみ加えて。"
        },
        {
          "en": "pepper",
          "ja": "こしょう",
          "level": 1,
          "emoji": "🧂",
          "example_en": "Season with salt and pepper.",
          "example_ja": "塩こしょうで味付けして。"
        },
        {
          "en": "sugar",
          "ja": "砂糖",
          "level": 1,
          "emoji": "🍬",
          "example_en": "Two spoons of sugar, please.",
          "example_ja": "砂糖2杯お願い。"
        },
        {
          "en": "vinegar",
          "ja": "酢",
          "level": 2,
          "emoji": "🍶",
          "example_en": "Add a splash of vinegar.",
          "example_ja": "酢を少々加えて。"
        },
        {
          "en": "soy sauce",
          "ja": "醤油",
          "level": 1,
          "emoji": "🥢",
          "example_en": "Pass the soy sauce, please.",
          "example_ja": "醤油取って。"
        },
        {
          "en": "olive oil",
          "ja": "オリーブオイル",
          "level": 1,
          "emoji": "🫒",
          "example_en": "Drizzle some olive oil on top.",
          "example_ja": "上からオリーブオイルをかけて。"
        },
        {
          "en": "honey",
          "ja": "蜂蜜",
          "level": 1,
          "emoji": "🍯",
          "example_en": "Add honey instead of sugar.",
          "example_ja": "砂糖の代わりに蜂蜜を入れて。"
        },
        {
          "en": "flour",
          "ja": "小麦粉",
          "level": 1,
          "emoji": "🌾",
          "example_en": "Sift the flour first.",
          "example_ja": "まず小麦粉をふるって。"
        },
        {
          "en": "lemon",
          "ja": "レモン",
          "level": 1,
          "emoji": "🍋",
          "example_en": "Add a squeeze of lemon.",
          "example_ja": "レモンを少し絞って。"
        },
        {
          "en": "lime",
          "ja": "ライム",
          "level": 1,
          "emoji": "🍋",
          "example_en": "Garnish with a lime wedge.",
          "example_ja": "ライムを添えて。"
        },
        {
          "en": "orange",
          "ja": "オレンジ",
          "level": 1,
          "emoji": "🍊",
          "example_en": "Have a fresh orange.",
          "example_ja": "新鮮なオレンジをどうぞ。"
        },
        {
          "en": "banana",
          "ja": "バナナ",
          "level": 1,
          "emoji": "🍌",
          "example_en": "Bananas are high in potassium.",
          "example_ja": "バナナはカリウムが豊富。"
        },
        {
          "en": "pear",
          "ja": "梨",
          "level": 1,
          "emoji": "🍐",
          "example_en": "These pears are juicy.",
          "example_ja": "この梨ジューシー。"
        },
        {
          "en": "pineapple",
          "ja": "パイナップル",
          "level": 1,
          "emoji": "🍍",
          "example_en": "Slice the pineapple thinly.",
          "example_ja": "パイナップル薄切りに。"
        },
        {
          "en": "avocado",
          "ja": "アボカド",
          "level": 1,
          "emoji": "🥑",
          "example_en": "The avocado isn't ripe yet.",
          "example_ja": "アボカドまだ熟してない。"
        },
        {
          "en": "blueberry",
          "ja": "ブルーベリー",
          "level": 2,
          "emoji": "🫐",
          "example_en": "Add blueberries to the yogurt.",
          "example_ja": "ヨーグルトにブルーベリー入れて。"
        },
        {
          "en": "raspberry",
          "ja": "ラズベリー",
          "level": 2,
          "emoji": "🍓",
          "example_en": "Raspberries are tart.",
          "example_ja": "ラズベリーは酸っぱい。"
        },
        {
          "en": "asparagus",
          "ja": "アスパラガス",
          "level": 2,
          "emoji": "🥬",
          "example_en": "Grilled asparagus is delicious.",
          "example_ja": "焼きアスパラ美味しい。"
        },
        {
          "en": "celery",
          "ja": "セロリ",
          "level": 2,
          "emoji": "🥬",
          "example_en": "Add some chopped celery.",
          "example_ja": "刻んだセロリを加えて。"
        },
        {
          "en": "zucchini",
          "ja": "ズッキーニ",
          "level": 2,
          "emoji": "🥒",
          "example_en": "Roast the zucchini.",
          "example_ja": "ズッキーニを焼いて。"
        },
        {
          "en": "pumpkin",
          "ja": "かぼちゃ",
          "level": 1,
          "emoji": "🎃",
          "example_en": "Pumpkin soup is comforting.",
          "example_ja": "かぼちゃスープはほっとする。"
        },
        {
          "en": "radish",
          "ja": "大根",
          "level": 2,
          "emoji": "🌶️",
          "example_en": "Slice the radishes.",
          "example_ja": "大根を薄切りに。"
        },
        {
          "en": "lamb",
          "ja": "羊肉",
          "level": 2,
          "emoji": "🍖",
          "example_en": "Lamb chops for dinner.",
          "example_ja": "夕飯はラムチョップ。"
        },
        {
          "en": "turkey",
          "ja": "七面鳥",
          "level": 1,
          "emoji": "🦃",
          "example_en": "Turkey is traditional for Thanksgiving.",
          "example_ja": "感謝祭は七面鳥が伝統。"
        },
        {
          "en": "duck",
          "ja": "鴨",
          "level": 2,
          "emoji": "🦆",
          "example_en": "I love roast duck.",
          "example_ja": "ローストダック大好き。"
        },
        {
          "en": "bacon",
          "ja": "ベーコン",
          "level": 1,
          "emoji": "🥓",
          "example_en": "Crispy bacon, please.",
          "example_ja": "カリカリベーコンで。"
        },
        {
          "en": "ham",
          "ja": "ハム",
          "level": 1,
          "emoji": "🥓",
          "example_en": "Ham sandwich for lunch.",
          "example_ja": "昼食はハムサンド。"
        },
        {
          "en": "sausage",
          "ja": "ソーセージ",
          "level": 1,
          "emoji": "🌭",
          "example_en": "Grill the sausages.",
          "example_ja": "ソーセージを焼いて。"
        },
        {
          "en": "crab",
          "ja": "カニ",
          "level": 1,
          "emoji": "🦀",
          "example_en": "Fresh crab is expensive.",
          "example_ja": "新鮮なカニは高い。"
        },
        {
          "en": "lobster",
          "ja": "ロブスター",
          "level": 2,
          "emoji": "🦞",
          "example_en": "Lobster is a luxury.",
          "example_ja": "ロブスターは贅沢。"
        },
        {
          "en": "octopus",
          "ja": "タコ",
          "level": 2,
          "emoji": "🐙",
          "example_en": "Grilled octopus is popular here.",
          "example_ja": "焼きタコがこの辺で人気。"
        },
        {
          "en": "oats",
          "ja": "オート麦",
          "level": 2,
          "emoji": "🌾",
          "example_en": "Oats are good for breakfast.",
          "example_ja": "オーツは朝食にいい。"
        },
        {
          "en": "cereal",
          "ja": "シリアル",
          "level": 1,
          "emoji": "🥣",
          "example_en": "Have cereal for breakfast.",
          "example_ja": "朝食はシリアル。"
        },
        {
          "en": "pasta",
          "ja": "パスタ",
          "level": 1,
          "emoji": "🍝",
          "example_en": "Boil the pasta al dente.",
          "example_ja": "パスタはアルデンテに。"
        },
        {
          "en": "soup",
          "ja": "スープ",
          "level": 1,
          "emoji": "🍲",
          "example_en": "The soup is too salty.",
          "example_ja": "スープしょっぱすぎ。"
        },
        {
          "en": "salad",
          "ja": "サラダ",
          "level": 1,
          "emoji": "🥗",
          "example_en": "I'll have a salad.",
          "example_ja": "サラダにする。"
        },
        {
          "en": "sandwich",
          "ja": "サンドイッチ",
          "level": 1,
          "emoji": "🥪",
          "example_en": "Make me a sandwich.",
          "example_ja": "サンドイッチ作って。"
        },
        {
          "en": "dessert",
          "ja": "デザート",
          "level": 1,
          "emoji": "🍰",
          "example_en": "What's for dessert?",
          "example_ja": "デザートは何?"
        },
        {
          "en": "snack",
          "ja": "おやつ",
          "level": 1,
          "emoji": "🍪",
          "example_en": "I need a snack.",
          "example_ja": "おやつ食べたい。"
        },
        {
          "en": "spice",
          "ja": "香辛料",
          "level": 1,
          "emoji": "🌶️",
          "example_en": "Add more spices.",
          "example_ja": "もっと香辛料を加えて。"
        },
        {
          "en": "herb",
          "ja": "ハーブ",
          "level": 1,
          "emoji": "🌿",
          "example_en": "Use fresh herbs.",
          "example_ja": "新鮮なハーブを使って。"
        },
        {
          "en": "sauce",
          "ja": "ソース",
          "level": 1,
          "emoji": "🥫",
          "example_en": "Pour the sauce on top.",
          "example_ja": "上からソースをかけて。"
        }
      ]
    },
    {
      "id": "stationery",
      "name": "文房具",
      "name_en": "Stationery",
      "icon": "✏️",
      "color": "#5B7B9E",
      "words": [
        {
          "en": "pen",
          "ja": "ペン",
          "level": 1,
          "emoji": "🖊️",
          "example_en": "Can I borrow a pen?",
          "example_ja": "ペン借りていい?"
        },
        {
          "en": "pencil",
          "ja": "鉛筆",
          "level": 1,
          "emoji": "✏️",
          "example_en": "I prefer writing with a pencil.",
          "example_ja": "鉛筆で書く方が好き。"
        },
        {
          "en": "mechanical pencil",
          "ja": "シャープペン",
          "level": 2,
          "emoji": "✏️",
          "example_en": "My mechanical pencil broke.",
          "example_ja": "シャープペンが壊れた。"
        },
        {
          "en": "ballpoint pen",
          "ja": "ボールペン",
          "level": 2,
          "emoji": "🖊️",
          "example_en": "Use a ballpoint pen for the form.",
          "example_ja": "書類にはボールペンを使って。"
        },
        {
          "en": "marker",
          "ja": "マーカー",
          "level": 1,
          "emoji": "🖍️",
          "example_en": "Where's the black marker?",
          "example_ja": "黒のマーカーどこ?"
        },
        {
          "en": "highlighter",
          "ja": "蛍光ペン",
          "level": 2,
          "emoji": "🖍️",
          "example_en": "Highlight the important parts.",
          "example_ja": "大事なところは蛍光ペンで。"
        },
        {
          "en": "eraser",
          "ja": "消しゴム",
          "level": 1,
          "emoji": "🧽",
          "example_en": "Can I borrow your eraser?",
          "example_ja": "消しゴム貸して。"
        },
        {
          "en": "ruler",
          "ja": "定規",
          "level": 1,
          "emoji": "📏",
          "example_en": "Use a ruler to draw a straight line.",
          "example_ja": "まっすぐ線引くなら定規使って。"
        },
        {
          "en": "scissors",
          "ja": "はさみ",
          "level": 1,
          "emoji": "✂️",
          "example_en": "Be careful with the scissors.",
          "example_ja": "はさみ気をつけて。"
        },
        {
          "en": "tape",
          "ja": "テープ",
          "level": 1,
          "emoji": "🩹",
          "example_en": "I need some tape.",
          "example_ja": "テープちょうだい。"
        },
        {
          "en": "glue",
          "ja": "のり",
          "level": 1,
          "emoji": "🧴",
          "example_en": "The glue is dried up.",
          "example_ja": "のりが乾いてる。"
        },
        {
          "en": "stapler",
          "ja": "ホッチキス",
          "level": 2,
          "emoji": "📎",
          "example_en": "Where did I put the stapler?",
          "example_ja": "ホッチキスどこ置いたっけ?"
        },
        {
          "en": "paper clip",
          "ja": "クリップ",
          "level": 1,
          "emoji": "📎",
          "example_en": "Use a paper clip to hold them together.",
          "example_ja": "クリップで留めて。"
        },
        {
          "en": "binder clip",
          "ja": "ダブルクリップ",
          "level": 3,
          "emoji": "📎",
          "example_en": "I prefer binder clips for thick documents.",
          "example_ja": "厚い書類にはダブルクリップ派。"
        },
        {
          "en": "rubber band",
          "ja": "輪ゴム",
          "level": 2,
          "emoji": "⭕",
          "example_en": "Tie it with a rubber band.",
          "example_ja": "輪ゴムで縛って。"
        },
        {
          "en": "notebook",
          "ja": "ノート",
          "level": 1,
          "emoji": "📓",
          "example_en": "I need a new notebook.",
          "example_ja": "新しいノートが必要。"
        },
        {
          "en": "binder",
          "ja": "バインダー",
          "level": 2,
          "emoji": "📁",
          "example_en": "Put it in the red binder.",
          "example_ja": "赤いバインダーに入れて。"
        },
        {
          "en": "folder",
          "ja": "フォルダー",
          "level": 1,
          "emoji": "📁",
          "example_en": "File it in the green folder.",
          "example_ja": "緑のフォルダーに綴じて。"
        },
        {
          "en": "envelope",
          "ja": "封筒",
          "level": 1,
          "emoji": "✉️",
          "example_en": "Seal the envelope, please.",
          "example_ja": "封筒を封して。"
        },
        {
          "en": "stamp",
          "ja": "切手・スタンプ",
          "level": 1,
          "emoji": "📮",
          "example_en": "I need to buy stamps.",
          "example_ja": "切手を買わないと。"
        },
        {
          "en": "sticky note",
          "ja": "付箋",
          "level": 1,
          "emoji": "📝",
          "example_en": "Leave a sticky note on the door.",
          "example_ja": "ドアに付箋貼っといて。"
        },
        {
          "en": "calculator",
          "ja": "電卓",
          "level": 1,
          "emoji": "🧮",
          "example_en": "Where's my calculator?",
          "example_ja": "電卓どこ?"
        },
        {
          "en": "pencil case",
          "ja": "筆箱",
          "level": 1,
          "emoji": "🎒",
          "example_en": "She has a cute pencil case.",
          "example_ja": "彼女、可愛い筆箱持ってる。"
        },
        {
          "en": "correction tape",
          "ja": "修正テープ",
          "level": 3,
          "emoji": "🩹",
          "example_en": "Pass me the correction tape.",
          "example_ja": "修正テープ取って。"
        },
        {
          "en": "pencil sharpener",
          "ja": "鉛筆削り",
          "level": 2,
          "emoji": "✏️",
          "example_en": "The pencil sharpener is broken.",
          "example_ja": "鉛筆削りが壊れてる。"
        },
        {
          "en": "notepad",
          "ja": "メモ帳",
          "level": 1,
          "emoji": "📝",
          "example_en": "Keep a notepad handy.",
          "example_ja": "メモ帳を手元に置いて。"
        },
        {
          "en": "diary",
          "ja": "日記",
          "level": 1,
          "emoji": "📔",
          "example_en": "I keep a diary.",
          "example_ja": "日記をつけてる。"
        },
        {
          "en": "planner",
          "ja": "手帳",
          "level": 2,
          "emoji": "📅",
          "example_en": "I use a paper planner.",
          "example_ja": "紙の手帳を使ってる。"
        },
        {
          "en": "clipboard",
          "ja": "クリップボード",
          "level": 2,
          "emoji": "📋",
          "example_en": "Hand me the clipboard.",
          "example_ja": "クリップボード取って。"
        },
        {
          "en": "label",
          "ja": "ラベル",
          "level": 1,
          "emoji": "🏷️",
          "example_en": "Stick a label on it.",
          "example_ja": "ラベルを貼って。"
        },
        {
          "en": "card",
          "ja": "カード",
          "level": 1,
          "emoji": "💳",
          "example_en": "Send him a thank you card.",
          "example_ja": "彼にお礼のカードを送って。"
        },
        {
          "en": "ink",
          "ja": "インク",
          "level": 1,
          "emoji": "🖋️",
          "example_en": "The ink is running low.",
          "example_ja": "インクが少ない。"
        },
        {
          "en": "fountain pen",
          "ja": "万年筆",
          "level": 2,
          "emoji": "🖋️",
          "example_en": "I prefer a fountain pen.",
          "example_ja": "万年筆派。"
        },
        {
          "en": "tape dispenser",
          "ja": "テープカッター",
          "level": 3,
          "emoji": "📏",
          "example_en": "Use the tape dispenser.",
          "example_ja": "テープカッター使って。"
        },
        {
          "en": "thumbtack",
          "ja": "画びょう",
          "level": 2,
          "emoji": "📌",
          "example_en": "Pin it with a thumbtack.",
          "example_ja": "画びょうで留めて。"
        },
        {
          "en": "memo",
          "ja": "メモ",
          "level": 1,
          "emoji": "📝",
          "example_en": "Send me a memo.",
          "example_ja": "メモを送って。"
        },
        {
          "en": "form",
          "ja": "用紙・書式",
          "level": 1,
          "emoji": "📄",
          "example_en": "Fill out the form.",
          "example_ja": "用紙に記入して。"
        },
        {
          "en": "document",
          "ja": "書類",
          "level": 1,
          "emoji": "📄",
          "example_en": "Sign this document.",
          "example_ja": "この書類にサインして。"
        },
        {
          "en": "file",
          "ja": "ファイル",
          "level": 1,
          "emoji": "📁",
          "example_en": "Save it in this file.",
          "example_ja": "このファイルに保存して。"
        }
      ]
    },
    {
      "id": "clothing",
      "name": "衣類",
      "name_en": "Clothing",
      "icon": "👕",
      "color": "#9E5B7B",
      "words": [
        {
          "en": "shirt",
          "ja": "シャツ",
          "level": 1,
          "emoji": "👔",
          "example_en": "I need to iron my shirt.",
          "example_ja": "シャツにアイロンかけないと。"
        },
        {
          "en": "T-shirt",
          "ja": "Tシャツ",
          "level": 1,
          "emoji": "👕",
          "example_en": "I'll just wear a T-shirt.",
          "example_ja": "Tシャツでいいや。"
        },
        {
          "en": "blouse",
          "ja": "ブラウス",
          "level": 2,
          "emoji": "👚",
          "example_en": "That blouse looks great on you.",
          "example_ja": "そのブラウス似合うね。"
        },
        {
          "en": "sweater",
          "ja": "セーター",
          "level": 1,
          "emoji": "🧶",
          "example_en": "It's cold, wear a sweater.",
          "example_ja": "寒いからセーター着て。"
        },
        {
          "en": "cardigan",
          "ja": "カーディガン",
          "level": 2,
          "emoji": "🧥",
          "example_en": "I'll bring a cardigan just in case.",
          "example_ja": "念のためカーディガン持って行く。"
        },
        {
          "en": "hoodie",
          "ja": "パーカー",
          "level": 1,
          "emoji": "👕",
          "example_en": "Where's my favorite hoodie?",
          "example_ja": "お気に入りのパーカーどこ?"
        },
        {
          "en": "jacket",
          "ja": "ジャケット",
          "level": 1,
          "emoji": "🧥",
          "example_en": "Put on a jacket, it's chilly.",
          "example_ja": "肌寒いからジャケット着て。"
        },
        {
          "en": "coat",
          "ja": "コート",
          "level": 1,
          "emoji": "🧥",
          "example_en": "I bought a new winter coat.",
          "example_ja": "冬コート新調した。"
        },
        {
          "en": "pants",
          "ja": "ズボン",
          "level": 1,
          "emoji": "👖",
          "example_en": "These pants are too tight.",
          "example_ja": "このズボンきつい。"
        },
        {
          "en": "jeans",
          "ja": "ジーンズ",
          "level": 1,
          "emoji": "👖",
          "example_en": "I live in jeans.",
          "example_ja": "ほぼジーンズで過ごしてる。"
        },
        {
          "en": "shorts",
          "ja": "短パン",
          "level": 1,
          "emoji": "🩳",
          "example_en": "Wear shorts, it'll be hot.",
          "example_ja": "暑くなるから短パンで。"
        },
        {
          "en": "skirt",
          "ja": "スカート",
          "level": 1,
          "emoji": "👗",
          "example_en": "I rarely wear skirts.",
          "example_ja": "あまりスカート履かない。"
        },
        {
          "en": "dress",
          "ja": "ワンピース・ドレス",
          "level": 1,
          "emoji": "👗",
          "example_en": "What a beautiful dress!",
          "example_ja": "なんて素敵なワンピース!"
        },
        {
          "en": "socks",
          "ja": "靴下",
          "level": 1,
          "emoji": "🧦",
          "example_en": "I can't find matching socks.",
          "example_ja": "ペアの靴下が見つからない。"
        },
        {
          "en": "stockings",
          "ja": "ストッキング",
          "level": 2,
          "emoji": "🧦",
          "example_en": "My stockings have a run.",
          "example_ja": "ストッキングが伝線した。"
        },
        {
          "en": "underwear",
          "ja": "下着",
          "level": 1,
          "emoji": "🩲",
          "example_en": "Pack extra underwear.",
          "example_ja": "下着の予備持って行って。"
        },
        {
          "en": "pajamas",
          "ja": "パジャマ",
          "level": 1,
          "emoji": "🛌",
          "example_en": "Change into your pajamas.",
          "example_ja": "パジャマに着替えて。"
        },
        {
          "en": "shoes",
          "ja": "靴",
          "level": 1,
          "emoji": "👟",
          "example_en": "Take off your shoes at the door.",
          "example_ja": "玄関で靴を脱いで。"
        },
        {
          "en": "sneakers",
          "ja": "スニーカー",
          "level": 1,
          "emoji": "👟",
          "example_en": "I need new sneakers.",
          "example_ja": "新しいスニーカー要る。"
        },
        {
          "en": "boots",
          "ja": "ブーツ",
          "level": 1,
          "emoji": "🥾",
          "example_en": "These boots are waterproof.",
          "example_ja": "このブーツ防水だよ。"
        },
        {
          "en": "sandals",
          "ja": "サンダル",
          "level": 1,
          "emoji": "🩴",
          "example_en": "Sandals are perfect for the beach.",
          "example_ja": "ビーチにはサンダルが最適。"
        },
        {
          "en": "scarf",
          "ja": "マフラー・スカーフ",
          "level": 1,
          "emoji": "🧣",
          "example_en": "Don't forget your scarf.",
          "example_ja": "マフラー忘れないで。"
        },
        {
          "en": "hat",
          "ja": "帽子",
          "level": 1,
          "emoji": "🎩",
          "example_en": "I love your new hat.",
          "example_ja": "その新しい帽子いいね。"
        },
        {
          "en": "cap",
          "ja": "キャップ",
          "level": 1,
          "emoji": "🧢",
          "example_en": "He's wearing a baseball cap.",
          "example_ja": "彼、野球帽かぶってる。"
        },
        {
          "en": "gloves",
          "ja": "手袋",
          "level": 1,
          "emoji": "🧤",
          "example_en": "Wear gloves, it's freezing.",
          "example_ja": "凍えるから手袋して。"
        },
        {
          "en": "belt",
          "ja": "ベルト",
          "level": 1,
          "emoji": "👔",
          "example_en": "I need a new belt.",
          "example_ja": "新しいベルトが必要。"
        },
        {
          "en": "tie",
          "ja": "ネクタイ",
          "level": 1,
          "emoji": "👔",
          "example_en": "Help me with my tie.",
          "example_ja": "ネクタイ結ぶの手伝って。"
        },
        {
          "en": "necklace",
          "ja": "ネックレス",
          "level": 1,
          "emoji": "📿",
          "example_en": "What a lovely necklace.",
          "example_ja": "素敵なネックレスね。"
        },
        {
          "en": "earrings",
          "ja": "イヤリング・ピアス",
          "level": 1,
          "emoji": "💎",
          "example_en": "I lost one of my earrings.",
          "example_ja": "イヤリング片方なくした。"
        },
        {
          "en": "ring",
          "ja": "指輪",
          "level": 1,
          "emoji": "💍",
          "example_en": "She has many rings.",
          "example_ja": "彼女、指輪たくさん持ってる。"
        },
        {
          "en": "watch",
          "ja": "腕時計",
          "level": 1,
          "emoji": "⌚",
          "example_en": "My watch needs a new battery.",
          "example_ja": "腕時計の電池替えないと。"
        },
        {
          "en": "bag",
          "ja": "バッグ",
          "level": 1,
          "emoji": "👜",
          "example_en": "I love your bag!",
          "example_ja": "そのバッグ素敵!"
        },
        {
          "en": "wallet",
          "ja": "財布",
          "level": 1,
          "emoji": "👛",
          "example_en": "I left my wallet at home.",
          "example_ja": "財布家に忘れた。"
        },
        {
          "en": "umbrella",
          "ja": "傘",
          "level": 1,
          "emoji": "☂️",
          "example_en": "Bring an umbrella, it might rain.",
          "example_ja": "雨降りそうだから傘持って。"
        },
        {
          "en": "vest",
          "ja": "ベスト",
          "level": 2,
          "emoji": "🦺",
          "example_en": "He's wearing a vest.",
          "example_ja": "彼ベストを着てる。"
        },
        {
          "en": "blazer",
          "ja": "ブレザー",
          "level": 2,
          "emoji": "🧥",
          "example_en": "I need a navy blazer.",
          "example_ja": "紺ブレザーが必要。"
        },
        {
          "en": "raincoat",
          "ja": "レインコート",
          "level": 1,
          "emoji": "🧥",
          "example_en": "Bring a raincoat.",
          "example_ja": "レインコート持って。"
        },
        {
          "en": "swimsuit",
          "ja": "水着",
          "level": 1,
          "emoji": "👙",
          "example_en": "Pack your swimsuit.",
          "example_ja": "水着持って行って。"
        },
        {
          "en": "uniform",
          "ja": "制服",
          "level": 1,
          "emoji": "👔",
          "example_en": "Wear your uniform.",
          "example_ja": "制服を着て。"
        },
        {
          "en": "sleeve",
          "ja": "袖",
          "level": 1,
          "emoji": "👕",
          "example_en": "Roll up your sleeves.",
          "example_ja": "袖をまくって。"
        },
        {
          "en": "collar",
          "ja": "襟",
          "level": 2,
          "emoji": "👔",
          "example_en": "Fix your collar.",
          "example_ja": "襟直して。"
        },
        {
          "en": "pocket",
          "ja": "ポケット",
          "level": 1,
          "emoji": "👖",
          "example_en": "Empty your pockets.",
          "example_ja": "ポケットを空にして。"
        },
        {
          "en": "button",
          "ja": "ボタン",
          "level": 1,
          "emoji": "🔘",
          "example_en": "A button fell off.",
          "example_ja": "ボタンが取れた。"
        },
        {
          "en": "zipper",
          "ja": "ファスナー",
          "level": 2,
          "emoji": "🤐",
          "example_en": "The zipper is broken.",
          "example_ja": "ファスナーが壊れた。"
        },
        {
          "en": "size",
          "ja": "サイズ",
          "level": 1,
          "emoji": "📏",
          "example_en": "What size do you wear?",
          "example_ja": "サイズ何?"
        },
        {
          "en": "fabric",
          "ja": "生地",
          "level": 2,
          "emoji": "🧵",
          "example_en": "The fabric is soft.",
          "example_ja": "生地が柔らかい。"
        },
        {
          "en": "wool",
          "ja": "ウール",
          "level": 2,
          "emoji": "🧶",
          "example_en": "Wool sweaters are warm.",
          "example_ja": "ウールのセーターは暖かい。"
        },
        {
          "en": "cotton",
          "ja": "綿",
          "level": 1,
          "emoji": "🌾",
          "example_en": "I prefer cotton shirts.",
          "example_ja": "綿のシャツが好き。"
        },
        {
          "en": "leather",
          "ja": "革",
          "level": 1,
          "emoji": "👜",
          "example_en": "This is genuine leather.",
          "example_ja": "これは本革。"
        },
        {
          "en": "silk",
          "ja": "シルク",
          "level": 2,
          "emoji": "🧣",
          "example_en": "Silk is delicate.",
          "example_ja": "シルクはデリケート。"
        }
      ]
    },
    {
      "id": "body",
      "name": "体・症状",
      "name_en": "Body & Symptoms",
      "icon": "🫀",
      "color": "#C75B5B",
      "words": [
        {
          "en": "head",
          "ja": "頭",
          "level": 1,
          "emoji": "🧠",
          "example_en": "I hit my head on the door.",
          "example_ja": "ドアに頭ぶつけた。"
        },
        {
          "en": "forehead",
          "ja": "額",
          "level": 2,
          "emoji": "🤔",
          "example_en": "She has a high forehead.",
          "example_ja": "彼女、おでこ広いね。"
        },
        {
          "en": "eyebrow",
          "ja": "眉毛",
          "level": 2,
          "emoji": "👁️",
          "example_en": "She raised an eyebrow.",
          "example_ja": "彼女は眉を上げた。"
        },
        {
          "en": "eyelash",
          "ja": "まつ毛",
          "level": 2,
          "emoji": "👁️",
          "example_en": "She has long eyelashes.",
          "example_ja": "彼女、まつ毛長い。"
        },
        {
          "en": "cheek",
          "ja": "頬",
          "level": 1,
          "emoji": "😊",
          "example_en": "Her cheeks turned red.",
          "example_ja": "彼女の頬が赤くなった。"
        },
        {
          "en": "chin",
          "ja": "あご(下)",
          "level": 2,
          "emoji": "🤔",
          "example_en": "He has a strong chin.",
          "example_ja": "彼、あごがしっかりしてる。"
        },
        {
          "en": "jaw",
          "ja": "あご(全体)",
          "level": 2,
          "emoji": "🦷",
          "example_en": "My jaw hurts.",
          "example_ja": "あごが痛い。"
        },
        {
          "en": "neck",
          "ja": "首",
          "level": 1,
          "emoji": "💆",
          "example_en": "I have a stiff neck.",
          "example_ja": "首が凝ってる。"
        },
        {
          "en": "throat",
          "ja": "のど",
          "level": 1,
          "emoji": "🗣️",
          "example_en": "My throat is sore.",
          "example_ja": "のどが痛い。"
        },
        {
          "en": "shoulder",
          "ja": "肩",
          "level": 1,
          "emoji": "💪",
          "example_en": "My shoulders are tense.",
          "example_ja": "肩が凝ってる。"
        },
        {
          "en": "elbow",
          "ja": "肘",
          "level": 1,
          "emoji": "💪",
          "example_en": "I bumped my elbow.",
          "example_ja": "肘ぶつけた。"
        },
        {
          "en": "wrist",
          "ja": "手首",
          "level": 1,
          "emoji": "✋",
          "example_en": "I sprained my wrist.",
          "example_ja": "手首をひねった。"
        },
        {
          "en": "palm",
          "ja": "手のひら",
          "level": 2,
          "emoji": "🤚",
          "example_en": "Open your palm.",
          "example_ja": "手のひらを開いて。"
        },
        {
          "en": "thumb",
          "ja": "親指",
          "level": 1,
          "emoji": "👍",
          "example_en": "I cut my thumb.",
          "example_ja": "親指切った。"
        },
        {
          "en": "knee",
          "ja": "膝",
          "level": 1,
          "emoji": "🦵",
          "example_en": "My knees ache when it rains.",
          "example_ja": "雨の日は膝が痛む。"
        },
        {
          "en": "ankle",
          "ja": "足首",
          "level": 1,
          "emoji": "🦶",
          "example_en": "I twisted my ankle.",
          "example_ja": "足首をひねった。"
        },
        {
          "en": "heel",
          "ja": "かかと",
          "level": 2,
          "emoji": "🦶",
          "example_en": "My heels are dry.",
          "example_ja": "かかとがガサガサ。"
        },
        {
          "en": "toe",
          "ja": "つま先・足の指",
          "level": 1,
          "emoji": "🦶",
          "example_en": "I stubbed my toe.",
          "example_ja": "つま先ぶつけた。"
        },
        {
          "en": "stomach",
          "ja": "胃・お腹",
          "level": 1,
          "emoji": "🫃",
          "example_en": "My stomach hurts.",
          "example_ja": "お腹痛い。"
        },
        {
          "en": "back",
          "ja": "背中",
          "level": 1,
          "emoji": "🫥",
          "example_en": "I have lower back pain.",
          "example_ja": "腰が痛い。"
        },
        {
          "en": "headache",
          "ja": "頭痛",
          "level": 1,
          "emoji": "🤕",
          "example_en": "I have a headache.",
          "example_ja": "頭痛がする。"
        },
        {
          "en": "stomachache",
          "ja": "腹痛",
          "level": 1,
          "emoji": "🤢",
          "example_en": "She has a stomachache.",
          "example_ja": "彼女、お腹痛いって。"
        },
        {
          "en": "fever",
          "ja": "熱",
          "level": 1,
          "emoji": "🤒",
          "example_en": "I have a slight fever.",
          "example_ja": "微熱がある。"
        },
        {
          "en": "cough",
          "ja": "咳",
          "level": 1,
          "emoji": "😷",
          "example_en": "I can't stop coughing.",
          "example_ja": "咳が止まらない。"
        },
        {
          "en": "sneeze",
          "ja": "くしゃみ",
          "level": 1,
          "emoji": "🤧",
          "example_en": "Bless you! That was a big sneeze.",
          "example_ja": "お大事に!すごいくしゃみだったね。"
        },
        {
          "en": "runny nose",
          "ja": "鼻水",
          "level": 2,
          "emoji": "🤧",
          "example_en": "I have a runny nose.",
          "example_ja": "鼻水が出る。"
        },
        {
          "en": "sore throat",
          "ja": "のどの痛み",
          "level": 2,
          "emoji": "😷",
          "example_en": "I have a sore throat.",
          "example_ja": "のどが痛い。"
        },
        {
          "en": "dizzy",
          "ja": "めまい",
          "level": 2,
          "emoji": "😵",
          "example_en": "I feel dizzy.",
          "example_ja": "めまいがする。"
        },
        {
          "en": "nausea",
          "ja": "吐き気",
          "level": 3,
          "emoji": "🤢",
          "example_en": "I feel nauseous.",
          "example_ja": "吐き気がする。"
        },
        {
          "en": "tired",
          "ja": "疲れた",
          "level": 1,
          "emoji": "😴",
          "example_en": "I'm so tired today.",
          "example_ja": "今日めっちゃ疲れた。"
        },
        {
          "en": "exhausted",
          "ja": "ぐったり疲れた",
          "level": 2,
          "emoji": "😩",
          "example_en": "I'm completely exhausted.",
          "example_ja": "もうクタクタ。"
        },
        {
          "en": "spine",
          "ja": "背骨",
          "level": 2,
          "emoji": "🦴",
          "example_en": "Keep your spine straight.",
          "example_ja": "背骨をまっすぐに。"
        },
        {
          "en": "rib",
          "ja": "肋骨",
          "level": 2,
          "emoji": "🦴",
          "example_en": "I think I bruised a rib.",
          "example_ja": "肋骨を打ったかも。"
        },
        {
          "en": "lung",
          "ja": "肺",
          "level": 2,
          "emoji": "🫁",
          "example_en": "Take a deep breath into your lungs.",
          "example_ja": "肺いっぱいに息を吸って。"
        },
        {
          "en": "heart",
          "ja": "心臓",
          "level": 1,
          "emoji": "❤️",
          "example_en": "My heart is pounding.",
          "example_ja": "心臓がドキドキする。"
        },
        {
          "en": "liver",
          "ja": "肝臓",
          "level": 2,
          "emoji": "🫀",
          "example_en": "Alcohol affects the liver.",
          "example_ja": "アルコールは肝臓に影響する。"
        },
        {
          "en": "kidney",
          "ja": "腎臓",
          "level": 2,
          "emoji": "🫘",
          "example_en": "Drink water for your kidneys.",
          "example_ja": "腎臓のために水分を取って。"
        },
        {
          "en": "muscle",
          "ja": "筋肉",
          "level": 1,
          "emoji": "💪",
          "example_en": "My muscles are sore.",
          "example_ja": "筋肉痛。"
        },
        {
          "en": "bone",
          "ja": "骨",
          "level": 1,
          "emoji": "🦴",
          "example_en": "He broke a bone.",
          "example_ja": "彼は骨折した。"
        },
        {
          "en": "skin",
          "ja": "肌",
          "level": 1,
          "emoji": "🧴",
          "example_en": "Take care of your skin.",
          "example_ja": "肌のケアをして。"
        },
        {
          "en": "blood",
          "ja": "血",
          "level": 1,
          "emoji": "🩸",
          "example_en": "I gave blood today.",
          "example_ja": "今日献血した。"
        },
        {
          "en": "tongue",
          "ja": "舌",
          "level": 1,
          "emoji": "👅",
          "example_en": "I burned my tongue.",
          "example_ja": "舌をやけどした。"
        },
        {
          "en": "lip",
          "ja": "唇",
          "level": 1,
          "emoji": "👄",
          "example_en": "My lips are chapped.",
          "example_ja": "唇が荒れてる。"
        },
        {
          "en": "tooth",
          "ja": "歯",
          "level": 1,
          "emoji": "🦷",
          "example_en": "I have a toothache.",
          "example_ja": "歯が痛い。"
        },
        {
          "en": "hip",
          "ja": "腰・尻",
          "level": 1,
          "emoji": "🦴",
          "example_en": "My hip hurts.",
          "example_ja": "腰が痛い。"
        },
        {
          "en": "thigh",
          "ja": "太もも",
          "level": 2,
          "emoji": "🦵",
          "example_en": "I pulled my thigh muscle.",
          "example_ja": "太ももの筋肉を痛めた。"
        },
        {
          "en": "calf",
          "ja": "ふくらはぎ",
          "level": 2,
          "emoji": "🦵",
          "example_en": "I have a calf cramp.",
          "example_ja": "ふくらはぎがつった。"
        },
        {
          "en": "swollen",
          "ja": "腫れた",
          "level": 2,
          "emoji": "🤕",
          "example_en": "My ankle is swollen.",
          "example_ja": "足首が腫れてる。"
        },
        {
          "en": "bruise",
          "ja": "あざ",
          "level": 2,
          "emoji": "🩹",
          "example_en": "I have a bruise on my leg.",
          "example_ja": "脚にあざがある。"
        },
        {
          "en": "rash",
          "ja": "発疹",
          "level": 2,
          "emoji": "🤒",
          "example_en": "I have a rash on my arm.",
          "example_ja": "腕に発疹が出た。"
        },
        {
          "en": "allergy",
          "ja": "アレルギー",
          "level": 1,
          "emoji": "🤧",
          "example_en": "I have a peanut allergy.",
          "example_ja": "ピーナッツアレルギーがある。"
        },
        {
          "en": "medicine",
          "ja": "薬",
          "level": 1,
          "emoji": "💊",
          "example_en": "Take your medicine.",
          "example_ja": "薬を飲んで。"
        },
        {
          "en": "prescription",
          "ja": "処方箋",
          "level": 2,
          "emoji": "📋",
          "example_en": "Pick up your prescription.",
          "example_ja": "処方箋を受け取って。"
        }
      ]
    },
    {
      "id": "weather",
      "name": "天気・自然",
      "name_en": "Weather & Nature",
      "icon": "🌤️",
      "color": "#5B9EBE",
      "words": [
        {
          "en": "sunny",
          "ja": "晴れ",
          "level": 1,
          "emoji": "☀️",
          "example_en": "It's sunny today.",
          "example_ja": "今日は晴れ。"
        },
        {
          "en": "cloudy",
          "ja": "曇り",
          "level": 1,
          "emoji": "☁️",
          "example_en": "It's getting cloudy.",
          "example_ja": "曇ってきた。"
        },
        {
          "en": "rainy",
          "ja": "雨",
          "level": 1,
          "emoji": "🌧️",
          "example_en": "It's been rainy all week.",
          "example_ja": "今週ずっと雨。"
        },
        {
          "en": "windy",
          "ja": "風が強い",
          "level": 1,
          "emoji": "💨",
          "example_en": "It's so windy outside.",
          "example_ja": "外、風強いね。"
        },
        {
          "en": "snowy",
          "ja": "雪",
          "level": 1,
          "emoji": "❄️",
          "example_en": "It's snowy in the mountains.",
          "example_ja": "山は雪だね。"
        },
        {
          "en": "humid",
          "ja": "湿度が高い",
          "level": 2,
          "emoji": "💧",
          "example_en": "It's so humid today.",
          "example_ja": "今日めっちゃ湿気てる。"
        },
        {
          "en": "dry",
          "ja": "乾燥した",
          "level": 1,
          "emoji": "🏜️",
          "example_en": "The air is very dry.",
          "example_ja": "空気がすごく乾燥してる。"
        },
        {
          "en": "chilly",
          "ja": "肌寒い",
          "level": 2,
          "emoji": "🥶",
          "example_en": "It's a bit chilly tonight.",
          "example_ja": "今夜ちょっと肌寒い。"
        },
        {
          "en": "freezing",
          "ja": "凍えるほど寒い",
          "level": 2,
          "emoji": "🥶",
          "example_en": "It's freezing out here!",
          "example_ja": "外、凍えるほど寒い!"
        },
        {
          "en": "warm",
          "ja": "暖かい",
          "level": 1,
          "emoji": "🌤️",
          "example_en": "It's warm and pleasant.",
          "example_ja": "暖かくて気持ちいい。"
        },
        {
          "en": "hot",
          "ja": "暑い",
          "level": 1,
          "emoji": "🥵",
          "example_en": "It's too hot to go outside.",
          "example_ja": "外出るの暑すぎる。"
        },
        {
          "en": "muggy",
          "ja": "蒸し暑い",
          "level": 3,
          "emoji": "🥵",
          "example_en": "It's muggy and uncomfortable.",
          "example_ja": "蒸し暑くて不快。"
        },
        {
          "en": "thunder",
          "ja": "雷",
          "level": 1,
          "emoji": "⛈️",
          "example_en": "I heard thunder in the distance.",
          "example_ja": "遠くで雷が鳴った。"
        },
        {
          "en": "lightning",
          "ja": "稲妻",
          "level": 2,
          "emoji": "⚡",
          "example_en": "Lightning struck a tree.",
          "example_ja": "稲妻が木に落ちた。"
        },
        {
          "en": "rainbow",
          "ja": "虹",
          "level": 1,
          "emoji": "🌈",
          "example_en": "Look at that rainbow!",
          "example_ja": "あの虹見て!"
        },
        {
          "en": "fog",
          "ja": "霧",
          "level": 2,
          "emoji": "🌫️",
          "example_en": "Drive carefully in the fog.",
          "example_ja": "霧の中、運転気をつけて。"
        },
        {
          "en": "mist",
          "ja": "もや・霧",
          "level": 2,
          "emoji": "🌫️",
          "example_en": "Morning mist over the lake.",
          "example_ja": "湖に朝もやがかかってる。"
        },
        {
          "en": "breeze",
          "ja": "そよ風",
          "level": 2,
          "emoji": "🍃",
          "example_en": "There's a nice breeze today.",
          "example_ja": "今日はいい風が吹いてる。"
        },
        {
          "en": "storm",
          "ja": "嵐",
          "level": 1,
          "emoji": "⛈️",
          "example_en": "A storm is coming.",
          "example_ja": "嵐が来る。"
        },
        {
          "en": "typhoon",
          "ja": "台風",
          "level": 1,
          "emoji": "🌀",
          "example_en": "The typhoon is approaching.",
          "example_ja": "台風が近づいてる。"
        },
        {
          "en": "earthquake",
          "ja": "地震",
          "level": 1,
          "emoji": "🌍",
          "example_en": "Did you feel that earthquake?",
          "example_ja": "今の地震感じた?"
        },
        {
          "en": "sky",
          "ja": "空",
          "level": 1,
          "emoji": "🌌",
          "example_en": "The sky is so clear today.",
          "example_ja": "今日は空がすごく澄んでる。"
        },
        {
          "en": "cloud",
          "ja": "雲",
          "level": 1,
          "emoji": "☁️",
          "example_en": "Look at those clouds.",
          "example_ja": "あの雲見て。"
        },
        {
          "en": "sun",
          "ja": "太陽",
          "level": 1,
          "emoji": "☀️",
          "example_en": "The sun is setting.",
          "example_ja": "太陽が沈んでいく。"
        },
        {
          "en": "moon",
          "ja": "月",
          "level": 1,
          "emoji": "🌙",
          "example_en": "The moon is full tonight.",
          "example_ja": "今夜は満月。"
        },
        {
          "en": "star",
          "ja": "星",
          "level": 1,
          "emoji": "⭐",
          "example_en": "I can see so many stars.",
          "example_ja": "星がいっぱい見える。"
        },
        {
          "en": "mountain",
          "ja": "山",
          "level": 1,
          "emoji": "⛰️",
          "example_en": "The mountain looks beautiful.",
          "example_ja": "山が綺麗だね。"
        },
        {
          "en": "river",
          "ja": "川",
          "level": 1,
          "emoji": "🏞️",
          "example_en": "The river is peaceful here.",
          "example_ja": "ここの川は穏やか。"
        },
        {
          "en": "ocean",
          "ja": "海",
          "level": 1,
          "emoji": "🌊",
          "example_en": "The ocean is so vast.",
          "example_ja": "海って広いね。"
        },
        {
          "en": "forest",
          "ja": "森",
          "level": 1,
          "emoji": "🌲",
          "example_en": "Let's walk in the forest.",
          "example_ja": "森を散歩しよう。"
        },
        {
          "en": "drought",
          "ja": "干ばつ",
          "level": 2,
          "emoji": "🏜️",
          "example_en": "The drought is severe.",
          "example_ja": "干ばつがひどい。"
        },
        {
          "en": "flood",
          "ja": "洪水",
          "level": 2,
          "emoji": "🌊",
          "example_en": "The flood damaged homes.",
          "example_ja": "洪水で家が被害を受けた。"
        },
        {
          "en": "blizzard",
          "ja": "猛吹雪",
          "level": 3,
          "emoji": "🌨️",
          "example_en": "A blizzard is coming.",
          "example_ja": "猛吹雪が来る。"
        },
        {
          "en": "hail",
          "ja": "ひょう・あられ",
          "level": 2,
          "emoji": "🧊",
          "example_en": "Hail damaged the car.",
          "example_ja": "ひょうで車が傷ついた。"
        },
        {
          "en": "frost",
          "ja": "霜",
          "level": 2,
          "emoji": "❄️",
          "example_en": "There's frost on the grass.",
          "example_ja": "草に霜が降りてる。"
        },
        {
          "en": "icy",
          "ja": "凍った",
          "level": 2,
          "emoji": "🧊",
          "example_en": "The road is icy.",
          "example_ja": "道路が凍ってる。"
        },
        {
          "en": "slippery",
          "ja": "滑りやすい",
          "level": 1,
          "emoji": "⚠️",
          "example_en": "The floor is slippery.",
          "example_ja": "床が滑りやすい。"
        },
        {
          "en": "shower",
          "ja": "にわか雨",
          "level": 1,
          "emoji": "🚿",
          "example_en": "Just a quick shower expected.",
          "example_ja": "にわか雨の予報。"
        },
        {
          "en": "drizzle",
          "ja": "霧雨",
          "level": 2,
          "emoji": "🌦️",
          "example_en": "It's just a drizzle.",
          "example_ja": "霧雨だね。"
        },
        {
          "en": "downpour",
          "ja": "土砂降り",
          "level": 2,
          "emoji": "🌧️",
          "example_en": "We got caught in a downpour.",
          "example_ja": "土砂降りに遭った。"
        },
        {
          "en": "humidity",
          "ja": "湿度",
          "level": 2,
          "emoji": "💧",
          "example_en": "The humidity is unbearable.",
          "example_ja": "湿度が耐えられない。"
        },
        {
          "en": "temperature",
          "ja": "気温",
          "level": 1,
          "emoji": "🌡️",
          "example_en": "The temperature is dropping.",
          "example_ja": "気温が下がってる。"
        },
        {
          "en": "forecast",
          "ja": "予報",
          "level": 1,
          "emoji": "📺",
          "example_en": "Check the weather forecast.",
          "example_ja": "天気予報を見て。"
        },
        {
          "en": "season",
          "ja": "季節",
          "level": 1,
          "emoji": "🍂",
          "example_en": "Spring is my favorite season.",
          "example_ja": "春が一番好きな季節。"
        },
        {
          "en": "valley",
          "ja": "谷",
          "level": 1,
          "emoji": "🏞️",
          "example_en": "The valley is beautiful.",
          "example_ja": "谷が美しい。"
        },
        {
          "en": "hill",
          "ja": "丘",
          "level": 1,
          "emoji": "⛰️",
          "example_en": "Climb up the hill.",
          "example_ja": "丘を登って。"
        },
        {
          "en": "cliff",
          "ja": "崖",
          "level": 2,
          "emoji": "🏔️",
          "example_en": "Don't go near the cliff.",
          "example_ja": "崖に近づかないで。"
        },
        {
          "en": "lake",
          "ja": "湖",
          "level": 1,
          "emoji": "🏞️",
          "example_en": "We swam in the lake.",
          "example_ja": "湖で泳いだ。"
        },
        {
          "en": "pond",
          "ja": "池",
          "level": 1,
          "emoji": "🦆",
          "example_en": "Ducks are in the pond.",
          "example_ja": "池に鴨がいる。"
        },
        {
          "en": "waterfall",
          "ja": "滝",
          "level": 1,
          "emoji": "💧",
          "example_en": "The waterfall is breathtaking.",
          "example_ja": "滝が見事。"
        }
      ]
    },
    {
      "id": "emotions",
      "name": "感情・性格",
      "name_en": "Emotions & Personality",
      "icon": "💭",
      "color": "#B07BC7",
      "words": [
        {
          "en": "happy",
          "ja": "嬉しい",
          "level": 1,
          "emoji": "😊",
          "example_en": "I'm so happy to see you.",
          "example_ja": "会えて嬉しい。"
        },
        {
          "en": "sad",
          "ja": "悲しい",
          "level": 1,
          "emoji": "😢",
          "example_en": "I felt sad after the movie.",
          "example_ja": "映画の後、悲しくなった。"
        },
        {
          "en": "angry",
          "ja": "怒っている",
          "level": 1,
          "emoji": "😠",
          "example_en": "Don't be angry with me.",
          "example_ja": "怒らないで。"
        },
        {
          "en": "frustrated",
          "ja": "イライラする",
          "level": 2,
          "emoji": "😤",
          "example_en": "I'm frustrated with this issue.",
          "example_ja": "この問題でイライラしてる。"
        },
        {
          "en": "annoyed",
          "ja": "うっとうしい・不快",
          "level": 2,
          "emoji": "😒",
          "example_en": "She seems annoyed.",
          "example_ja": "彼女、不機嫌そう。"
        },
        {
          "en": "excited",
          "ja": "わくわく",
          "level": 1,
          "emoji": "🤩",
          "example_en": "I'm excited about the trip.",
          "example_ja": "旅行が楽しみ。"
        },
        {
          "en": "nervous",
          "ja": "緊張",
          "level": 1,
          "emoji": "😰",
          "example_en": "I'm nervous about the interview.",
          "example_ja": "面接緊張する。"
        },
        {
          "en": "anxious",
          "ja": "不安",
          "level": 2,
          "emoji": "😟",
          "example_en": "I feel anxious about it.",
          "example_ja": "それが不安。"
        },
        {
          "en": "worried",
          "ja": "心配",
          "level": 1,
          "emoji": "😟",
          "example_en": "Don't worry about it.",
          "example_ja": "心配しないで。"
        },
        {
          "en": "scared",
          "ja": "怖い",
          "level": 1,
          "emoji": "😨",
          "example_en": "I'm scared of heights.",
          "example_ja": "高いところが怖い。"
        },
        {
          "en": "surprised",
          "ja": "驚いた",
          "level": 1,
          "emoji": "😲",
          "example_en": "I'm surprised to see you here.",
          "example_ja": "ここで会うなんて驚いた。"
        },
        {
          "en": "confused",
          "ja": "混乱",
          "level": 1,
          "emoji": "😕",
          "example_en": "I'm confused by this.",
          "example_ja": "これ分からない。"
        },
        {
          "en": "embarrassed",
          "ja": "恥ずかしい",
          "level": 2,
          "emoji": "😳",
          "example_en": "I'm so embarrassed.",
          "example_ja": "恥ずかしすぎる。"
        },
        {
          "en": "proud",
          "ja": "誇らしい",
          "level": 1,
          "emoji": "😌",
          "example_en": "I'm proud of you.",
          "example_ja": "誇りに思うよ。"
        },
        {
          "en": "lonely",
          "ja": "寂しい",
          "level": 1,
          "emoji": "😔",
          "example_en": "I feel lonely sometimes.",
          "example_ja": "時々寂しくなる。"
        },
        {
          "en": "bored",
          "ja": "退屈",
          "level": 1,
          "emoji": "😑",
          "example_en": "I'm bored.",
          "example_ja": "退屈。"
        },
        {
          "en": "relaxed",
          "ja": "リラックスした",
          "level": 1,
          "emoji": "😌",
          "example_en": "I feel relaxed now.",
          "example_ja": "リラックスした。"
        },
        {
          "en": "grateful",
          "ja": "感謝",
          "level": 2,
          "emoji": "🙏",
          "example_en": "I'm grateful for your help.",
          "example_ja": "助けてくれて感謝してる。"
        },
        {
          "en": "jealous",
          "ja": "嫉妬",
          "level": 2,
          "emoji": "😤",
          "example_en": "Don't be jealous.",
          "example_ja": "嫉妬しないで。"
        },
        {
          "en": "shy",
          "ja": "内気",
          "level": 1,
          "emoji": "😊",
          "example_en": "He's a bit shy.",
          "example_ja": "彼ちょっとシャイ。"
        },
        {
          "en": "outgoing",
          "ja": "社交的",
          "level": 2,
          "emoji": "😄",
          "example_en": "She's very outgoing.",
          "example_ja": "彼女、すごく社交的。"
        },
        {
          "en": "kind",
          "ja": "親切",
          "level": 1,
          "emoji": "💗",
          "example_en": "He's a kind person.",
          "example_ja": "彼は親切な人。"
        },
        {
          "en": "polite",
          "ja": "礼儀正しい",
          "level": 1,
          "emoji": "🙇",
          "example_en": "She's always polite.",
          "example_ja": "彼女はいつも礼儀正しい。"
        },
        {
          "en": "honest",
          "ja": "正直",
          "level": 1,
          "emoji": "💯",
          "example_en": "I appreciate your honest opinion.",
          "example_ja": "正直な意見ありがたい。"
        },
        {
          "en": "stubborn",
          "ja": "頑固",
          "level": 2,
          "emoji": "😤",
          "example_en": "He's so stubborn.",
          "example_ja": "彼、頑固すぎ。"
        },
        {
          "en": "generous",
          "ja": "寛大・気前が良い",
          "level": 2,
          "emoji": "💝",
          "example_en": "She's very generous.",
          "example_ja": "彼女は本当に気前がいい。"
        },
        {
          "en": "selfish",
          "ja": "わがまま",
          "level": 2,
          "emoji": "😒",
          "example_en": "Don't be selfish.",
          "example_ja": "わがまま言わないで。"
        },
        {
          "en": "patient",
          "ja": "我慢強い",
          "level": 1,
          "emoji": "🧘",
          "example_en": "Be patient with him.",
          "example_ja": "彼に対して辛抱強くね。"
        },
        {
          "en": "lazy",
          "ja": "怠け者",
          "level": 1,
          "emoji": "😴",
          "example_en": "I'm feeling lazy today.",
          "example_ja": "今日はだらだらしたい。"
        },
        {
          "en": "energetic",
          "ja": "元気いっぱい",
          "level": 2,
          "emoji": "⚡",
          "example_en": "She's very energetic.",
          "example_ja": "彼女、めちゃ元気。"
        },
        {
          "en": "calm",
          "ja": "穏やか",
          "level": 1,
          "emoji": "😌",
          "example_en": "Stay calm.",
          "example_ja": "落ち着いて。"
        },
        {
          "en": "content",
          "ja": "満足",
          "level": 2,
          "emoji": "😊",
          "example_en": "I'm content with my life.",
          "example_ja": "人生に満足してる。"
        },
        {
          "en": "thrilled",
          "ja": "大喜び",
          "level": 2,
          "emoji": "🤩",
          "example_en": "I'm thrilled about the news.",
          "example_ja": "ニュースに大喜び。"
        },
        {
          "en": "delighted",
          "ja": "嬉しい",
          "level": 2,
          "emoji": "😊",
          "example_en": "I'm delighted to meet you.",
          "example_ja": "お会いできて嬉しい。"
        },
        {
          "en": "miserable",
          "ja": "惨めな",
          "level": 2,
          "emoji": "😢",
          "example_en": "I feel miserable today.",
          "example_ja": "今日惨め。"
        },
        {
          "en": "depressed",
          "ja": "落ち込んだ",
          "level": 2,
          "emoji": "😔",
          "example_en": "He's been depressed lately.",
          "example_ja": "彼最近落ち込んでる。"
        },
        {
          "en": "furious",
          "ja": "激怒した",
          "level": 2,
          "emoji": "😡",
          "example_en": "She was furious.",
          "example_ja": "彼女激怒してた。"
        },
        {
          "en": "irritated",
          "ja": "苛立った",
          "level": 2,
          "emoji": "😒",
          "example_en": "I'm irritated with him.",
          "example_ja": "彼にイラついてる。"
        },
        {
          "en": "overwhelmed",
          "ja": "圧倒された",
          "level": 2,
          "emoji": "😵",
          "example_en": "I feel overwhelmed.",
          "example_ja": "圧倒されてる。"
        },
        {
          "en": "confident",
          "ja": "自信のある",
          "level": 1,
          "emoji": "😎",
          "example_en": "She's confident.",
          "example_ja": "彼女自信ありそう。"
        },
        {
          "en": "insecure",
          "ja": "不安・自信がない",
          "level": 2,
          "emoji": "😟",
          "example_en": "I feel insecure.",
          "example_ja": "自信がない。"
        },
        {
          "en": "ambitious",
          "ja": "野心的",
          "level": 2,
          "emoji": "💪",
          "example_en": "He's very ambitious.",
          "example_ja": "彼は野心家。"
        },
        {
          "en": "creative",
          "ja": "創造的",
          "level": 1,
          "emoji": "🎨",
          "example_en": "She's so creative.",
          "example_ja": "彼女クリエイティブ。"
        },
        {
          "en": "curious",
          "ja": "好奇心旺盛",
          "level": 1,
          "emoji": "🤔",
          "example_en": "Children are curious.",
          "example_ja": "子供は好奇心旺盛。"
        },
        {
          "en": "reliable",
          "ja": "信頼できる",
          "level": 1,
          "emoji": "🤝",
          "example_en": "He's a reliable colleague.",
          "example_ja": "彼は信頼できる同僚。"
        },
        {
          "en": "responsible",
          "ja": "責任感ある",
          "level": 1,
          "emoji": "💼",
          "example_en": "She's very responsible.",
          "example_ja": "彼女は責任感がある。"
        },
        {
          "en": "friendly",
          "ja": "友好的",
          "level": 1,
          "emoji": "😊",
          "example_en": "The staff is friendly.",
          "example_ja": "スタッフがフレンドリー。"
        },
        {
          "en": "rude",
          "ja": "失礼",
          "level": 1,
          "emoji": "😠",
          "example_en": "Don't be rude.",
          "example_ja": "失礼な態度はやめて。"
        },
        {
          "en": "humble",
          "ja": "謙虚",
          "level": 2,
          "emoji": "🙇",
          "example_en": "He's humble despite success.",
          "example_ja": "成功しても謙虚。"
        },
        {
          "en": "arrogant",
          "ja": "傲慢",
          "level": 2,
          "emoji": "😤",
          "example_en": "He's arrogant.",
          "example_ja": "彼は傲慢。"
        }
      ]
    },
    {
      "id": "actions",
      "name": "日常の動作",
      "name_en": "Daily Actions",
      "icon": "🏃",
      "color": "#5BA88B",
      "words": [
        {
          "en": "wake up",
          "ja": "目覚める",
          "level": 1,
          "emoji": "⏰",
          "example_en": "I wake up at 6 AM.",
          "example_ja": "6時に起きる。"
        },
        {
          "en": "get up",
          "ja": "起き上がる",
          "level": 1,
          "emoji": "🛏️",
          "example_en": "It's hard to get up.",
          "example_ja": "起き上がるのつらい。"
        },
        {
          "en": "stretch",
          "ja": "伸びをする",
          "level": 1,
          "emoji": "🤸",
          "example_en": "I stretch every morning.",
          "example_ja": "毎朝ストレッチする。"
        },
        {
          "en": "yawn",
          "ja": "あくびをする",
          "level": 2,
          "emoji": "😪",
          "example_en": "Stop yawning, it's contagious.",
          "example_ja": "あくびうつるからやめて。"
        },
        {
          "en": "wash",
          "ja": "洗う",
          "level": 1,
          "emoji": "🧼",
          "example_en": "Wash your hands.",
          "example_ja": "手を洗って。"
        },
        {
          "en": "brush",
          "ja": "磨く・とかす",
          "level": 1,
          "emoji": "🪥",
          "example_en": "Brush your teeth.",
          "example_ja": "歯を磨いて。"
        },
        {
          "en": "comb",
          "ja": "髪をとかす",
          "level": 2,
          "emoji": "💇",
          "example_en": "Comb your hair.",
          "example_ja": "髪をとかして。"
        },
        {
          "en": "shave",
          "ja": "髭をそる",
          "level": 1,
          "emoji": "🪒",
          "example_en": "He shaves every morning.",
          "example_ja": "彼は毎朝ひげをそる。"
        },
        {
          "en": "get dressed",
          "ja": "服を着る",
          "level": 1,
          "emoji": "👔",
          "example_en": "Get dressed quickly.",
          "example_ja": "早く着替えて。"
        },
        {
          "en": "put on",
          "ja": "身につける",
          "level": 1,
          "emoji": "👕",
          "example_en": "Put on your jacket.",
          "example_ja": "ジャケット着て。"
        },
        {
          "en": "take off",
          "ja": "脱ぐ",
          "level": 1,
          "emoji": "👕",
          "example_en": "Take off your shoes.",
          "example_ja": "靴を脱いで。"
        },
        {
          "en": "fold",
          "ja": "畳む",
          "level": 1,
          "emoji": "📄",
          "example_en": "Fold the laundry, please.",
          "example_ja": "洗濯物畳んで。"
        },
        {
          "en": "hang",
          "ja": "干す・吊るす",
          "level": 1,
          "emoji": "🧥",
          "example_en": "Hang your coat there.",
          "example_ja": "コートそこに掛けて。"
        },
        {
          "en": "iron",
          "ja": "アイロンをかける",
          "level": 1,
          "emoji": "👔",
          "example_en": "I need to iron this shirt.",
          "example_ja": "このシャツアイロンかけないと。"
        },
        {
          "en": "sweep",
          "ja": "掃く",
          "level": 1,
          "emoji": "🧹",
          "example_en": "Sweep the floor, please.",
          "example_ja": "床を掃いて。"
        },
        {
          "en": "wipe",
          "ja": "拭く",
          "level": 1,
          "emoji": "🧽",
          "example_en": "Wipe the table.",
          "example_ja": "テーブル拭いて。"
        },
        {
          "en": "rinse",
          "ja": "すすぐ",
          "level": 2,
          "emoji": "💧",
          "example_en": "Rinse the dishes first.",
          "example_ja": "まず食器をすすいで。"
        },
        {
          "en": "throw away",
          "ja": "捨てる",
          "level": 1,
          "emoji": "🗑️",
          "example_en": "Throw it away.",
          "example_ja": "それ捨てて。"
        },
        {
          "en": "pick up",
          "ja": "拾う・迎えに行く",
          "level": 1,
          "emoji": "✋",
          "example_en": "Pick up your toys.",
          "example_ja": "おもちゃ片付けて。"
        },
        {
          "en": "drop",
          "ja": "落とす",
          "level": 1,
          "emoji": "📉",
          "example_en": "Don't drop it!",
          "example_ja": "落とさないで!"
        },
        {
          "en": "carry",
          "ja": "運ぶ",
          "level": 1,
          "emoji": "📦",
          "example_en": "Can you carry this?",
          "example_ja": "これ運べる?"
        },
        {
          "en": "lift",
          "ja": "持ち上げる",
          "level": 1,
          "emoji": "💪",
          "example_en": "Lift with your legs.",
          "example_ja": "脚で持ち上げて。"
        },
        {
          "en": "push",
          "ja": "押す",
          "level": 1,
          "emoji": "👉",
          "example_en": "Push the button.",
          "example_ja": "ボタンを押して。"
        },
        {
          "en": "pull",
          "ja": "引く",
          "level": 1,
          "emoji": "👈",
          "example_en": "Pull the door.",
          "example_ja": "ドアを引いて。"
        },
        {
          "en": "turn on",
          "ja": "つける",
          "level": 1,
          "emoji": "🔛",
          "example_en": "Turn on the lights.",
          "example_ja": "電気をつけて。"
        },
        {
          "en": "turn off",
          "ja": "消す",
          "level": 1,
          "emoji": "🔚",
          "example_en": "Turn off the TV.",
          "example_ja": "テレビを消して。"
        },
        {
          "en": "lock",
          "ja": "鍵をかける",
          "level": 1,
          "emoji": "🔒",
          "example_en": "Did you lock the door?",
          "example_ja": "ドアの鍵かけた?"
        },
        {
          "en": "unlock",
          "ja": "鍵を開ける",
          "level": 1,
          "emoji": "🔓",
          "example_en": "Unlock the door, please.",
          "example_ja": "ドアの鍵開けて。"
        },
        {
          "en": "open",
          "ja": "開ける",
          "level": 1,
          "emoji": "🚪",
          "example_en": "Open the window.",
          "example_ja": "窓を開けて。"
        },
        {
          "en": "close",
          "ja": "閉める",
          "level": 1,
          "emoji": "🚪",
          "example_en": "Close the window.",
          "example_ja": "窓を閉めて。"
        },
        {
          "en": "knock",
          "ja": "ノックする",
          "level": 1,
          "emoji": "👊",
          "example_en": "Knock before entering.",
          "example_ja": "入る前にノックして。"
        },
        {
          "en": "stand up",
          "ja": "立ち上がる",
          "level": 1,
          "emoji": "🧍",
          "example_en": "Stand up, please.",
          "example_ja": "立ち上がって。"
        },
        {
          "en": "sit down",
          "ja": "座る",
          "level": 1,
          "emoji": "🪑",
          "example_en": "Sit down here.",
          "example_ja": "ここに座って。"
        },
        {
          "en": "lie down",
          "ja": "横になる",
          "level": 1,
          "emoji": "🛌",
          "example_en": "Lie down and rest.",
          "example_ja": "横になって休んで。"
        },
        {
          "en": "kneel",
          "ja": "ひざまずく",
          "level": 2,
          "emoji": "🙇",
          "example_en": "Kneel down to pet the dog.",
          "example_ja": "ひざまずいて犬を撫でて。"
        },
        {
          "en": "bend",
          "ja": "曲げる",
          "level": 1,
          "emoji": "🤸",
          "example_en": "Bend your knees.",
          "example_ja": "膝を曲げて。"
        },
        {
          "en": "stretch out",
          "ja": "伸ばす",
          "level": 1,
          "emoji": "🤸",
          "example_en": "Stretch out your arms.",
          "example_ja": "腕を伸ばして。"
        },
        {
          "en": "shake",
          "ja": "振る",
          "level": 1,
          "emoji": "🤝",
          "example_en": "Shake before drinking.",
          "example_ja": "飲む前に振って。"
        },
        {
          "en": "nod",
          "ja": "うなずく",
          "level": 1,
          "emoji": "🙇",
          "example_en": "She nodded in agreement.",
          "example_ja": "彼女は同意してうなずいた。"
        },
        {
          "en": "wave",
          "ja": "手を振る",
          "level": 1,
          "emoji": "👋",
          "example_en": "Wave at the camera.",
          "example_ja": "カメラに手を振って。"
        },
        {
          "en": "smile",
          "ja": "微笑む",
          "level": 1,
          "emoji": "😊",
          "example_en": "Smile for the photo.",
          "example_ja": "写真撮るから笑って。"
        },
        {
          "en": "laugh",
          "ja": "笑う",
          "level": 1,
          "emoji": "😂",
          "example_en": "We laughed all night.",
          "example_ja": "一晩中笑った。"
        },
        {
          "en": "cry",
          "ja": "泣く",
          "level": 1,
          "emoji": "😢",
          "example_en": "Don't cry.",
          "example_ja": "泣かないで。"
        },
        {
          "en": "whisper",
          "ja": "ささやく",
          "level": 2,
          "emoji": "🤫",
          "example_en": "She whispered the secret.",
          "example_ja": "彼女は秘密をささやいた。"
        },
        {
          "en": "shout",
          "ja": "叫ぶ",
          "level": 1,
          "emoji": "📢",
          "example_en": "Don't shout.",
          "example_ja": "叫ばないで。"
        },
        {
          "en": "breathe",
          "ja": "息をする",
          "level": 1,
          "emoji": "🫁",
          "example_en": "Breathe slowly.",
          "example_ja": "ゆっくり呼吸して。"
        },
        {
          "en": "swallow",
          "ja": "飲み込む",
          "level": 2,
          "emoji": "💊",
          "example_en": "Swallow the pill.",
          "example_ja": "薬を飲み込んで。"
        },
        {
          "en": "chew",
          "ja": "噛む",
          "level": 2,
          "emoji": "🦷",
          "example_en": "Chew your food well.",
          "example_ja": "よく噛んで食べて。"
        },
        {
          "en": "taste",
          "ja": "味見する",
          "level": 1,
          "emoji": "👅",
          "example_en": "Taste this sauce.",
          "example_ja": "このソース味見して。"
        },
        {
          "en": "smell",
          "ja": "匂いを嗅ぐ",
          "level": 1,
          "emoji": "👃",
          "example_en": "Smell this perfume.",
          "example_ja": "この香水嗅いで。"
        },
        {
          "en": "touch",
          "ja": "触る",
          "level": 1,
          "emoji": "👆",
          "example_en": "Don't touch that.",
          "example_ja": "それ触らないで。"
        }
      ]
    },
    {
      "id": "city",
      "name": "街・建物",
      "name_en": "City & Buildings",
      "icon": "🏙️",
      "color": "#7B6F8B",
      "words": [
        {
          "en": "downtown",
          "ja": "中心街",
          "level": 1,
          "emoji": "🏙️",
          "example_en": "Let's go downtown.",
          "example_ja": "中心街に行こう。"
        },
        {
          "en": "neighborhood",
          "ja": "近所・地域",
          "level": 1,
          "emoji": "🏘️",
          "example_en": "It's a quiet neighborhood.",
          "example_ja": "静かな地域。"
        },
        {
          "en": "intersection",
          "ja": "交差点",
          "level": 2,
          "emoji": "🚦",
          "example_en": "Turn left at the intersection.",
          "example_ja": "交差点を左折。"
        },
        {
          "en": "crosswalk",
          "ja": "横断歩道",
          "level": 2,
          "emoji": "🚸",
          "example_en": "Use the crosswalk, please.",
          "example_ja": "横断歩道を使って。"
        },
        {
          "en": "sidewalk",
          "ja": "歩道",
          "level": 2,
          "emoji": "🚶",
          "example_en": "Walk on the sidewalk.",
          "example_ja": "歩道を歩いて。"
        },
        {
          "en": "traffic light",
          "ja": "信号",
          "level": 1,
          "emoji": "🚦",
          "example_en": "Stop at the traffic light.",
          "example_ja": "信号で止まって。"
        },
        {
          "en": "stop sign",
          "ja": "一時停止標識",
          "level": 2,
          "emoji": "🛑",
          "example_en": "There's a stop sign ahead.",
          "example_ja": "前に一時停止標識。"
        },
        {
          "en": "parking lot",
          "ja": "駐車場",
          "level": 1,
          "emoji": "🅿️",
          "example_en": "The parking lot is full.",
          "example_ja": "駐車場満車。"
        },
        {
          "en": "bus stop",
          "ja": "バス停",
          "level": 1,
          "emoji": "🚏",
          "example_en": "Wait at the bus stop.",
          "example_ja": "バス停で待って。"
        },
        {
          "en": "train station",
          "ja": "駅",
          "level": 1,
          "emoji": "🚉",
          "example_en": "The train station is nearby.",
          "example_ja": "駅は近くにある。"
        },
        {
          "en": "airport",
          "ja": "空港",
          "level": 1,
          "emoji": "✈️",
          "example_en": "I'll meet you at the airport.",
          "example_ja": "空港で会おう。"
        },
        {
          "en": "post office",
          "ja": "郵便局",
          "level": 1,
          "emoji": "📮",
          "example_en": "I'm going to the post office.",
          "example_ja": "郵便局に行く。"
        },
        {
          "en": "bank",
          "ja": "銀行",
          "level": 1,
          "emoji": "🏦",
          "example_en": "The bank closes at 3.",
          "example_ja": "銀行は3時に閉まる。"
        },
        {
          "en": "hospital",
          "ja": "病院",
          "level": 1,
          "emoji": "🏥",
          "example_en": "Take her to the hospital.",
          "example_ja": "彼女を病院に連れて行って。"
        },
        {
          "en": "clinic",
          "ja": "クリニック",
          "level": 1,
          "emoji": "🩺",
          "example_en": "Visit the clinic for a checkup.",
          "example_ja": "検診はクリニックで。"
        },
        {
          "en": "pharmacy",
          "ja": "薬局",
          "level": 1,
          "emoji": "💊",
          "example_en": "Pick up the medicine at the pharmacy.",
          "example_ja": "薬局で薬を受け取って。"
        },
        {
          "en": "library",
          "ja": "図書館",
          "level": 1,
          "emoji": "📚",
          "example_en": "Let's study at the library.",
          "example_ja": "図書館で勉強しよう。"
        },
        {
          "en": "museum",
          "ja": "博物館",
          "level": 1,
          "emoji": "🏛️",
          "example_en": "The museum is free on Sundays.",
          "example_ja": "博物館は日曜無料。"
        },
        {
          "en": "park",
          "ja": "公園",
          "level": 1,
          "emoji": "🌳",
          "example_en": "Let's walk in the park.",
          "example_ja": "公園を散歩しよう。"
        },
        {
          "en": "playground",
          "ja": "遊び場",
          "level": 1,
          "emoji": "🛝",
          "example_en": "Kids love this playground.",
          "example_ja": "子供たちこの遊び場大好き。"
        },
        {
          "en": "convenience store",
          "ja": "コンビニ",
          "level": 1,
          "emoji": "🏪",
          "example_en": "Let's stop at the convenience store.",
          "example_ja": "コンビニ寄って行こう。"
        },
        {
          "en": "supermarket",
          "ja": "スーパー",
          "level": 1,
          "emoji": "🛒",
          "example_en": "I need to go to the supermarket.",
          "example_ja": "スーパー行かないと。"
        },
        {
          "en": "shopping mall",
          "ja": "ショッピングモール",
          "level": 1,
          "emoji": "🛍️",
          "example_en": "The shopping mall is crowded.",
          "example_ja": "モール混んでる。"
        },
        {
          "en": "restaurant",
          "ja": "レストラン",
          "level": 1,
          "emoji": "🍽️",
          "example_en": "Let's try that new restaurant.",
          "example_ja": "あの新しいレストラン行こう。"
        },
        {
          "en": "cafe",
          "ja": "カフェ",
          "level": 1,
          "emoji": "☕",
          "example_en": "Meet me at the cafe.",
          "example_ja": "カフェで会おう。"
        },
        {
          "en": "bakery",
          "ja": "パン屋",
          "level": 1,
          "emoji": "🥖",
          "example_en": "The bakery smells amazing.",
          "example_ja": "パン屋いい匂い。"
        },
        {
          "en": "gas station",
          "ja": "ガソリンスタンド",
          "level": 1,
          "emoji": "⛽",
          "example_en": "Stop at the gas station.",
          "example_ja": "ガソリンスタンドに寄って。"
        },
        {
          "en": "police station",
          "ja": "警察署",
          "level": 1,
          "emoji": "🚓",
          "example_en": "Report it to the police station.",
          "example_ja": "警察署に届け出て。"
        },
        {
          "en": "fire station",
          "ja": "消防署",
          "level": 1,
          "emoji": "🚒",
          "example_en": "There's a fire station nearby.",
          "example_ja": "近くに消防署がある。"
        },
        {
          "en": "city hall",
          "ja": "市役所",
          "level": 1,
          "emoji": "🏛️",
          "example_en": "I need to go to city hall.",
          "example_ja": "市役所に行かないと。"
        },
        {
          "en": "alley",
          "ja": "路地",
          "level": 2,
          "emoji": "🏘️",
          "example_en": "Walk down the alley.",
          "example_ja": "路地を進んで。"
        },
        {
          "en": "block",
          "ja": "街区",
          "level": 1,
          "emoji": "🏙️",
          "example_en": "Walk two blocks east.",
          "example_ja": "2ブロック東に歩いて。"
        },
        {
          "en": "avenue",
          "ja": "大通り",
          "level": 1,
          "emoji": "🛣️",
          "example_en": "It's on Fifth Avenue.",
          "example_ja": "5番街にある。"
        },
        {
          "en": "bridge",
          "ja": "橋",
          "level": 1,
          "emoji": "🌉",
          "example_en": "Cross the bridge.",
          "example_ja": "橋を渡って。"
        },
        {
          "en": "tunnel",
          "ja": "トンネル",
          "level": 1,
          "emoji": "🚇",
          "example_en": "Drive through the tunnel.",
          "example_ja": "トンネルを通って。"
        },
        {
          "en": "skyscraper",
          "ja": "高層ビル",
          "level": 2,
          "emoji": "🏢",
          "example_en": "What a tall skyscraper.",
          "example_ja": "なんて高い高層ビル。"
        },
        {
          "en": "stadium",
          "ja": "競技場",
          "level": 1,
          "emoji": "🏟️",
          "example_en": "The stadium holds 60,000.",
          "example_ja": "競技場は6万人収容。"
        },
        {
          "en": "theater",
          "ja": "劇場",
          "level": 1,
          "emoji": "🎭",
          "example_en": "Meet me at the theater.",
          "example_ja": "劇場で待ち合わせ。"
        },
        {
          "en": "cinema",
          "ja": "映画館",
          "level": 1,
          "emoji": "🎬",
          "example_en": "The cinema is sold out.",
          "example_ja": "映画館満席。"
        },
        {
          "en": "church",
          "ja": "教会",
          "level": 1,
          "emoji": "⛪",
          "example_en": "The church is historic.",
          "example_ja": "歴史ある教会。"
        },
        {
          "en": "temple",
          "ja": "寺院",
          "level": 1,
          "emoji": "🛕",
          "example_en": "Visit the temple.",
          "example_ja": "寺院を訪ねて。"
        },
        {
          "en": "shrine",
          "ja": "神社",
          "level": 1,
          "emoji": "⛩️",
          "example_en": "The shrine is beautiful.",
          "example_ja": "神社が美しい。"
        },
        {
          "en": "school",
          "ja": "学校",
          "level": 1,
          "emoji": "🏫",
          "example_en": "School starts at 8.",
          "example_ja": "学校は8時開始。"
        },
        {
          "en": "university",
          "ja": "大学",
          "level": 1,
          "emoji": "🎓",
          "example_en": "She goes to university.",
          "example_ja": "彼女は大学生。"
        },
        {
          "en": "factory",
          "ja": "工場",
          "level": 1,
          "emoji": "🏭",
          "example_en": "The factory closed last year.",
          "example_ja": "工場は去年閉鎖した。"
        },
        {
          "en": "warehouse",
          "ja": "倉庫",
          "level": 2,
          "emoji": "🏭",
          "example_en": "Stored in the warehouse.",
          "example_ja": "倉庫に保管されてる。"
        },
        {
          "en": "harbor",
          "ja": "港",
          "level": 2,
          "emoji": "⚓",
          "example_en": "Ships come into the harbor.",
          "example_ja": "船が港に入ってくる。"
        },
        {
          "en": "fountain",
          "ja": "噴水",
          "level": 2,
          "emoji": "⛲",
          "example_en": "Meet by the fountain.",
          "example_ja": "噴水のそばで会おう。"
        },
        {
          "en": "statue",
          "ja": "彫像",
          "level": 1,
          "emoji": "🗽",
          "example_en": "The statue is famous.",
          "example_ja": "その彫像は有名。"
        }
      ]
    },
    {
      "id": "transport",
      "name": "交通・乗り物",
      "name_en": "Transportation",
      "icon": "🚗",
      "color": "#3F7DC1",
      "words": [
        {
          "en": "car",
          "ja": "車",
          "level": 1,
          "emoji": "🚗",
          "example_en": "I need to wash my car.",
          "example_ja": "車を洗わないと。"
        },
        {
          "en": "bus",
          "ja": "バス",
          "level": 1,
          "emoji": "🚌",
          "example_en": "I missed the last bus.",
          "example_ja": "最終バスを逃した。"
        },
        {
          "en": "train",
          "ja": "電車",
          "level": 1,
          "emoji": "🚆",
          "example_en": "The train is delayed.",
          "example_ja": "電車が遅れてる。"
        },
        {
          "en": "subway",
          "ja": "地下鉄",
          "level": 1,
          "emoji": "🚇",
          "example_en": "Take the subway, it's faster.",
          "example_ja": "地下鉄が早いよ。"
        },
        {
          "en": "taxi",
          "ja": "タクシー",
          "level": 1,
          "emoji": "🚕",
          "example_en": "Let's take a taxi.",
          "example_ja": "タクシーに乗ろう。"
        },
        {
          "en": "bicycle",
          "ja": "自転車",
          "level": 1,
          "emoji": "🚲",
          "example_en": "I ride my bicycle to work.",
          "example_ja": "自転車通勤してる。"
        },
        {
          "en": "motorcycle",
          "ja": "オートバイ",
          "level": 1,
          "emoji": "🏍️",
          "example_en": "He has a new motorcycle.",
          "example_ja": "彼、新しいバイク買った。"
        },
        {
          "en": "scooter",
          "ja": "スクーター",
          "level": 2,
          "emoji": "🛵",
          "example_en": "I rented a scooter for the day.",
          "example_ja": "1日スクーターを借りた。"
        },
        {
          "en": "truck",
          "ja": "トラック",
          "level": 1,
          "emoji": "🚚",
          "example_en": "A truck is blocking the road.",
          "example_ja": "トラックが道を塞いでる。"
        },
        {
          "en": "van",
          "ja": "バン",
          "level": 1,
          "emoji": "🚐",
          "example_en": "We rented a van for the trip.",
          "example_ja": "旅行用にバンを借りた。"
        },
        {
          "en": "airplane",
          "ja": "飛行機",
          "level": 1,
          "emoji": "✈️",
          "example_en": "The airplane is delayed.",
          "example_ja": "飛行機が遅れてる。"
        },
        {
          "en": "helicopter",
          "ja": "ヘリコプター",
          "level": 2,
          "emoji": "🚁",
          "example_en": "I've never been on a helicopter.",
          "example_ja": "ヘリに乗ったことない。"
        },
        {
          "en": "boat",
          "ja": "ボート",
          "level": 1,
          "emoji": "⛵",
          "example_en": "Let's rent a boat.",
          "example_ja": "ボート借りよう。"
        },
        {
          "en": "ship",
          "ja": "船",
          "level": 1,
          "emoji": "🚢",
          "example_en": "The ship is leaving the port.",
          "example_ja": "船が出港する。"
        },
        {
          "en": "ferry",
          "ja": "フェリー",
          "level": 2,
          "emoji": "⛴️",
          "example_en": "We took the ferry to the island.",
          "example_ja": "フェリーで島に渡った。"
        },
        {
          "en": "ticket",
          "ja": "切符",
          "level": 1,
          "emoji": "🎫",
          "example_en": "I lost my ticket.",
          "example_ja": "切符なくした。"
        },
        {
          "en": "platform",
          "ja": "ホーム",
          "level": 2,
          "emoji": "🚉",
          "example_en": "Wait on platform 3.",
          "example_ja": "3番ホームで待って。"
        },
        {
          "en": "passenger",
          "ja": "乗客",
          "level": 2,
          "emoji": "🧑",
          "example_en": "All passengers must board now.",
          "example_ja": "全乗客は今すぐ搭乗してください。"
        },
        {
          "en": "driver",
          "ja": "運転手",
          "level": 1,
          "emoji": "🚖",
          "example_en": "The driver was very friendly.",
          "example_ja": "運転手さん、すごく親切だった。"
        },
        {
          "en": "seat belt",
          "ja": "シートベルト",
          "level": 1,
          "emoji": "🚗",
          "example_en": "Fasten your seat belt.",
          "example_ja": "シートベルト締めて。"
        },
        {
          "en": "highway",
          "ja": "高速道路",
          "level": 1,
          "emoji": "🛣️",
          "example_en": "Take the highway, it's faster.",
          "example_ja": "高速で行こう、早いから。"
        },
        {
          "en": "traffic jam",
          "ja": "渋滞",
          "level": 1,
          "emoji": "🚙",
          "example_en": "We're stuck in a traffic jam.",
          "example_ja": "渋滞にハマった。"
        },
        {
          "en": "rush hour",
          "ja": "ラッシュアワー",
          "level": 1,
          "emoji": "⏰",
          "example_en": "Avoid driving during rush hour.",
          "example_ja": "ラッシュ時の運転は避けて。"
        },
        {
          "en": "gas",
          "ja": "ガソリン",
          "level": 1,
          "emoji": "⛽",
          "example_en": "We're running out of gas.",
          "example_ja": "ガス欠寸前。"
        },
        {
          "en": "tire",
          "ja": "タイヤ",
          "level": 1,
          "emoji": "🛞",
          "example_en": "I have a flat tire.",
          "example_ja": "パンクした。"
        },
        {
          "en": "fare",
          "ja": "運賃",
          "level": 1,
          "emoji": "💰",
          "example_en": "How much is the fare?",
          "example_ja": "運賃いくら?"
        },
        {
          "en": "schedule",
          "ja": "時刻表・予定",
          "level": 1,
          "emoji": "📅",
          "example_en": "Check the train schedule.",
          "example_ja": "電車の時刻表を確認して。"
        },
        {
          "en": "transfer",
          "ja": "乗り換え",
          "level": 1,
          "emoji": "🔄",
          "example_en": "Transfer at the next station.",
          "example_ja": "次の駅で乗り換えて。"
        },
        {
          "en": "delay",
          "ja": "遅延",
          "level": 1,
          "emoji": "⏰",
          "example_en": "There's a 20-minute delay.",
          "example_ja": "20分の遅延。"
        },
        {
          "en": "cancel",
          "ja": "キャンセル",
          "level": 1,
          "emoji": "❌",
          "example_en": "The flight was cancelled.",
          "example_ja": "フライトキャンセルになった。"
        },
        {
          "en": "luggage",
          "ja": "荷物",
          "level": 1,
          "emoji": "🧳",
          "example_en": "Pack your luggage.",
          "example_ja": "荷物を詰めて。"
        },
        {
          "en": "suitcase",
          "ja": "スーツケース",
          "level": 1,
          "emoji": "🧳",
          "example_en": "I bought a new suitcase.",
          "example_ja": "新しいスーツケース買った。"
        },
        {
          "en": "backpack",
          "ja": "リュック",
          "level": 1,
          "emoji": "🎒",
          "example_en": "Take only your backpack.",
          "example_ja": "リュックだけ持って。"
        },
        {
          "en": "boarding pass",
          "ja": "搭乗券",
          "level": 2,
          "emoji": "🎫",
          "example_en": "Show your boarding pass.",
          "example_ja": "搭乗券を見せて。"
        },
        {
          "en": "passport",
          "ja": "パスポート",
          "level": 1,
          "emoji": "📕",
          "example_en": "Don't forget your passport.",
          "example_ja": "パスポート忘れないで。"
        },
        {
          "en": "departure",
          "ja": "出発",
          "level": 1,
          "emoji": "🛫",
          "example_en": "Departure is at 9 AM.",
          "example_ja": "出発は朝9時。"
        },
        {
          "en": "arrival",
          "ja": "到着",
          "level": 1,
          "emoji": "🛬",
          "example_en": "Arrival time is 6 PM.",
          "example_ja": "到着時刻は午後6時。"
        },
        {
          "en": "destination",
          "ja": "目的地",
          "level": 1,
          "emoji": "🎯",
          "example_en": "We've reached our destination.",
          "example_ja": "目的地に着いた。"
        },
        {
          "en": "route",
          "ja": "経路",
          "level": 1,
          "emoji": "🗺️",
          "example_en": "Take the scenic route.",
          "example_ja": "景色の良い経路で行こう。"
        },
        {
          "en": "lane",
          "ja": "車線",
          "level": 2,
          "emoji": "🛣️",
          "example_en": "Stay in your lane.",
          "example_ja": "車線をキープして。"
        }
      ]
    },
    {
      "id": "work",
      "name": "仕事・ビジネス",
      "name_en": "Work & Business",
      "icon": "💼",
      "color": "#4A6B7F",
      "words": [
        {
          "en": "meeting",
          "ja": "会議",
          "level": 1,
          "emoji": "👥",
          "example_en": "I have a meeting at 2.",
          "example_ja": "2時から会議。"
        },
        {
          "en": "deadline",
          "ja": "締切",
          "level": 1,
          "emoji": "⏰",
          "example_en": "The deadline is tomorrow.",
          "example_ja": "明日が締切。"
        },
        {
          "en": "schedule",
          "ja": "予定",
          "level": 1,
          "emoji": "📅",
          "example_en": "Let me check my schedule.",
          "example_ja": "予定確認させて。"
        },
        {
          "en": "appointment",
          "ja": "予約・アポ",
          "level": 1,
          "emoji": "🗓️",
          "example_en": "I have a doctor's appointment.",
          "example_ja": "病院の予約がある。"
        },
        {
          "en": "client",
          "ja": "顧客",
          "level": 1,
          "emoji": "🤝",
          "example_en": "I'm meeting a client today.",
          "example_ja": "今日クライアントと会う。"
        },
        {
          "en": "customer",
          "ja": "お客さん",
          "level": 1,
          "emoji": "🛍️",
          "example_en": "The customer is always right.",
          "example_ja": "お客様は神様。"
        },
        {
          "en": "colleague",
          "ja": "同僚",
          "level": 1,
          "emoji": "👥",
          "example_en": "She's my colleague.",
          "example_ja": "彼女は同僚。"
        },
        {
          "en": "boss",
          "ja": "上司",
          "level": 1,
          "emoji": "👔",
          "example_en": "My boss is on vacation.",
          "example_ja": "上司は休暇中。"
        },
        {
          "en": "employee",
          "ja": "従業員",
          "level": 1,
          "emoji": "🧑‍💼",
          "example_en": "We have 10 employees.",
          "example_ja": "従業員は10人。"
        },
        {
          "en": "manager",
          "ja": "マネージャー",
          "level": 1,
          "emoji": "👔",
          "example_en": "Speak to the manager.",
          "example_ja": "マネージャーに話して。"
        },
        {
          "en": "salary",
          "ja": "給料",
          "level": 1,
          "emoji": "💰",
          "example_en": "She got a salary raise.",
          "example_ja": "彼女、昇給した。"
        },
        {
          "en": "income",
          "ja": "収入",
          "level": 1,
          "emoji": "💵",
          "example_en": "What's your monthly income?",
          "example_ja": "月収いくら?"
        },
        {
          "en": "tax",
          "ja": "税金",
          "level": 1,
          "emoji": "🧾",
          "example_en": "I need to file my taxes.",
          "example_ja": "税金の申告しないと。"
        },
        {
          "en": "budget",
          "ja": "予算",
          "level": 1,
          "emoji": "📊",
          "example_en": "We're over budget.",
          "example_ja": "予算オーバー。"
        },
        {
          "en": "expense",
          "ja": "経費",
          "level": 2,
          "emoji": "💸",
          "example_en": "Cut down on expenses.",
          "example_ja": "経費を削減して。"
        },
        {
          "en": "invoice",
          "ja": "請求書",
          "level": 2,
          "emoji": "🧾",
          "example_en": "Please send the invoice.",
          "example_ja": "請求書送ってください。"
        },
        {
          "en": "receipt",
          "ja": "領収書",
          "level": 1,
          "emoji": "🧾",
          "example_en": "Keep the receipt.",
          "example_ja": "領収書取っておいて。"
        },
        {
          "en": "contract",
          "ja": "契約",
          "level": 1,
          "emoji": "📄",
          "example_en": "Sign the contract here.",
          "example_ja": "ここに契約サインして。"
        },
        {
          "en": "proposal",
          "ja": "提案",
          "level": 2,
          "emoji": "📋",
          "example_en": "I'll send the proposal tomorrow.",
          "example_ja": "明日提案書を送ります。"
        },
        {
          "en": "presentation",
          "ja": "プレゼン",
          "level": 1,
          "emoji": "📊",
          "example_en": "Great presentation today.",
          "example_ja": "今日のプレゼン良かった。"
        },
        {
          "en": "report",
          "ja": "レポート",
          "level": 1,
          "emoji": "📑",
          "example_en": "The report is due Friday.",
          "example_ja": "レポートは金曜日締切。"
        },
        {
          "en": "project",
          "ja": "プロジェクト",
          "level": 1,
          "emoji": "📂",
          "example_en": "This project is challenging.",
          "example_ja": "このプロジェクトはチャレンジング。"
        },
        {
          "en": "task",
          "ja": "タスク",
          "level": 1,
          "emoji": "✅",
          "example_en": "I have many tasks today.",
          "example_ja": "今日タスク多い。"
        },
        {
          "en": "email",
          "ja": "メール",
          "level": 1,
          "emoji": "📧",
          "example_en": "I'll send you an email.",
          "example_ja": "メール送るね。"
        },
        {
          "en": "phone call",
          "ja": "電話",
          "level": 1,
          "emoji": "📞",
          "example_en": "I have a phone call now.",
          "example_ja": "今から電話。"
        },
        {
          "en": "overtime",
          "ja": "残業",
          "level": 2,
          "emoji": "🌙",
          "example_en": "I'm working overtime tonight.",
          "example_ja": "今夜残業。"
        },
        {
          "en": "vacation",
          "ja": "休暇",
          "level": 1,
          "emoji": "🏖️",
          "example_en": "I'm on vacation next week.",
          "example_ja": "来週休暇。"
        },
        {
          "en": "promotion",
          "ja": "昇進",
          "level": 2,
          "emoji": "📈",
          "example_en": "She got a promotion.",
          "example_ja": "彼女、昇進した。"
        },
        {
          "en": "interview",
          "ja": "面接",
          "level": 1,
          "emoji": "🤝",
          "example_en": "I have an interview tomorrow.",
          "example_ja": "明日面接。"
        },
        {
          "en": "resume",
          "ja": "履歴書",
          "level": 1,
          "emoji": "📄",
          "example_en": "Update your resume.",
          "example_ja": "履歴書を更新して。"
        },
        {
          "en": "department",
          "ja": "部署",
          "level": 1,
          "emoji": "🏢",
          "example_en": "Which department are you in?",
          "example_ja": "どこの部署?"
        },
        {
          "en": "headquarters",
          "ja": "本社",
          "level": 2,
          "emoji": "🏢",
          "example_en": "Headquarters is in Tokyo.",
          "example_ja": "本社は東京。"
        },
        {
          "en": "branch",
          "ja": "支店",
          "level": 1,
          "emoji": "🏪",
          "example_en": "We have a branch in Osaka.",
          "example_ja": "大阪に支店がある。"
        },
        {
          "en": "industry",
          "ja": "業界",
          "level": 1,
          "emoji": "🏭",
          "example_en": "The tech industry is growing.",
          "example_ja": "IT業界は成長してる。"
        },
        {
          "en": "company",
          "ja": "会社",
          "level": 1,
          "emoji": "🏢",
          "example_en": "I work for a small company.",
          "example_ja": "小さい会社で働いてる。"
        },
        {
          "en": "corporation",
          "ja": "法人",
          "level": 2,
          "emoji": "🏢",
          "example_en": "A multinational corporation.",
          "example_ja": "多国籍企業。"
        },
        {
          "en": "startup",
          "ja": "スタートアップ",
          "level": 2,
          "emoji": "🚀",
          "example_en": "She founded a startup.",
          "example_ja": "彼女はスタートアップを起業した。"
        },
        {
          "en": "freelancer",
          "ja": "フリーランス",
          "level": 2,
          "emoji": "💻",
          "example_en": "I work as a freelancer.",
          "example_ja": "フリーランスで働いてる。"
        },
        {
          "en": "negotiate",
          "ja": "交渉する",
          "level": 2,
          "emoji": "🤝",
          "example_en": "We need to negotiate the price.",
          "example_ja": "価格を交渉しないと。"
        },
        {
          "en": "approve",
          "ja": "承認する",
          "level": 1,
          "emoji": "✅",
          "example_en": "The boss approved the plan.",
          "example_ja": "上司が計画を承認した。"
        },
        {
          "en": "reject",
          "ja": "却下する",
          "level": 2,
          "emoji": "❌",
          "example_en": "They rejected the proposal.",
          "example_ja": "提案は却下された。"
        },
        {
          "en": "submit",
          "ja": "提出する",
          "level": 1,
          "emoji": "📤",
          "example_en": "Submit the report by Friday.",
          "example_ja": "金曜までにレポートを提出。"
        },
        {
          "en": "review",
          "ja": "見直す・評価",
          "level": 1,
          "emoji": "👀",
          "example_en": "Please review the document.",
          "example_ja": "書類を確認して。"
        },
        {
          "en": "feedback",
          "ja": "フィードバック",
          "level": 1,
          "emoji": "💬",
          "example_en": "Thanks for the feedback.",
          "example_ja": "フィードバックありがとう。"
        },
        {
          "en": "negotiation",
          "ja": "交渉",
          "level": 2,
          "emoji": "🤝",
          "example_en": "Negotiations are ongoing.",
          "example_ja": "交渉が続いてる。"
        },
        {
          "en": "agreement",
          "ja": "合意",
          "level": 1,
          "emoji": "🤝",
          "example_en": "We reached an agreement.",
          "example_ja": "合意に達した。"
        },
        {
          "en": "strategy",
          "ja": "戦略",
          "level": 1,
          "emoji": "♟️",
          "example_en": "We need a new strategy.",
          "example_ja": "新戦略が必要。"
        },
        {
          "en": "goal",
          "ja": "目標",
          "level": 1,
          "emoji": "🎯",
          "example_en": "Set clear goals.",
          "example_ja": "明確な目標を設定して。"
        },
        {
          "en": "achievement",
          "ja": "達成",
          "level": 1,
          "emoji": "🏆",
          "example_en": "It's a great achievement.",
          "example_ja": "素晴らしい達成。"
        }
      ]
    },
    {
      "id": "animals",
      "name": "動物・自然界",
      "name_en": "Animals & Nature",
      "icon": "🦊",
      "color": "#7B6F4A",
      "words": [
        {
          "en": "dog",
          "ja": "犬",
          "level": 1,
          "emoji": "🐕",
          "example_en": "I want to adopt a dog.",
          "example_ja": "犬を飼いたい。"
        },
        {
          "en": "cat",
          "ja": "猫",
          "level": 1,
          "emoji": "🐈",
          "example_en": "My cat is sleeping.",
          "example_ja": "猫が寝てる。"
        },
        {
          "en": "rabbit",
          "ja": "うさぎ",
          "level": 1,
          "emoji": "🐰",
          "example_en": "Rabbits eat carrots.",
          "example_ja": "うさぎはにんじんを食べる。"
        },
        {
          "en": "hamster",
          "ja": "ハムスター",
          "level": 1,
          "emoji": "🐹",
          "example_en": "Hamsters are nocturnal.",
          "example_ja": "ハムスターは夜行性。"
        },
        {
          "en": "horse",
          "ja": "馬",
          "level": 1,
          "emoji": "🐴",
          "example_en": "She rides horses.",
          "example_ja": "彼女は乗馬する。"
        },
        {
          "en": "cow",
          "ja": "牛",
          "level": 1,
          "emoji": "🐄",
          "example_en": "Cows give milk.",
          "example_ja": "牛は牛乳を出す。"
        },
        {
          "en": "pig",
          "ja": "豚",
          "level": 1,
          "emoji": "🐖",
          "example_en": "Pigs are smart animals.",
          "example_ja": "豚は賢い動物。"
        },
        {
          "en": "sheep",
          "ja": "羊",
          "level": 1,
          "emoji": "🐑",
          "example_en": "Sheep are gentle.",
          "example_ja": "羊は穏やか。"
        },
        {
          "en": "goat",
          "ja": "やぎ",
          "level": 1,
          "emoji": "🐐",
          "example_en": "Goats can climb cliffs.",
          "example_ja": "やぎは崖を登れる。"
        },
        {
          "en": "chicken",
          "ja": "鶏",
          "level": 1,
          "emoji": "🐔",
          "example_en": "We keep chickens.",
          "example_ja": "鶏を飼ってる。"
        },
        {
          "en": "duck",
          "ja": "アヒル",
          "level": 1,
          "emoji": "🦆",
          "example_en": "Ducks swim in the pond.",
          "example_ja": "アヒルが池で泳いでる。"
        },
        {
          "en": "lion",
          "ja": "ライオン",
          "level": 1,
          "emoji": "🦁",
          "example_en": "Lions live in Africa.",
          "example_ja": "ライオンはアフリカに生息。"
        },
        {
          "en": "tiger",
          "ja": "虎",
          "level": 1,
          "emoji": "🐅",
          "example_en": "Tigers are endangered.",
          "example_ja": "虎は絶滅危惧種。"
        },
        {
          "en": "bear",
          "ja": "熊",
          "level": 1,
          "emoji": "🐻",
          "example_en": "Bears hibernate in winter.",
          "example_ja": "熊は冬眠する。"
        },
        {
          "en": "wolf",
          "ja": "狼",
          "level": 1,
          "emoji": "🐺",
          "example_en": "Wolves hunt in packs.",
          "example_ja": "狼は群れで狩る。"
        },
        {
          "en": "fox",
          "ja": "狐",
          "level": 1,
          "emoji": "🦊",
          "example_en": "A fox crossed the road.",
          "example_ja": "狐が道を横切った。"
        },
        {
          "en": "deer",
          "ja": "鹿",
          "level": 1,
          "emoji": "🦌",
          "example_en": "Deer are common in Nara.",
          "example_ja": "奈良では鹿が普通にいる。"
        },
        {
          "en": "monkey",
          "ja": "猿",
          "level": 1,
          "emoji": "🐒",
          "example_en": "Monkeys are playful.",
          "example_ja": "猿は遊び好き。"
        },
        {
          "en": "elephant",
          "ja": "象",
          "level": 1,
          "emoji": "🐘",
          "example_en": "Elephants have great memory.",
          "example_ja": "象は記憶力が良い。"
        },
        {
          "en": "giraffe",
          "ja": "キリン",
          "level": 1,
          "emoji": "🦒",
          "example_en": "Giraffes have long necks.",
          "example_ja": "キリンは首が長い。"
        },
        {
          "en": "kangaroo",
          "ja": "カンガルー",
          "level": 1,
          "emoji": "🦘",
          "example_en": "Kangaroos hop fast.",
          "example_ja": "カンガルーは速く跳ねる。"
        },
        {
          "en": "bird",
          "ja": "鳥",
          "level": 1,
          "emoji": "🐦",
          "example_en": "Birds are singing.",
          "example_ja": "鳥が鳴いてる。"
        },
        {
          "en": "owl",
          "ja": "フクロウ",
          "level": 1,
          "emoji": "🦉",
          "example_en": "Owls are nocturnal.",
          "example_ja": "フクロウは夜行性。"
        },
        {
          "en": "eagle",
          "ja": "鷲",
          "level": 1,
          "emoji": "🦅",
          "example_en": "Eagles soar high.",
          "example_ja": "鷲は高く舞う。"
        },
        {
          "en": "fish",
          "ja": "魚",
          "level": 1,
          "emoji": "🐟",
          "example_en": "I caught a fish.",
          "example_ja": "魚を釣った。"
        },
        {
          "en": "shark",
          "ja": "サメ",
          "level": 1,
          "emoji": "🦈",
          "example_en": "Sharks have many teeth.",
          "example_ja": "サメは歯が多い。"
        },
        {
          "en": "whale",
          "ja": "クジラ",
          "level": 1,
          "emoji": "🐋",
          "example_en": "Whales are mammals.",
          "example_ja": "クジラは哺乳類。"
        },
        {
          "en": "dolphin",
          "ja": "イルカ",
          "level": 1,
          "emoji": "🐬",
          "example_en": "Dolphins are intelligent.",
          "example_ja": "イルカは賢い。"
        },
        {
          "en": "turtle",
          "ja": "亀",
          "level": 1,
          "emoji": "🐢",
          "example_en": "Turtles live long.",
          "example_ja": "亀は長生き。"
        },
        {
          "en": "snake",
          "ja": "蛇",
          "level": 1,
          "emoji": "🐍",
          "example_en": "Snakes shed their skin.",
          "example_ja": "蛇は脱皮する。"
        },
        {
          "en": "frog",
          "ja": "カエル",
          "level": 1,
          "emoji": "🐸",
          "example_en": "Frogs croak at night.",
          "example_ja": "カエルは夜に鳴く。"
        },
        {
          "en": "butterfly",
          "ja": "蝶",
          "level": 1,
          "emoji": "🦋",
          "example_en": "Butterflies are beautiful.",
          "example_ja": "蝶は美しい。"
        },
        {
          "en": "bee",
          "ja": "蜂",
          "level": 1,
          "emoji": "🐝",
          "example_en": "Bees make honey.",
          "example_ja": "蜂は蜜を作る。"
        },
        {
          "en": "spider",
          "ja": "クモ",
          "level": 1,
          "emoji": "🕷️",
          "example_en": "Spiders spin webs.",
          "example_ja": "クモは巣を張る。"
        },
        {
          "en": "ant",
          "ja": "アリ",
          "level": 1,
          "emoji": "🐜",
          "example_en": "Ants work in groups.",
          "example_ja": "アリは集団で働く。"
        },
        {
          "en": "tree",
          "ja": "木",
          "level": 1,
          "emoji": "🌳",
          "example_en": "The tree is old.",
          "example_ja": "古い木。"
        },
        {
          "en": "flower",
          "ja": "花",
          "level": 1,
          "emoji": "🌸",
          "example_en": "Flowers are blooming.",
          "example_ja": "花が咲いてる。"
        },
        {
          "en": "leaf",
          "ja": "葉",
          "level": 1,
          "emoji": "🍃",
          "example_en": "Autumn leaves are red.",
          "example_ja": "秋の葉は赤い。"
        },
        {
          "en": "branch",
          "ja": "枝",
          "level": 1,
          "emoji": "🌿",
          "example_en": "A branch fell.",
          "example_ja": "枝が落ちた。"
        },
        {
          "en": "root",
          "ja": "根",
          "level": 1,
          "emoji": "🌱",
          "example_en": "Tree roots run deep.",
          "example_ja": "木の根は深い。"
        },
        {
          "en": "grass",
          "ja": "草",
          "level": 1,
          "emoji": "🌱",
          "example_en": "Cut the grass.",
          "example_ja": "草を刈って。"
        },
        {
          "en": "seed",
          "ja": "種",
          "level": 1,
          "emoji": "🌰",
          "example_en": "Plant the seeds.",
          "example_ja": "種をまいて。"
        }
      ]
    },
    {
      "id": "hobbies",
      "name": "趣味・娯楽",
      "name_en": "Hobbies & Leisure",
      "icon": "🎨",
      "color": "#A8528B",
      "words": [
        {
          "en": "hobby",
          "ja": "趣味",
          "level": 1,
          "emoji": "🎨",
          "example_en": "What's your hobby?",
          "example_ja": "趣味は何?"
        },
        {
          "en": "reading",
          "ja": "読書",
          "level": 1,
          "emoji": "📖",
          "example_en": "I love reading novels.",
          "example_ja": "小説を読むのが好き。"
        },
        {
          "en": "writing",
          "ja": "書くこと",
          "level": 1,
          "emoji": "✍️",
          "example_en": "Writing helps me think.",
          "example_ja": "書くと考えがまとまる。"
        },
        {
          "en": "drawing",
          "ja": "絵を描くこと",
          "level": 1,
          "emoji": "🎨",
          "example_en": "Drawing relaxes me.",
          "example_ja": "絵を描くとリラックスする。"
        },
        {
          "en": "painting",
          "ja": "ペイント・絵画",
          "level": 1,
          "emoji": "🖼️",
          "example_en": "She enjoys painting.",
          "example_ja": "彼女は絵を描くのが好き。"
        },
        {
          "en": "photography",
          "ja": "写真撮影",
          "level": 1,
          "emoji": "📷",
          "example_en": "Photography is my passion.",
          "example_ja": "写真は私の情熱。"
        },
        {
          "en": "cooking",
          "ja": "料理",
          "level": 1,
          "emoji": "👨‍🍳",
          "example_en": "Cooking is creative.",
          "example_ja": "料理はクリエイティブ。"
        },
        {
          "en": "baking",
          "ja": "お菓子作り",
          "level": 1,
          "emoji": "🧁",
          "example_en": "I enjoy baking on weekends.",
          "example_ja": "週末はお菓子作りを楽しむ。"
        },
        {
          "en": "gardening",
          "ja": "ガーデニング",
          "level": 1,
          "emoji": "🌷",
          "example_en": "Gardening is therapeutic.",
          "example_ja": "ガーデニングは癒される。"
        },
        {
          "en": "knitting",
          "ja": "編み物",
          "level": 2,
          "emoji": "🧶",
          "example_en": "She's knitting a scarf.",
          "example_ja": "彼女はマフラーを編んでる。"
        },
        {
          "en": "sewing",
          "ja": "裁縫",
          "level": 2,
          "emoji": "🪡",
          "example_en": "I'm sewing a dress.",
          "example_ja": "ワンピースを縫ってる。"
        },
        {
          "en": "yoga",
          "ja": "ヨガ",
          "level": 1,
          "emoji": "🧘",
          "example_en": "Yoga keeps me calm.",
          "example_ja": "ヨガで落ち着く。"
        },
        {
          "en": "meditation",
          "ja": "瞑想",
          "level": 1,
          "emoji": "🧘",
          "example_en": "Meditation is helpful.",
          "example_ja": "瞑想は役立つ。"
        },
        {
          "en": "running",
          "ja": "ランニング",
          "level": 1,
          "emoji": "🏃",
          "example_en": "I go running every morning.",
          "example_ja": "毎朝ランニング。"
        },
        {
          "en": "cycling",
          "ja": "サイクリング",
          "level": 1,
          "emoji": "🚴",
          "example_en": "Cycling is great exercise.",
          "example_ja": "サイクリングはいい運動。"
        },
        {
          "en": "swimming",
          "ja": "水泳",
          "level": 1,
          "emoji": "🏊",
          "example_en": "Swimming is full-body exercise.",
          "example_ja": "水泳は全身運動。"
        },
        {
          "en": "hiking",
          "ja": "ハイキング",
          "level": 1,
          "emoji": "🥾",
          "example_en": "We went hiking last weekend.",
          "example_ja": "先週末ハイキングに行った。"
        },
        {
          "en": "camping",
          "ja": "キャンプ",
          "level": 1,
          "emoji": "⛺",
          "example_en": "Let's go camping.",
          "example_ja": "キャンプ行こう。"
        },
        {
          "en": "fishing",
          "ja": "釣り",
          "level": 1,
          "emoji": "🎣",
          "example_en": "Fishing is relaxing.",
          "example_ja": "釣りはリラックスできる。"
        },
        {
          "en": "movie",
          "ja": "映画",
          "level": 1,
          "emoji": "🎬",
          "example_en": "What movie should we watch?",
          "example_ja": "何の映画見る?"
        },
        {
          "en": "music",
          "ja": "音楽",
          "level": 1,
          "emoji": "🎵",
          "example_en": "I love jazz music.",
          "example_ja": "ジャズが好き。"
        },
        {
          "en": "concert",
          "ja": "コンサート",
          "level": 1,
          "emoji": "🎤",
          "example_en": "The concert was amazing.",
          "example_ja": "コンサート最高だった。"
        },
        {
          "en": "instrument",
          "ja": "楽器",
          "level": 1,
          "emoji": "🎸",
          "example_en": "I play three instruments.",
          "example_ja": "楽器を3つ弾ける。"
        },
        {
          "en": "guitar",
          "ja": "ギター",
          "level": 1,
          "emoji": "🎸",
          "example_en": "I'm learning guitar.",
          "example_ja": "ギター練習中。"
        },
        {
          "en": "piano",
          "ja": "ピアノ",
          "level": 1,
          "emoji": "🎹",
          "example_en": "She plays the piano.",
          "example_ja": "彼女はピアノを弾く。"
        },
        {
          "en": "puzzle",
          "ja": "パズル",
          "level": 1,
          "emoji": "🧩",
          "example_en": "I love jigsaw puzzles.",
          "example_ja": "ジグソーパズル好き。"
        },
        {
          "en": "game",
          "ja": "ゲーム",
          "level": 1,
          "emoji": "🎮",
          "example_en": "Let's play a board game.",
          "example_ja": "ボードゲームしよう。"
        },
        {
          "en": "collection",
          "ja": "コレクション",
          "level": 2,
          "emoji": "📦",
          "example_en": "He has a stamp collection.",
          "example_ja": "彼は切手のコレクションがある。"
        },
        {
          "en": "craft",
          "ja": "工芸・手作り",
          "level": 2,
          "emoji": "🪡",
          "example_en": "I enjoy arts and crafts.",
          "example_ja": "工芸が好き。"
        },
        {
          "en": "dance",
          "ja": "ダンス",
          "level": 1,
          "emoji": "💃",
          "example_en": "Let's go dancing.",
          "example_ja": "踊りに行こう。"
        },
        {
          "en": "karaoke",
          "ja": "カラオケ",
          "level": 1,
          "emoji": "🎤",
          "example_en": "Karaoke night is fun.",
          "example_ja": "カラオケの夜は楽しい。"
        },
        {
          "en": "travel",
          "ja": "旅行",
          "level": 1,
          "emoji": "✈️",
          "example_en": "I love to travel.",
          "example_ja": "旅行が大好き。"
        }
      ]
    },
    {
      "id": "travel",
      "name": "旅行・ホテル",
      "name_en": "Travel & Hotel",
      "icon": "🧳",
      "color": "#3F8FA8",
      "words": [
        {
          "en": "reservation",
          "ja": "予約",
          "level": 1,
          "emoji": "📋",
          "example_en": "I have a reservation.",
          "example_ja": "予約があります。"
        },
        {
          "en": "booking",
          "ja": "予約",
          "level": 1,
          "emoji": "📅",
          "example_en": "Confirm the booking.",
          "example_ja": "予約を確認して。"
        },
        {
          "en": "check-in",
          "ja": "チェックイン",
          "level": 1,
          "emoji": "🏨",
          "example_en": "What time is check-in?",
          "example_ja": "チェックインは何時?"
        },
        {
          "en": "check-out",
          "ja": "チェックアウト",
          "level": 1,
          "emoji": "🚪",
          "example_en": "Check-out is at 11.",
          "example_ja": "チェックアウトは11時。"
        },
        {
          "en": "lobby",
          "ja": "ロビー",
          "level": 1,
          "emoji": "🏨",
          "example_en": "Meet me in the lobby.",
          "example_ja": "ロビーで会おう。"
        },
        {
          "en": "reception",
          "ja": "受付",
          "level": 1,
          "emoji": "💼",
          "example_en": "Ask at reception.",
          "example_ja": "受付で聞いて。"
        },
        {
          "en": "concierge",
          "ja": "コンシェルジュ",
          "level": 2,
          "emoji": "🛎️",
          "example_en": "The concierge can help.",
          "example_ja": "コンシェルジュが手伝ってくれる。"
        },
        {
          "en": "suite",
          "ja": "スイート",
          "level": 2,
          "emoji": "🛏️",
          "example_en": "We booked a suite.",
          "example_ja": "スイートを予約した。"
        },
        {
          "en": "room service",
          "ja": "ルームサービス",
          "level": 1,
          "emoji": "🍽️",
          "example_en": "Order room service.",
          "example_ja": "ルームサービスを頼もう。"
        },
        {
          "en": "vacancy",
          "ja": "空室",
          "level": 2,
          "emoji": "🏨",
          "example_en": "Do you have any vacancies?",
          "example_ja": "空室ありますか?"
        },
        {
          "en": "amenities",
          "ja": "設備・アメニティ",
          "level": 2,
          "emoji": "🛁",
          "example_en": "The hotel has great amenities.",
          "example_ja": "ホテルの設備が充実。"
        },
        {
          "en": "tour",
          "ja": "ツアー",
          "level": 1,
          "emoji": "🗺️",
          "example_en": "Take a guided tour.",
          "example_ja": "ガイドツアーに参加して。"
        },
        {
          "en": "guide",
          "ja": "ガイド",
          "level": 1,
          "emoji": "🗺️",
          "example_en": "Our guide is knowledgeable.",
          "example_ja": "ガイドさんが詳しい。"
        },
        {
          "en": "tourist",
          "ja": "観光客",
          "level": 1,
          "emoji": "📸",
          "example_en": "Tourists visit in summer.",
          "example_ja": "夏に観光客が来る。"
        },
        {
          "en": "souvenir",
          "ja": "お土産",
          "level": 1,
          "emoji": "🎁",
          "example_en": "Buy souvenirs at the airport.",
          "example_ja": "空港でお土産を買って。"
        },
        {
          "en": "itinerary",
          "ja": "旅程",
          "level": 2,
          "emoji": "📋",
          "example_en": "Send me the itinerary.",
          "example_ja": "旅程を送って。"
        },
        {
          "en": "currency",
          "ja": "通貨",
          "level": 1,
          "emoji": "💱",
          "example_en": "Exchange your currency.",
          "example_ja": "通貨を両替して。"
        },
        {
          "en": "exchange rate",
          "ja": "為替レート",
          "level": 2,
          "emoji": "💱",
          "example_en": "Check the exchange rate.",
          "example_ja": "為替レートを確認。"
        },
        {
          "en": "passport control",
          "ja": "出入国審査",
          "level": 2,
          "emoji": "🛂",
          "example_en": "Wait at passport control.",
          "example_ja": "出入国審査で待って。"
        },
        {
          "en": "customs",
          "ja": "税関",
          "level": 1,
          "emoji": "🛃",
          "example_en": "Declare items at customs.",
          "example_ja": "税関で申告して。"
        },
        {
          "en": "visa",
          "ja": "ビザ",
          "level": 1,
          "emoji": "📄",
          "example_en": "Apply for a visa.",
          "example_ja": "ビザを申請して。"
        },
        {
          "en": "domestic",
          "ja": "国内の",
          "level": 2,
          "emoji": "🏠",
          "example_en": "It's a domestic flight.",
          "example_ja": "国内線です。"
        },
        {
          "en": "international",
          "ja": "国際の",
          "level": 1,
          "emoji": "🌍",
          "example_en": "International flights are at terminal 2.",
          "example_ja": "国際線は第2ターミナル。"
        },
        {
          "en": "round trip",
          "ja": "往復",
          "level": 2,
          "emoji": "🔄",
          "example_en": "Book a round trip ticket.",
          "example_ja": "往復券を予約して。"
        },
        {
          "en": "one way",
          "ja": "片道",
          "level": 2,
          "emoji": "➡️",
          "example_en": "I need a one way ticket.",
          "example_ja": "片道券が必要。"
        },
        {
          "en": "delay",
          "ja": "遅延",
          "level": 1,
          "emoji": "⏰",
          "example_en": "The flight is delayed.",
          "example_ja": "フライトが遅れてる。"
        },
        {
          "en": "layover",
          "ja": "乗り継ぎ",
          "level": 2,
          "emoji": "🔄",
          "example_en": "We have a long layover.",
          "example_ja": "長い乗り継ぎがある。"
        },
        {
          "en": "overnight",
          "ja": "一泊",
          "level": 2,
          "emoji": "🌙",
          "example_en": "We stayed overnight.",
          "example_ja": "一泊した。"
        },
        {
          "en": "destination",
          "ja": "目的地",
          "level": 1,
          "emoji": "📍",
          "example_en": "What's your destination?",
          "example_ja": "目的地は?"
        },
        {
          "en": "travel agent",
          "ja": "旅行代理店",
          "level": 2,
          "emoji": "🧳",
          "example_en": "Ask a travel agent.",
          "example_ja": "旅行代理店に聞いて。"
        }
      ]
    },
    {
      "id": "restaurant",
      "name": "レストラン・外食",
      "name_en": "Restaurant & Dining",
      "icon": "🍽️",
      "color": "#B85B3F",
      "words": [
        {
          "en": "menu",
          "ja": "メニュー",
          "level": 1,
          "emoji": "📋",
          "example_en": "Can I see the menu?",
          "example_ja": "メニュー見せて。"
        },
        {
          "en": "order",
          "ja": "注文",
          "level": 1,
          "emoji": "📝",
          "example_en": "Are you ready to order?",
          "example_ja": "ご注文よろしいですか?"
        },
        {
          "en": "appetizer",
          "ja": "前菜",
          "level": 2,
          "emoji": "🥗",
          "example_en": "Let's start with appetizers.",
          "example_ja": "前菜から始めよう。"
        },
        {
          "en": "main course",
          "ja": "メイン料理",
          "level": 1,
          "emoji": "🍝",
          "example_en": "What's for the main course?",
          "example_ja": "メインは何?"
        },
        {
          "en": "side dish",
          "ja": "副菜",
          "level": 2,
          "emoji": "🥗",
          "example_en": "Choose a side dish.",
          "example_ja": "副菜を選んで。"
        },
        {
          "en": "beverage",
          "ja": "飲み物",
          "level": 2,
          "emoji": "🥤",
          "example_en": "What beverages do you have?",
          "example_ja": "飲み物は何があります?"
        },
        {
          "en": "specialty",
          "ja": "特別料理",
          "level": 2,
          "emoji": "⭐",
          "example_en": "What's your specialty?",
          "example_ja": "特別料理は何?"
        },
        {
          "en": "buffet",
          "ja": "ビュッフェ",
          "level": 1,
          "emoji": "🍽️",
          "example_en": "It's an all-you-can-eat buffet.",
          "example_ja": "食べ放題ビュッフェ。"
        },
        {
          "en": "vegetarian",
          "ja": "ベジタリアン",
          "level": 1,
          "emoji": "🥗",
          "example_en": "Do you have vegetarian options?",
          "example_ja": "ベジタリアン用ある?"
        },
        {
          "en": "vegan",
          "ja": "ビーガン",
          "level": 1,
          "emoji": "🌱",
          "example_en": "I'm vegan.",
          "example_ja": "私はビーガンです。"
        },
        {
          "en": "allergy",
          "ja": "アレルギー",
          "level": 1,
          "emoji": "🚫",
          "example_en": "I have a nut allergy.",
          "example_ja": "ナッツアレルギーがある。"
        },
        {
          "en": "spicy",
          "ja": "辛い",
          "level": 1,
          "emoji": "🌶️",
          "example_en": "Is this spicy?",
          "example_ja": "これ辛い?"
        },
        {
          "en": "mild",
          "ja": "辛くない・マイルド",
          "level": 2,
          "emoji": "😋",
          "example_en": "Mild flavor, please.",
          "example_ja": "マイルドな味でお願い。"
        },
        {
          "en": "rare",
          "ja": "レア",
          "level": 2,
          "emoji": "🥩",
          "example_en": "I'd like my steak rare.",
          "example_ja": "ステーキはレアで。"
        },
        {
          "en": "medium",
          "ja": "ミディアム",
          "level": 1,
          "emoji": "🥩",
          "example_en": "Medium, please.",
          "example_ja": "ミディアムで。"
        },
        {
          "en": "well done",
          "ja": "ウェルダン",
          "level": 2,
          "emoji": "🥩",
          "example_en": "Well done, please.",
          "example_ja": "ウェルダンで。"
        },
        {
          "en": "tip",
          "ja": "チップ",
          "level": 1,
          "emoji": "💵",
          "example_en": "Leave a 15% tip.",
          "example_ja": "15%のチップを置いて。"
        },
        {
          "en": "bill",
          "ja": "勘定・請求書",
          "level": 1,
          "emoji": "🧾",
          "example_en": "Can I have the bill?",
          "example_ja": "お会計お願いします。"
        },
        {
          "en": "waiter",
          "ja": "ウェイター",
          "level": 1,
          "emoji": "👨‍🍳",
          "example_en": "The waiter is friendly.",
          "example_ja": "ウェイターが親切。"
        },
        {
          "en": "waitress",
          "ja": "ウェイトレス",
          "level": 1,
          "emoji": "👩‍🍳",
          "example_en": "The waitress took our order.",
          "example_ja": "ウェイトレスが注文を取った。"
        },
        {
          "en": "chef",
          "ja": "シェフ",
          "level": 1,
          "emoji": "👨‍🍳",
          "example_en": "The chef is famous.",
          "example_ja": "シェフは有名。"
        },
        {
          "en": "kitchen",
          "ja": "厨房",
          "level": 1,
          "emoji": "🍳",
          "example_en": "The kitchen is busy.",
          "example_ja": "厨房は忙しい。"
        },
        {
          "en": "table for two",
          "ja": "二人用テーブル",
          "level": 1,
          "emoji": "🪑",
          "example_en": "Table for two, please.",
          "example_ja": "二人用テーブルでお願い。"
        },
        {
          "en": "takeout",
          "ja": "持ち帰り",
          "level": 1,
          "emoji": "🥡",
          "example_en": "I'd like takeout.",
          "example_ja": "持ち帰りで。"
        },
        {
          "en": "delivery",
          "ja": "配達",
          "level": 1,
          "emoji": "🛵",
          "example_en": "Order delivery tonight.",
          "example_ja": "今晩は配達を頼もう。"
        },
        {
          "en": "reservation",
          "ja": "予約",
          "level": 1,
          "emoji": "📅",
          "example_en": "Make a reservation.",
          "example_ja": "予約して。"
        },
        {
          "en": "drink",
          "ja": "飲み物",
          "level": 1,
          "emoji": "🥤",
          "example_en": "What would you like to drink?",
          "example_ja": "飲み物は何にする?"
        },
        {
          "en": "refill",
          "ja": "おかわり",
          "level": 2,
          "emoji": "☕",
          "example_en": "Free refills on coffee.",
          "example_ja": "コーヒーおかわり自由。"
        },
        {
          "en": "discount",
          "ja": "割引",
          "level": 1,
          "emoji": "💸",
          "example_en": "Is there a lunch discount?",
          "example_ja": "ランチ割引ある?"
        },
        {
          "en": "complaint",
          "ja": "苦情",
          "level": 2,
          "emoji": "😤",
          "example_en": "I have a complaint.",
          "example_ja": "苦情があります。"
        }
      ]
    },
    {
      "id": "money",
      "name": "お金・銀行",
      "name_en": "Money & Banking",
      "icon": "💰",
      "color": "#5A8C4F",
      "words": [
        {
          "en": "cash",
          "ja": "現金",
          "level": 1,
          "emoji": "💵",
          "example_en": "Pay in cash.",
          "example_ja": "現金で払う。"
        },
        {
          "en": "credit card",
          "ja": "クレジットカード",
          "level": 1,
          "emoji": "💳",
          "example_en": "Use my credit card.",
          "example_ja": "クレカ使って。"
        },
        {
          "en": "debit card",
          "ja": "デビットカード",
          "level": 1,
          "emoji": "💳",
          "example_en": "Debit card, please.",
          "example_ja": "デビットでお願い。"
        },
        {
          "en": "account",
          "ja": "口座",
          "level": 1,
          "emoji": "🏦",
          "example_en": "Open a bank account.",
          "example_ja": "口座を開設して。"
        },
        {
          "en": "savings",
          "ja": "貯金",
          "level": 1,
          "emoji": "💰",
          "example_en": "I'm saving for a car.",
          "example_ja": "車のために貯金してる。"
        },
        {
          "en": "loan",
          "ja": "ローン",
          "level": 1,
          "emoji": "💸",
          "example_en": "Apply for a loan.",
          "example_ja": "ローンを申し込む。"
        },
        {
          "en": "mortgage",
          "ja": "住宅ローン",
          "level": 2,
          "emoji": "🏠",
          "example_en": "Pay the mortgage.",
          "example_ja": "住宅ローンを払う。"
        },
        {
          "en": "interest",
          "ja": "利息・関心",
          "level": 1,
          "emoji": "📈",
          "example_en": "Low interest rate.",
          "example_ja": "低金利。"
        },
        {
          "en": "investment",
          "ja": "投資",
          "level": 1,
          "emoji": "📊",
          "example_en": "It's a good investment.",
          "example_ja": "良い投資。"
        },
        {
          "en": "stock",
          "ja": "株",
          "level": 1,
          "emoji": "📉",
          "example_en": "Stock prices rose.",
          "example_ja": "株価が上昇。"
        },
        {
          "en": "bond",
          "ja": "債券",
          "level": 2,
          "emoji": "📜",
          "example_en": "Government bonds are safe.",
          "example_ja": "国債は安全。"
        },
        {
          "en": "deposit",
          "ja": "預金・頭金",
          "level": 1,
          "emoji": "💰",
          "example_en": "Make a deposit.",
          "example_ja": "預金して。"
        },
        {
          "en": "withdraw",
          "ja": "引き出す",
          "level": 1,
          "emoji": "🏧",
          "example_en": "Withdraw cash from ATM.",
          "example_ja": "ATMで現金を引き出す。"
        },
        {
          "en": "transfer",
          "ja": "送金",
          "level": 1,
          "emoji": "💸",
          "example_en": "Transfer money online.",
          "example_ja": "オンラインで送金。"
        },
        {
          "en": "balance",
          "ja": "残高",
          "level": 1,
          "emoji": "📊",
          "example_en": "Check your balance.",
          "example_ja": "残高を確認して。"
        },
        {
          "en": "ATM",
          "ja": "ATM",
          "level": 1,
          "emoji": "🏧",
          "example_en": "Find an ATM nearby.",
          "example_ja": "近くのATMを探して。"
        },
        {
          "en": "cashier",
          "ja": "レジ係",
          "level": 1,
          "emoji": "💁",
          "example_en": "Pay at the cashier.",
          "example_ja": "レジで支払い。"
        },
        {
          "en": "change",
          "ja": "おつり",
          "level": 1,
          "emoji": "🪙",
          "example_en": "Keep the change.",
          "example_ja": "おつりはとっておいて。"
        },
        {
          "en": "coin",
          "ja": "硬貨",
          "level": 1,
          "emoji": "🪙",
          "example_en": "I have some coins.",
          "example_ja": "小銭がある。"
        },
        {
          "en": "bill",
          "ja": "紙幣・請求書",
          "level": 1,
          "emoji": "💵",
          "example_en": "Pay the electricity bill.",
          "example_ja": "電気代を払う。"
        },
        {
          "en": "wage",
          "ja": "賃金",
          "level": 2,
          "emoji": "💵",
          "example_en": "Minimum wage went up.",
          "example_ja": "最低賃金が上がった。"
        },
        {
          "en": "bonus",
          "ja": "ボーナス",
          "level": 1,
          "emoji": "🎁",
          "example_en": "I got a bonus.",
          "example_ja": "ボーナスもらった。"
        },
        {
          "en": "refund",
          "ja": "返金",
          "level": 1,
          "emoji": "💵",
          "example_en": "I want a refund.",
          "example_ja": "返金してほしい。"
        },
        {
          "en": "fee",
          "ja": "手数料",
          "level": 1,
          "emoji": "💲",
          "example_en": "There's a service fee.",
          "example_ja": "手数料がある。"
        },
        {
          "en": "expensive",
          "ja": "高い",
          "level": 1,
          "emoji": "💎",
          "example_en": "That's too expensive.",
          "example_ja": "それは高すぎる。"
        },
        {
          "en": "cheap",
          "ja": "安い",
          "level": 1,
          "emoji": "💰",
          "example_en": "It's surprisingly cheap.",
          "example_ja": "意外と安い。"
        },
        {
          "en": "afford",
          "ja": "余裕がある",
          "level": 1,
          "emoji": "💵",
          "example_en": "I can't afford it.",
          "example_ja": "余裕がない。"
        },
        {
          "en": "budget",
          "ja": "予算",
          "level": 1,
          "emoji": "📊",
          "example_en": "Stick to the budget.",
          "example_ja": "予算を守って。"
        },
        {
          "en": "debt",
          "ja": "借金",
          "level": 1,
          "emoji": "💸",
          "example_en": "Pay off the debt.",
          "example_ja": "借金を返済する。"
        },
        {
          "en": "wealthy",
          "ja": "裕福",
          "level": 1,
          "emoji": "💰",
          "example_en": "She's wealthy.",
          "example_ja": "彼女は裕福。"
        },
        {
          "en": "broke",
          "ja": "金欠",
          "level": 2,
          "emoji": "😩",
          "example_en": "I'm broke this month.",
          "example_ja": "今月金欠。"
        }
      ]
    },
    {
      "id": "tech",
      "name": "IT・テクノロジー",
      "name_en": "IT & Technology",
      "icon": "💻",
      "color": "#4F6B8C",
      "words": [
        {
          "en": "computer",
          "ja": "コンピューター",
          "level": 1,
          "emoji": "💻",
          "example_en": "My computer is slow.",
          "example_ja": "PC遅い。"
        },
        {
          "en": "laptop",
          "ja": "ノートPC",
          "level": 1,
          "emoji": "💻",
          "example_en": "I bought a new laptop.",
          "example_ja": "新しいノートPC買った。"
        },
        {
          "en": "smartphone",
          "ja": "スマートフォン",
          "level": 1,
          "emoji": "📱",
          "example_en": "Check your smartphone.",
          "example_ja": "スマホ確認して。"
        },
        {
          "en": "tablet",
          "ja": "タブレット",
          "level": 1,
          "emoji": "📱",
          "example_en": "Read on the tablet.",
          "example_ja": "タブレットで読んで。"
        },
        {
          "en": "screen",
          "ja": "画面",
          "level": 1,
          "emoji": "🖥️",
          "example_en": "Clean the screen.",
          "example_ja": "画面を拭いて。"
        },
        {
          "en": "keyboard",
          "ja": "キーボード",
          "level": 1,
          "emoji": "⌨️",
          "example_en": "Spilled coffee on my keyboard.",
          "example_ja": "キーボードにコーヒーこぼした。"
        },
        {
          "en": "mouse",
          "ja": "マウス",
          "level": 1,
          "emoji": "🖱️",
          "example_en": "The mouse stopped working.",
          "example_ja": "マウスが動かない。"
        },
        {
          "en": "headphones",
          "ja": "ヘッドホン",
          "level": 1,
          "emoji": "🎧",
          "example_en": "Wear your headphones.",
          "example_ja": "ヘッドホンつけて。"
        },
        {
          "en": "charger",
          "ja": "充電器",
          "level": 1,
          "emoji": "🔌",
          "example_en": "Where's my charger?",
          "example_ja": "充電器どこ?"
        },
        {
          "en": "battery",
          "ja": "バッテリー",
          "level": 1,
          "emoji": "🔋",
          "example_en": "Battery is low.",
          "example_ja": "バッテリー少ない。"
        },
        {
          "en": "wifi",
          "ja": "Wi-Fi",
          "level": 1,
          "emoji": "📶",
          "example_en": "What's the wifi password?",
          "example_ja": "Wi-Fiパスワードは?"
        },
        {
          "en": "internet",
          "ja": "インターネット",
          "level": 1,
          "emoji": "🌐",
          "example_en": "The internet is down.",
          "example_ja": "ネットがダウンしてる。"
        },
        {
          "en": "website",
          "ja": "ウェブサイト",
          "level": 1,
          "emoji": "🌐",
          "example_en": "Visit our website.",
          "example_ja": "ウチのサイト見て。"
        },
        {
          "en": "app",
          "ja": "アプリ",
          "level": 1,
          "emoji": "📱",
          "example_en": "Download the app.",
          "example_ja": "アプリをダウンロード。"
        },
        {
          "en": "download",
          "ja": "ダウンロード",
          "level": 1,
          "emoji": "⬇️",
          "example_en": "Download is complete.",
          "example_ja": "ダウンロード完了。"
        },
        {
          "en": "upload",
          "ja": "アップロード",
          "level": 1,
          "emoji": "⬆️",
          "example_en": "Upload the file.",
          "example_ja": "ファイルをアップロード。"
        },
        {
          "en": "password",
          "ja": "パスワード",
          "level": 1,
          "emoji": "🔑",
          "example_en": "Reset your password.",
          "example_ja": "パスワード再設定して。"
        },
        {
          "en": "username",
          "ja": "ユーザー名",
          "level": 1,
          "emoji": "👤",
          "example_en": "Enter your username.",
          "example_ja": "ユーザー名入れて。"
        },
        {
          "en": "log in",
          "ja": "ログイン",
          "level": 1,
          "emoji": "🔓",
          "example_en": "Log in to your account.",
          "example_ja": "アカウントにログイン。"
        },
        {
          "en": "log out",
          "ja": "ログアウト",
          "level": 1,
          "emoji": "🚪",
          "example_en": "Don't forget to log out.",
          "example_ja": "ログアウト忘れないで。"
        },
        {
          "en": "search engine",
          "ja": "検索エンジン",
          "level": 2,
          "emoji": "🔍",
          "example_en": "Use a search engine.",
          "example_ja": "検索エンジン使って。"
        },
        {
          "en": "browser",
          "ja": "ブラウザ",
          "level": 1,
          "emoji": "🌐",
          "example_en": "Update your browser.",
          "example_ja": "ブラウザを更新。"
        },
        {
          "en": "software",
          "ja": "ソフトウェア",
          "level": 1,
          "emoji": "💿",
          "example_en": "Install the software.",
          "example_ja": "ソフトをインストール。"
        },
        {
          "en": "hardware",
          "ja": "ハードウェア",
          "level": 1,
          "emoji": "🔧",
          "example_en": "Hardware needs repair.",
          "example_ja": "ハードウェアの修理が必要。"
        },
        {
          "en": "update",
          "ja": "更新",
          "level": 1,
          "emoji": "🔄",
          "example_en": "An update is available.",
          "example_ja": "更新があります。"
        },
        {
          "en": "backup",
          "ja": "バックアップ",
          "level": 1,
          "emoji": "💾",
          "example_en": "Make a backup.",
          "example_ja": "バックアップを取って。"
        },
        {
          "en": "delete",
          "ja": "削除",
          "level": 1,
          "emoji": "🗑️",
          "example_en": "Delete the file.",
          "example_ja": "ファイルを削除。"
        },
        {
          "en": "save",
          "ja": "保存",
          "level": 1,
          "emoji": "💾",
          "example_en": "Save your work often.",
          "example_ja": "作業をよく保存して。"
        },
        {
          "en": "screenshot",
          "ja": "スクリーンショット",
          "level": 1,
          "emoji": "📸",
          "example_en": "Send me a screenshot.",
          "example_ja": "スクショ送って。"
        },
        {
          "en": "cloud",
          "ja": "クラウド",
          "level": 1,
          "emoji": "☁️",
          "example_en": "Saved to the cloud.",
          "example_ja": "クラウドに保存した。"
        },
        {
          "en": "AI",
          "ja": "人工知能",
          "level": 1,
          "emoji": "🤖",
          "example_en": "AI is everywhere now.",
          "example_ja": "AIは今や至る所にある。"
        },
        {
          "en": "data",
          "ja": "データ",
          "level": 1,
          "emoji": "📊",
          "example_en": "Collect more data.",
          "example_ja": "もっとデータを集めて。"
        }
      ]
    },
    {
      "id": "shopping",
      "name": "買い物",
      "name_en": "Shopping",
      "icon": "🛒",
      "color": "#C77B6F",
      "words": [
        {
          "en": "store",
          "ja": "店",
          "level": 1,
          "emoji": "🏪",
          "example_en": "The store opens at 10.",
          "example_ja": "店は10時開店。"
        },
        {
          "en": "shopping cart",
          "ja": "ショッピングカート",
          "level": 1,
          "emoji": "🛒",
          "example_en": "Get a shopping cart.",
          "example_ja": "カートを取って。"
        },
        {
          "en": "basket",
          "ja": "かご",
          "level": 1,
          "emoji": "🧺",
          "example_en": "Just a basket is enough.",
          "example_ja": "かごで十分。"
        },
        {
          "en": "aisle",
          "ja": "通路",
          "level": 2,
          "emoji": "🛒",
          "example_en": "It's in aisle 5.",
          "example_ja": "5番通路にある。"
        },
        {
          "en": "checkout",
          "ja": "レジ",
          "level": 1,
          "emoji": "💳",
          "example_en": "Long line at checkout.",
          "example_ja": "レジが長い列。"
        },
        {
          "en": "price",
          "ja": "値段",
          "level": 1,
          "emoji": "💲",
          "example_en": "What's the price?",
          "example_ja": "値段は?"
        },
        {
          "en": "tag",
          "ja": "値札",
          "level": 1,
          "emoji": "🏷️",
          "example_en": "Check the price tag.",
          "example_ja": "値札見て。"
        },
        {
          "en": "sale",
          "ja": "セール",
          "level": 1,
          "emoji": "🛍️",
          "example_en": "It's on sale.",
          "example_ja": "セール中。"
        },
        {
          "en": "discount",
          "ja": "割引",
          "level": 1,
          "emoji": "💸",
          "example_en": "Get a 20% discount.",
          "example_ja": "20%割引。"
        },
        {
          "en": "coupon",
          "ja": "クーポン",
          "level": 1,
          "emoji": "🎫",
          "example_en": "Use a coupon.",
          "example_ja": "クーポン使って。"
        },
        {
          "en": "size",
          "ja": "サイズ",
          "level": 1,
          "emoji": "📏",
          "example_en": "What size is this?",
          "example_ja": "これサイズは?"
        },
        {
          "en": "color",
          "ja": "色",
          "level": 1,
          "emoji": "🎨",
          "example_en": "What colors do you have?",
          "example_ja": "色は何があります?"
        },
        {
          "en": "brand",
          "ja": "ブランド",
          "level": 1,
          "emoji": "🏷️",
          "example_en": "What brand is this?",
          "example_ja": "ブランドは?"
        },
        {
          "en": "quality",
          "ja": "品質",
          "level": 1,
          "emoji": "⭐",
          "example_en": "The quality is good.",
          "example_ja": "品質が良い。"
        },
        {
          "en": "fitting room",
          "ja": "試着室",
          "level": 2,
          "emoji": "🚪",
          "example_en": "Where's the fitting room?",
          "example_ja": "試着室はどこ?"
        },
        {
          "en": "try on",
          "ja": "試着する",
          "level": 1,
          "emoji": "👕",
          "example_en": "Can I try this on?",
          "example_ja": "試着していい?"
        },
        {
          "en": "return",
          "ja": "返品",
          "level": 1,
          "emoji": "🔄",
          "example_en": "I'd like to return this.",
          "example_ja": "返品したい。"
        },
        {
          "en": "exchange",
          "ja": "交換",
          "level": 1,
          "emoji": "🔄",
          "example_en": "Can I exchange this?",
          "example_ja": "交換できる?"
        },
        {
          "en": "receipt",
          "ja": "レシート",
          "level": 1,
          "emoji": "🧾",
          "example_en": "Keep the receipt.",
          "example_ja": "レシート取っておいて。"
        },
        {
          "en": "warranty",
          "ja": "保証",
          "level": 2,
          "emoji": "📋",
          "example_en": "Two-year warranty.",
          "example_ja": "2年保証。"
        },
        {
          "en": "in stock",
          "ja": "在庫あり",
          "level": 2,
          "emoji": "📦",
          "example_en": "Is this in stock?",
          "example_ja": "これ在庫ある?"
        },
        {
          "en": "out of stock",
          "ja": "在庫切れ",
          "level": 2,
          "emoji": "❌",
          "example_en": "It's out of stock.",
          "example_ja": "在庫切れ。"
        },
        {
          "en": "deliver",
          "ja": "配達する",
          "level": 1,
          "emoji": "📦",
          "example_en": "Can you deliver?",
          "example_ja": "配達できる?"
        },
        {
          "en": "shipping",
          "ja": "送料",
          "level": 1,
          "emoji": "📮",
          "example_en": "Free shipping over $50.",
          "example_ja": "$50以上で送料無料。"
        },
        {
          "en": "online shopping",
          "ja": "ネット通販",
          "level": 1,
          "emoji": "🛒",
          "example_en": "I prefer online shopping.",
          "example_ja": "ネット通販派。"
        },
        {
          "en": "review",
          "ja": "レビュー",
          "level": 1,
          "emoji": "⭐",
          "example_en": "Read the reviews.",
          "example_ja": "レビューを読んで。"
        },
        {
          "en": "rating",
          "ja": "評価",
          "level": 1,
          "emoji": "⭐",
          "example_en": "It has 5-star rating.",
          "example_ja": "星5評価。"
        },
        {
          "en": "customer",
          "ja": "顧客",
          "level": 1,
          "emoji": "🧑",
          "example_en": "The customer is happy.",
          "example_ja": "顧客が満足。"
        },
        {
          "en": "merchandise",
          "ja": "商品",
          "level": 2,
          "emoji": "📦",
          "example_en": "Quality merchandise.",
          "example_ja": "良質の商品。"
        },
        {
          "en": "purchase",
          "ja": "購入",
          "level": 1,
          "emoji": "💳",
          "example_en": "Make a purchase.",
          "example_ja": "購入する。"
        }
      ]
    },
    {
      "id": "verbs",
      "name": "重要動詞",
      "name_en": "Essential Verbs",
      "icon": "⚡",
      "color": "#8B5A8C",
      "words": [
        {
          "en": "achieve",
          "ja": "達成する",
          "level": 1,
          "emoji": "🏆",
          "example_en": "Achieve your goals.",
          "example_ja": "目標を達成する。"
        },
        {
          "en": "consider",
          "ja": "考慮する",
          "level": 1,
          "emoji": "🤔",
          "example_en": "Consider the options.",
          "example_ja": "選択肢を考えて。"
        },
        {
          "en": "decide",
          "ja": "決定する",
          "level": 1,
          "emoji": "✅",
          "example_en": "Decide quickly.",
          "example_ja": "早く決めて。"
        },
        {
          "en": "discover",
          "ja": "発見する",
          "level": 1,
          "emoji": "🔍",
          "example_en": "Discover something new.",
          "example_ja": "新しいものを発見。"
        },
        {
          "en": "develop",
          "ja": "開発する・発達する",
          "level": 1,
          "emoji": "🌱",
          "example_en": "Develop a new skill.",
          "example_ja": "新しいスキルを身につける。"
        },
        {
          "en": "explain",
          "ja": "説明する",
          "level": 1,
          "emoji": "💬",
          "example_en": "Explain the rules.",
          "example_ja": "ルールを説明して。"
        },
        {
          "en": "improve",
          "ja": "改善する",
          "level": 1,
          "emoji": "📈",
          "example_en": "Improve your English.",
          "example_ja": "英語を上達させて。"
        },
        {
          "en": "include",
          "ja": "含む",
          "level": 1,
          "emoji": "➕",
          "example_en": "Include everyone.",
          "example_ja": "全員を含めて。"
        },
        {
          "en": "increase",
          "ja": "増加する",
          "level": 1,
          "emoji": "📈",
          "example_en": "Sales increased.",
          "example_ja": "売上が増加。"
        },
        {
          "en": "decrease",
          "ja": "減少する",
          "level": 1,
          "emoji": "📉",
          "example_en": "Decrease the speed.",
          "example_ja": "速度を落として。"
        },
        {
          "en": "introduce",
          "ja": "紹介する",
          "level": 1,
          "emoji": "🤝",
          "example_en": "Let me introduce myself.",
          "example_ja": "自己紹介させて。"
        },
        {
          "en": "manage",
          "ja": "管理する",
          "level": 1,
          "emoji": "📊",
          "example_en": "Manage your time.",
          "example_ja": "時間を管理して。"
        },
        {
          "en": "mention",
          "ja": "言及する",
          "level": 2,
          "emoji": "💬",
          "example_en": "She mentioned it briefly.",
          "example_ja": "彼女は簡潔に言及した。"
        },
        {
          "en": "notice",
          "ja": "気づく",
          "level": 1,
          "emoji": "👀",
          "example_en": "Did you notice anything?",
          "example_ja": "何か気づいた?"
        },
        {
          "en": "offer",
          "ja": "提供する",
          "level": 1,
          "emoji": "🎁",
          "example_en": "They offered a discount.",
          "example_ja": "彼らは割引を提案した。"
        },
        {
          "en": "prepare",
          "ja": "準備する",
          "level": 1,
          "emoji": "📋",
          "example_en": "Prepare for the meeting.",
          "example_ja": "会議の準備をして。"
        },
        {
          "en": "prevent",
          "ja": "防ぐ",
          "level": 1,
          "emoji": "🛡️",
          "example_en": "Prevent accidents.",
          "example_ja": "事故を防ぐ。"
        },
        {
          "en": "provide",
          "ja": "提供する",
          "level": 1,
          "emoji": "📦",
          "example_en": "We provide free coffee.",
          "example_ja": "無料コーヒーを提供。"
        },
        {
          "en": "realize",
          "ja": "気づく・実現する",
          "level": 1,
          "emoji": "💡",
          "example_en": "I realized my mistake.",
          "example_ja": "自分のミスに気づいた。"
        },
        {
          "en": "recommend",
          "ja": "推薦する",
          "level": 1,
          "emoji": "👍",
          "example_en": "I recommend this book.",
          "example_ja": "この本おすすめ。"
        },
        {
          "en": "remind",
          "ja": "思い出させる",
          "level": 1,
          "emoji": "🔔",
          "example_en": "Remind me later.",
          "example_ja": "後で思い出させて。"
        },
        {
          "en": "require",
          "ja": "必要とする",
          "level": 1,
          "emoji": "📋",
          "example_en": "It requires patience.",
          "example_ja": "忍耐が必要。"
        },
        {
          "en": "suggest",
          "ja": "提案する",
          "level": 1,
          "emoji": "💡",
          "example_en": "I suggest we wait.",
          "example_ja": "待つことを提案する。"
        },
        {
          "en": "support",
          "ja": "支援する",
          "level": 1,
          "emoji": "🤝",
          "example_en": "I support your decision.",
          "example_ja": "あなたの決定を支持する。"
        },
        {
          "en": "respond",
          "ja": "応答する",
          "level": 1,
          "emoji": "💬",
          "example_en": "Respond to the email.",
          "example_ja": "メールに返信。"
        },
        {
          "en": "complain",
          "ja": "不満を言う",
          "level": 2,
          "emoji": "😤",
          "example_en": "Don't complain so much.",
          "example_ja": "あまり文句を言わないで。"
        },
        {
          "en": "deserve",
          "ja": "値する",
          "level": 2,
          "emoji": "🏆",
          "example_en": "You deserve a break.",
          "example_ja": "休憩する価値あるよ。"
        },
        {
          "en": "encourage",
          "ja": "励ます",
          "level": 2,
          "emoji": "💪",
          "example_en": "Encourage your team.",
          "example_ja": "チームを励まして。"
        },
        {
          "en": "establish",
          "ja": "確立する",
          "level": 2,
          "emoji": "🏛️",
          "example_en": "Establish a routine.",
          "example_ja": "ルーティンを確立する。"
        },
        {
          "en": "expand",
          "ja": "拡大する",
          "level": 2,
          "emoji": "📈",
          "example_en": "Expand the business.",
          "example_ja": "事業を拡大する。"
        },
        {
          "en": "involve",
          "ja": "関わる",
          "level": 1,
          "emoji": "🤝",
          "example_en": "It involves teamwork.",
          "example_ja": "チームワークが必要。"
        },
        {
          "en": "obtain",
          "ja": "得る・取得する",
          "level": 2,
          "emoji": "✋",
          "example_en": "Obtain a certificate.",
          "example_ja": "証明書を取得する。"
        },
        {
          "en": "perform",
          "ja": "行う・演じる",
          "level": 1,
          "emoji": "🎭",
          "example_en": "Perform well at work.",
          "example_ja": "仕事で良いパフォーマンスを。"
        },
        {
          "en": "remain",
          "ja": "とどまる",
          "level": 1,
          "emoji": "🪑",
          "example_en": "Please remain seated.",
          "example_ja": "座ったままで。"
        }
      ]
    },
    {
      "id": "adjectives",
      "name": "重要形容詞",
      "name_en": "Essential Adjectives",
      "icon": "✨",
      "color": "#B89A4F",
      "words": [
        {
          "en": "available",
          "ja": "利用可能",
          "level": 1,
          "emoji": "✅",
          "example_en": "Are you available tomorrow?",
          "example_ja": "明日空いてる?"
        },
        {
          "en": "necessary",
          "ja": "必要な",
          "level": 1,
          "emoji": "📌",
          "example_en": "It's necessary to attend.",
          "example_ja": "出席が必要。"
        },
        {
          "en": "essential",
          "ja": "不可欠な",
          "level": 1,
          "emoji": "🔑",
          "example_en": "Water is essential.",
          "example_ja": "水は不可欠。"
        },
        {
          "en": "important",
          "ja": "重要な",
          "level": 1,
          "emoji": "⭐",
          "example_en": "This is important.",
          "example_ja": "これ重要。"
        },
        {
          "en": "significant",
          "ja": "重大な",
          "level": 2,
          "emoji": "📍",
          "example_en": "A significant change.",
          "example_ja": "大きな変化。"
        },
        {
          "en": "obvious",
          "ja": "明らかな",
          "level": 1,
          "emoji": "👁️",
          "example_en": "It's obvious why.",
          "example_ja": "理由は明らか。"
        },
        {
          "en": "specific",
          "ja": "特定の",
          "level": 1,
          "emoji": "🎯",
          "example_en": "Be more specific.",
          "example_ja": "もっと具体的に。"
        },
        {
          "en": "particular",
          "ja": "特定の",
          "level": 1,
          "emoji": "📍",
          "example_en": "In this particular case.",
          "example_ja": "この特定のケースで。"
        },
        {
          "en": "various",
          "ja": "様々な",
          "level": 1,
          "emoji": "🌈",
          "example_en": "Various options exist.",
          "example_ja": "様々な選択肢がある。"
        },
        {
          "en": "similar",
          "ja": "似ている",
          "level": 1,
          "emoji": "👬",
          "example_en": "We have similar tastes.",
          "example_ja": "似た趣味。"
        },
        {
          "en": "different",
          "ja": "違う",
          "level": 1,
          "emoji": "🔄",
          "example_en": "Try a different approach.",
          "example_ja": "違うアプローチで。"
        },
        {
          "en": "common",
          "ja": "一般的な",
          "level": 1,
          "emoji": "🌐",
          "example_en": "It's a common mistake.",
          "example_ja": "よくあるミス。"
        },
        {
          "en": "rare",
          "ja": "珍しい",
          "level": 1,
          "emoji": "💎",
          "example_en": "Rare opportunity.",
          "example_ja": "珍しい機会。"
        },
        {
          "en": "unique",
          "ja": "独特な",
          "level": 1,
          "emoji": "✨",
          "example_en": "Each one is unique.",
          "example_ja": "それぞれ独特。"
        },
        {
          "en": "popular",
          "ja": "人気の",
          "level": 1,
          "emoji": "🔥",
          "example_en": "It's very popular.",
          "example_ja": "とても人気。"
        },
        {
          "en": "successful",
          "ja": "成功した",
          "level": 1,
          "emoji": "🏆",
          "example_en": "A successful business.",
          "example_ja": "成功したビジネス。"
        },
        {
          "en": "effective",
          "ja": "効果的な",
          "level": 1,
          "emoji": "✅",
          "example_en": "An effective method.",
          "example_ja": "効果的な方法。"
        },
        {
          "en": "efficient",
          "ja": "効率的な",
          "level": 1,
          "emoji": "⚡",
          "example_en": "Efficient work flow.",
          "example_ja": "効率的な作業の流れ。"
        },
        {
          "en": "convenient",
          "ja": "便利な",
          "level": 1,
          "emoji": "👍",
          "example_en": "Very convenient location.",
          "example_ja": "とても便利な場所。"
        },
        {
          "en": "comfortable",
          "ja": "快適な",
          "level": 1,
          "emoji": "🛋️",
          "example_en": "Make yourself comfortable.",
          "example_ja": "ゆっくりして。"
        },
        {
          "en": "uncomfortable",
          "ja": "不快な",
          "level": 1,
          "emoji": "😣",
          "example_en": "Uncomfortable silence.",
          "example_ja": "気まずい沈黙。"
        },
        {
          "en": "difficult",
          "ja": "難しい",
          "level": 1,
          "emoji": "🤔",
          "example_en": "It's difficult to say.",
          "example_ja": "言いにくい。"
        },
        {
          "en": "complicated",
          "ja": "複雑な",
          "level": 1,
          "emoji": "🌀",
          "example_en": "It's complicated.",
          "example_ja": "複雑なんだ。"
        },
        {
          "en": "simple",
          "ja": "簡単な",
          "level": 1,
          "emoji": "✨",
          "example_en": "Keep it simple.",
          "example_ja": "シンプルに。"
        },
        {
          "en": "clear",
          "ja": "明確な",
          "level": 1,
          "emoji": "🔍",
          "example_en": "Make it clear.",
          "example_ja": "明確にして。"
        },
        {
          "en": "appropriate",
          "ja": "適切な",
          "level": 2,
          "emoji": "✅",
          "example_en": "Appropriate behavior.",
          "example_ja": "適切な行動。"
        },
        {
          "en": "reasonable",
          "ja": "合理的な・手頃な",
          "level": 1,
          "emoji": "👍",
          "example_en": "Reasonable price.",
          "example_ja": "手頃な価格。"
        },
        {
          "en": "expensive",
          "ja": "高い",
          "level": 1,
          "emoji": "💎",
          "example_en": "Too expensive for me.",
          "example_ja": "私には高すぎ。"
        },
        {
          "en": "valuable",
          "ja": "価値ある",
          "level": 1,
          "emoji": "💎",
          "example_en": "Valuable advice.",
          "example_ja": "貴重なアドバイス。"
        },
        {
          "en": "dangerous",
          "ja": "危険な",
          "level": 1,
          "emoji": "⚠️",
          "example_en": "It's dangerous here.",
          "example_ja": "ここ危険。"
        },
        {
          "en": "safe",
          "ja": "安全な",
          "level": 1,
          "emoji": "🛡️",
          "example_en": "Stay safe.",
          "example_ja": "安全に。"
        },
        {
          "en": "wonderful",
          "ja": "素晴らしい",
          "level": 1,
          "emoji": "🌟",
          "example_en": "What a wonderful day.",
          "example_ja": "なんて素晴らしい日。"
        },
        {
          "en": "terrible",
          "ja": "ひどい",
          "level": 1,
          "emoji": "😱",
          "example_en": "What a terrible idea.",
          "example_ja": "なんてひどいアイデア。"
        }
      ]
    }
  ]
};
