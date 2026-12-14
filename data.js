// EDIT THIS FILE: everything on the site comes from here.
const SITE={name:'Vikhyat varun',tagline:'Maths student and hobby programmer who loves to learn and build things.'};
const QUOTE={t:'The cosmos is within us. We are made of star-stuff. We are a way for the universe to know itself.' ,by:'Carl Sagan',n:'001'};
// Quote on the About page (the home page uses QUOTE above). Replace with your own.
const QUOTE_ABOUT={t:'I am not for this world, because this world is not for me.',by:'a note to self',n:'002'};
// Extra block under the About quote. Fill any of title / text / items, or leave all empty to hide it.
const ABOUT_MORE={title:'What I’m exploring',text:'Right now I’m learning Python, working through calculus, and thinking about infinity and what it means for something to exist.',items:[]};
// Tags under the home page paragraph ("A little context"). Leave items empty to hide them.
const INTERESTS={title:'INTO',text:'',items:['Maths','Programming','Algorithms','Philosophy','Anime','Movies','Books']};
const PROJECTS=[
{id:'yt-dloader',title:'YT-DLoader',tag:'App',c:'G',year:'2026',status:'Shipped',stack:'Python, AI',
 short:'A desktop video and audio downloader built around yt-dlp, with format choices, progress details, and a straightforward interface. Built with the help of AI.',
 body:["YT-DLoader is a Python-based program built around the yt-dlp library.", "It uses ffmpeg to merge audio and video, because yt-dlp downloads them separately. To use YT-DLoader, download ffmpeg separately from the official ffmpeg website or its official GitHub repository."],
 links:[{l:'GitHub',u:'https://www.github.com/vikhyatvarun/yt-dloader',p:1}]},
{id:'bytesweep',title:'Bytesweep',tag:'App',c:'C',year:'2026',status:'Shipped',stack:'Python, AI',
 short:'A small app that clears your PC’s caches in a single click, built with the help of AI.',
 body:["A Python app with a simple interface that deletes junk files from your PC, such as temporary files, browser junk and the recycle bin.","You choose which categories to clean and which to leave alone."],
 links:[{l:'GitHub',u:'https://www.github.com/vikhyatvarun/bytesweep',p:1}]},
{id:'fantasy-map-generator',title:'Fantasy Map Generator',tag:'Tool',c:'W',year:'2025',status:'Shipped',stack:'HTML, CSS, JS, AI',
 short:'A tool that generates a fantasy map from any seed, built with the help of AI.',
 body:['A seeded, browser-based fantasy map generator for tabletop RPGs and worldbuilding. Generate unique worlds by tweaking seed, size, world scale, moisture, temperature, and map layers — then export a PNG for your campaign notes.'],
 links:[{l:'Live site',u:'https://vikhyatvarun.github.io/fantasy-map-generator',p:1},{l:'GitHub',u:'https://github.com/Vikhyatvarun/fantasy-map-generator'}]},
{id:'cursor-follow-insect',title:'Cursor Follow Insect',tag:'Web',c:'G',year:'2025',status:'Shipped',stack:'HTML, CSS, JS, AI',
 short:"A fun web project where a cute insect follows your cursor around the screen, built with the help of AI.",
 body:['Built with HTML, CSS, and JavaScript. The insect has simple animations and changes direction based on cursor movement.'],
 links:[{l:'Live site',u:'https://vikhyatvarun.github.io/cursor-follow-insect',p:1},{l:'GitHub',u:'https://github.com/vikhyatvarun/cursor-follow-insect'}]},
{id:'velchat',title:'Velchat',tag:'Web',c:'C',year:'2026',status:'Shipped',stack:'HTML, CSS, JS, AI',
 short:'An experiment in building a peer-to-peer chat with no middle server, built with the help of AI.',
 body:["Velchat is a fully encrypted, peer-to-peer chat application that runs entirely in the browser — no server, no accounts, no message storage. Two people connect directly using WebRTC, exchange messages through an end-to-end encrypted data channel, and leave no trace when they’re done.", "Velchat uses WebRTC DataChannels for direct browser-to-browser communication. The connection is bootstrapped through a manual signaling handshake — you copy-paste a short connection code between peers (or scan a QR code). Once connected, all messages travel directly between browsers and never touch a server."],
 links:[{l:'Live site',u:'https://vikhyatvarun.github.io/velchat',p:1},{l:'GitHub',u:'https://github.com/vikhyatvarun/velchat'}]},
];
const POSTS=[
{id:'reach-principle',year:'2026',draft:true,title:'The Reach Principle',
 short:'A rule I wrote for myself: if there is infinity in the physical world, then things on the infinite term never truly exist, unless you find or reach them.',
 quote:{t:'If there is infinity in the physical world, then things on the infinite term never truly exist, unless you find or reach them.',by:'my principle'},
 body:['There is no formal explanation behind this yet. The idea came to me while I was exploring the multiverse and the Infinite Hotel paradox.']},
{id:'attack-on-titan',year:'2025',draft:true,title:'Attack on Titan',
 short:'The best piece of fiction I have ever come across.',
 body:['When I watched Game of Thrones, I believed no story could ever be greater. It felt like something you witness only once, and it is a superbly written story. So when people told me Attack on Titan was even better, I could not believe them. How could an anime beat Game of Thrones? I love anime, but I was sure it could not be that good. I was wrong. So wrong.','After finishing Attack on Titan, I could not believe what I had just witnessed. I used to say nothing could top Game of Thrones, and this series proved me wrong. It is beautiful in a way I cannot fully explain.','I felt low for two weeks after it ended. I kept thinking about how limited my own imagination is, and how a human being managed to write something like this.']}];
const NOW={updated:'November 2026',items:[
{k:'Studying',v:'Python',d:'Another step in my programming journey.'},
{k:'Reading',v:'All Tomorrows',d:'A sci-fi book by C. M. Kösemen about the myriad species and mixed fortunes of Man.'}]};
// Social links. icon = path to your own logo image (PNG or SVG), e.g. icon:'assets/github.png'. Remove icon to show the letter badge instead.
const SOCIALS=[
{n:'GitHub',h:'@vikhyatvarun',u:'https://www.github.com/vikhyatvarun',c:'B',b:'G',icon:'assets/github.svg'},
{n:'Email',h:'vikhyatvarunn@gmail.com',u:'mailto:vikhyatvarunn@gmail.com',c:'A',b:'@',icon:'assets/email.svg'},
{n:'Instagram',h:'@vikhyatvarun',u:'https://www.instagram.com/vikhyatvarun',c:'D',b:'I',icon:'assets/instagram.svg'}];
const MARQUEE=['MADE OF CURIOSITY','BUILDING THINGS','ALWAYS ASKING WHY','THERE IS ALWAYS MORE TO EXPLORE',];
const CONTEXT=['I’m Vikhyat, a maths student who loves understanding how things work and building small tools along the way. I also watch anime, movies and series, and I read books.'];
