const commons = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=1400";
const CHECKS = {
  true: "Ask who first posted it. No visible mistake does not prove a picture is real.",
  false: "Check the date and original publisher. A genuine photo can still carry a false story."
};
// id, file, category, difficulty, isAI, title, visual description, zoom focus, known fact
const item = ([id, file, category, difficulty, isAI, title, fallbackPrompt, zoomFocus, fact]) => ({
  id, file, category, difficulty, isAI, title, fallbackPrompt, zoomFocus,
  imageUrl: commons(file),
  sourceText: file + ", via Wikimedia Commons (author and license on the file page)",
  clues: [zoomFocus + ".", fact, CHECKS[isAI]]
});
const B = "Beginner", I = "Intermediate", M = "Master";
const P = "Portraits", E = "Everyday Scenes", N = "Nature", V = "News & Viral", S = "Scam Ads";

const GAME_ITEMS = [
  ["g1","Woman 1.jpg",P,I,true,"A new friend request","A woman's face","Look at hair edges, ears and teeth","This face was made with StyleGAN."],
  ["g2","Boy 1.jpg",S,M,true,"Grandma, please send money","A boy's face","Look at eyes, hairline and background","This face was made with StyleGAN."],
  ["g3","Midjourney - Young Boy.png",P,M,true,"A school portrait","A young boy","Look at skin texture and eyes","This was made with Midjourney."],
  ["g4","Mona Lisa by Midjourney AI.jpg",P,B,true,"A famous painting rediscovered","A painted portrait","Look at the hands and face","This is a Midjourney version of the painting."],
  ["g5","Elderly lady knitting behind a window (Copilot) 20250610 144143.png",S,I,true,"Nobody bought my knitting","A woman knitting","Look at fingers, needles and yarn","This was made with Copilot."],
  ["g6","Midjourney - Oldtimer.png",S,I,true,"Classic car, pay a deposit today","A vintage car","Look at badges, wheels and reflections","This was made with Midjourney."],
  ["g7","Fake excavation of a giant skeleton, MidJourney AI.png",V,B,true,"Giant human skeleton found","An excavation site","Look at the workers' hands and tools","This was made with Midjourney."],
  ["g8","Midjourney - Little Icebear.png",N,I,true,"Zoo welcomes baby bear","A polar bear cub","Look at fur, eyes and paws","This was made with Midjourney."],
  ["g9","AI tanuki Japanese text.jpg",E,B,true,"Look at this sign","A tanuki with lettering","Look closely at the lettering","This picture is AI-generated."],
  ["g10","Arctic Wolf in the Front of Shattered Cathedral (Recraft v3).webp",V,B,true,"Wolf seen at ruined cathedral","A wolf and a ruin","Look where the paws meet the ground","This was made with Recraft."],
  ["g11","Midjourney - Old Castle Panorama.png",E,I,true,"Our holiday view","An old castle","Follow the windows, towers and walls","This was made with Midjourney."],
  ["g12","Aldrin Apollo 11.jpg",V,B,false,"Astronaut on the Moon, 1969","An astronaut","Look at the visor reflection and footprints","A documented NASA photograph of Buzz Aldrin."],
  ["g13","The Earth seen from Apollo 17.jpg",V,I,false,"Earth, photographed this morning","Planet Earth","Look at the cloud detail, then question the date","The caption is false: this was taken in 1972."],
  ["g14","Apollo 11 bootprint.jpg",V,I,false,"A bootprint on the Moon","A bootprint","Look at the ridges in the soil","A documented NASA photograph from 1969."],
  ["g15","Apollo 11 Launch2.jpg",V,B,false,"Rocket launched yesterday","A rocket launch","Look at the smoke and tower, then question the date","The caption is false: this is the 1969 launch."],
  ["g16","Neil Armstrong, a little over an hour following Apollo 11 liftoff (48322500431).jpg",P,I,false,"An astronaut in his spacecraft","A man in a cabin","Look at the face and equipment","A documented NASA photograph of Neil Armstrong."],
  ["g17","Puffin (Fratercula arctica).jpg",N,I,false,"A puffin","A seabird","Look at the beak and feathers","Puffins naturally have bright beaks."],
  ["g18","Red Fox (52098529311).jpg",N,I,false,"A red fox","A fox","Look at whiskers and fur","A camera photograph of a red fox."],
  ["g19","African Bush Elephant.jpg",N,B,false,"An elephant in Tanzania","An elephant","Look at the skin creases and grass","Documented in Mikumi National Park."],
  ["g20","016a Desert-adapted elephant dust bathing in Damaraland Photo by Giles Laurent.jpg",V,M,false,"Elephant in a cloud of dust","An elephant and dust","Look at how the dust falls","A credited photograph by Giles Laurent."],
  ["g21","004 Chital in Keoladeo National Park Photo by Giles Laurent.jpg",N,I,false,"A spotted deer","A deer","Look at the spots and antlers","A credited photograph by Giles Laurent."],
  ["g22","Hopetoun falls.jpg",V,M,false,"Today's storm flooded our park","A waterfall","Look at the ferns and water, then check the place","The caption is false: an Australian waterfall, 2005."],
  ["g23","01665 ITA Tuscany Pitigliano S from viewpoint V-P.jpg",E,M,false,"A town on a cliff","A hill town","Look at windows and rooftops","This is Pitigliano, a real town in Italy."],
  ["g24","Mercato Metropolitano Elephant community market 05.jpg",E,I,false,"An indoor food market","A market hall","Look at signs and people","A real market in London."]
].map(item);

const PRACTICE_ITEMS = [
  ["p1","Generative AI can be used to create realistic images of food dishes.jpg",E,I,true,"Tonight's special","Plates of food","Look where food meets the plate","This file demonstrates AI-made food pictures."],
  ["p2","Elephas maximus (Bandipur).jpg",N,B,false,"An elephant in India","An elephant","Look at skin and tusks","A documented photograph from Bandipur."],
  ["p3","AI generated Art with Midjourney.png",E,B,true,"A rare butterfly","A blue butterfly","Compare the left and right wings","This was made with Midjourney."],
  ["p4","004 Desert-adapted baby elephants cuddling in Damaraland Photo by Giles Laurent.jpg",N,I,false,"Baby elephants cuddling","Two young elephants","Look at where the two bodies touch","A credited photograph by Giles Laurent."],
  ["p5","Ite - IA Midjourney versión 1.png",P,B,true,"A legendary figure","A mythical character","Look at face, hair and edges","This was made with Midjourney."]
].map(item);

const LESSONS = [
  ["AI has changed quickly","Computers can make convincing faces, places and events from a short description."],
  ["Feelings come first","Scammers use fear, pity and hope so you act before you check."],
  ["Family emergency scams","An urgent, secret request for money is a warning, even if the voice sounds right."]
];
const ANATOMY = [
  ["Hands, ears and teeth","Look for extra fingers, mismatched earrings and odd teeth."],
  ["Eyes and skin","Look for mismatched reflections and waxy skin."],
  ["Lighting and backgrounds","Look for shadows that disagree and objects that merge."],
  ["Text and captions","Look for scrambled lettering, and check the date and story."]
];
const SCAMS = [
  ["A photo arrives: “I'm in trouble. Send money and tell no one.”","Call back on a known number","Send the money quickly"],
  ["A dramatic disaster photo is spreading among your friends.","Check a trusted news source","Share it to warn others"],
  ["An ad shows a famous face praising a miracle cure, today only.","Ask a pharmacist or doctor","Buy before it ends"]
];

// Real photos come from Pexels and NASA instead of Wikimedia.
function setSource(id, imageUrl, page, credit, changes) {
  const it = [...GAME_ITEMS, ...PRACTICE_ITEMS].find(x => x.id === id);
  Object.assign(it, { imageUrl, page, sourceText: credit }, changes);
  it.clues = [it.zoomFocus + ".", changes.fact, CHECKS[it.isAI]];
}
function nasa(id, code, changes) {
  setSource(id, `https://images-assets.nasa.gov/image/${code}/${code}~medium.jpg`,
    `https://images.nasa.gov/details/${code}`, `NASA, photo ${code.toUpperCase()}`, changes);
}
function pexels(id, photo, slug, by, category, title, subject, zoomFocus, fact) {
  setSource(id, `https://images.pexels.com/photos/${photo}/pexels-photo-${photo}.jpeg?auto=compress&cs=tinysrgb&w=1400`,
    `https://www.pexels.com/photo/${slug}-${photo}/`, `Photo by ${by} on Pexels`,
    { category, title, fallbackPrompt: subject, zoomFocus, fact });
}
nasa("g12", "as11-40-5903", { fact: "A documented NASA photograph of Buzz Aldrin." });
nasa("g13", "as17-148-22727", { fact: "The caption is false: this was taken in 1972." });
nasa("g14", "as11-40-5877", { fact: "A documented NASA photograph from 1969." });

const STOCK = "A stock photo credited to a named photographer.";
const FALSE = "The caption is false: this is a stock photo, not a news picture.";
pexels("g15", 2759564, "golden-retriever", "Maree Zimny", V, "Lost dog found today after the flood", "A dog in leaves", "Look for any sign of a flood", FALSE);
pexels("g16", 20451933, "elderly-woman-in-garden", "Tea Tran", P, "Enjoying the garden", "A woman in a garden", "Look at the face, hands and leaves", STOCK);
pexels("g17", 16876005, "portrait-of-golden-retriever", "Zach Ward", N, "A studio dog portrait", "A dog", "Look at whiskers and fur", STOCK);
pexels("g18", 18106144, "obedient-golden-retriever", "Carlos Reyes", N, "Waiting patiently", "A dog outdoors", "Look at the eyes and nose", STOCK);
pexels("g19", 32189195, "vibrant-farmers-market-fruit-display", "Necip Duman", E, "Fruit at the farmers market", "A fruit display", "Look at labels and fruit shapes", STOCK);
pexels("g20", 4710900, "fruit-stall-on-market", "Wendy Wei", E, "An evening fruit stall", "A fruit stall", "Look at the bananas and lighting", STOCK);
pexels("g21", 7728876, "close-up-of-an-elderly-person-gardening", "Greta Hoffman", P, "Planting day", "A gardener", "Look at the gloves and soil", STOCK);
pexels("g22", 33773928, "vibrant-farmers-market-stall-with-fresh-produce", "Michael Li", V, "Our town market burned down last night", "A market stall", "Look for any sign of a fire", FALSE);
pexels("g23", 32679473, "golden-retriever-dog-portrait-outdoors", "Haim Charbit", N, "A happy dog in town", "A dog", "Look at the tongue, teeth and background", STOCK);
pexels("g24", 10049368, "photo-of-an-elderly-woman-gardening", "cottonbro studio", P, "Among the flowers", "A woman with flowers", "Look at fingers and petals", STOCK);
pexels("p2", 39537904, "golden-retriever-dog-in-natural-setting", "Rajesh S Balouria", N, "A dog in the sun", "A dog", "Look at the fur and eyes", STOCK);
pexels("p4", 7338898, "displayed-fruits-on-a-fruit-store", "Gülşah Pehlivan", E, "Fresh produce for sale", "A fruit store", "Look at signs and repeated shapes", STOCK);
