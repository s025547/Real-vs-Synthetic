const img=(f,w=1400)=>"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width="+w;
const AI="No reliable camera details.", NASA="NASA photograph, ";
// file, caption, answer, hint, file info, explanation
const CASES={
 skeleton:["Fake excavation of a giant skeleton, MidJourney AI.png","Scientists dig up a giant human skeleton!","ai","Would this be on every trusted news channel?",AI,"Made by Midjourney. No such giant was found."],
 bear:["Midjourney - Little Icebear.png","Meet the zoo's newest baby polar bear.","ai","Zoom in on the fur, eyes and paws. Do they look too perfect?",AI,"This cub was made by Midjourney."],
 fox:["Red Fox (52098529311).jpg","A red fox, photographed outdoors.","real","Look at the natural, uneven detail in the fur.","Camera photograph shared on Wikimedia Commons.","A real photograph of a red fox."],
 puffin:["Puffin (Fratercula arctica).jpg","An Atlantic puffin. Look at that beak!","real","Unusual colors can still be natural.","Camera photograph shared on Wikimedia Commons.","Real. Puffins really do have bright beaks."],
 earth:["The Earth seen from Apollo 17.jpg","New photo of Earth, taken this morning!","mis","Check the date.",NASA+"December 1972.","A real photo, but from 1972."],
 launch:["Apollo 11 Launch2.jpg","Breaking: rocket launched from Florida yesterday!","mis","When was this taken?",NASA+"July 1969.","A real photo of the 1969 Apollo 11 launch."],
 aldrin:["Aldrin Apollo 11.jpg","An astronaut on the Moon, 1969.","real","Does the date match the event?",NASA+"July 1969.","A real NASA photo of Buzz Aldrin."],
 falls:["Hopetoun falls.jpg","Today's storm has flooded our local park!","mis","The file says where and when it was taken.","Taken in July 2005 near Otway National Park, Australia.","A real photo of a waterfall in Australia in 2005, not a local flood."],
 woman:["Woman 1.jpg","Hello dear, I saw your profile. Can we be friends?","ai","Check hair edges, ears, teeth and background.",AI,"This person does not exist. StyleGAN made the face."],
 boy:["Boy 1.jpg","Grandma, it's me. Send money, and please don't tell Mom.","ai","Secrecy and urgency are warning signs.",AI,"This child does not exist. Call family on a number you know."],
 knit:["Elderly lady knitting behind a window (Copilot) 20250610 144143.png","I'm 90 and nobody bought my knitting. Please order today.","ai","Zoom in on the hands, needles and yarn.",AI,"Made with Copilot. Sad stories with AI pictures are used to sell things."],
 boot:["Apollo 11 bootprint.jpg","A bootprint on the Moon, 1969.","real","Compare the caption with the date.",NASA+"July 1969.","A real photo from Apollo 11."]
};
const PACKS={
 quick:["Quick check",["woman","fox","earth"],"#b3261e"],
 viral:["Viral posts",["skeleton","fox","bear","puffin"],"#6a1b9a"],
 news:["News and history",["earth","aldrin","falls","launch"],"#00695c"],
 scams:["Everyday scams",["woman","boot","boy","knit"],"#8a4b00"],
 all:["All 12 pictures",Object.keys(CASES),"#0b2a5b"]
};
