const STORAGE_KEY = "sciquest_state_v2";
const PROFILE_KEY = "sciquest_profile_v2";

const MCQ = {
physics:[
["Force pulling everything toward Earth?","Gravity",["Gravity","Friction","Magnetism","Tension"],"Gravity attracts objects toward Earth."],
["Device measuring temperature?","Thermometer",["Thermometer","Barometer","Odometer","Speedometer"],"Thermometer measures temperature."],
["Material blocking electricity?","Insulator",["Copper","Insulator","Silver","Aluminum"],"Insulators resist electric flow."],
["What is faster?","Light",["Sound","Light","Same","Depends"],"Light travels faster than sound."],
["Mirror forming real image?","Concave mirror",["Plane","Convex","Concave mirror","None"],"Concave mirrors form real images."],
["Energy in stretched rubber band?","Potential energy",["Kinetic","Potential energy","Thermal","Chemical"],"Stored energy is potential energy."],
["Object floating on water?","Wood",["Stone","Wood","Coin","Iron"],"Wood is less dense than water."],
["Unit of force?","Newton",["Watt","Newton","Joule","Pascal"],"Newton is SI unit of force."]
],
biology:[
["Organ pumping blood?","Heart",["Heart","Lungs","Brain","Liver"],"Heart pumps blood."],
["Plant part absorbing water?","Root",["Leaf","Root","Stem","Flower"],"Roots absorb water."],
["Animals eating plants?","Herbivores",["Carnivores","Herbivores","Omnivores","Decomposers"],"Herbivores eat plants."],
["Universal donor blood group?","O",["A","B","AB","O"],"O group is universal donor."],
["Sense organ for vision?","Eyes",["Eyes","Ears","Nose","Tongue"],"Eyes detect light."],
["Baby frog called?","Tadpole",["Cub","Pup","Tadpole","Larva"],"Tadpole is frog larva."],
["Organ helping digestion?","Stomach",["Heart","Brain","Stomach","Lungs"],"Stomach digests food."],
["Gas released in photosynthesis?","Oxygen",["CO2","Oxygen","Nitrogen","Hydrogen"],"Plants release oxygen."]
],
chemistry:[
["Formula of water?","H2O",["H2O","CO2","O2","H2O2"],"Water is H2O."],
["Gas needed for burning?","Oxygen",["Oxygen","Nitrogen","Helium","CO2"],"Combustion requires oxygen."],
["Irreversible change?","Chemical change",["Physical","Chemical change","State","Phase"],"Chemical change forms new substance."],
["Turns blue litmus red?","Acid",["Acid","Base","Salt","Neutral"],"Acids turn litmus red."],
["Common salt made of?","Sodium and Chlorine",["Sodium and Chlorine","Calcium","Iron","Potassium"],"Salt is NaCl."],
["Gas in balloons?","Helium",["Helium","Oxygen","Nitrogen","CO2"],"Helium is lighter than air."],
["Sugar in water forms?","Solution",["Mixture","Solution","Suspension","Compound"],"Sugar dissolves forming solution."],
["Vitamin from sunlight?","Vitamin D",["A","B","C","Vitamin D"],"Sunlight helps produce vitamin D."],
["Rust made of?","Iron oxide",["Iron oxide","Iron","Copper","Steel"],"Rust is iron oxide."]
]
};

const PUZZLES = {
physics:[
{title:"Float vs Sink",items:["Wood","Stone","Iron"],targets:["Float","Sink"],solution:{Wood:"Float",Stone:"Sink",Iron:"Sink"}},
{title:"Energy Match",items:["Moving Car","Stretched Band"],targets:["Kinetic","Potential"],solution:{"Moving Car":"Kinetic","Stretched Band":"Potential"}},
{title:"Speed Compare",items:["Light","Sound"],targets:["Fast","Slow"],solution:{Light:"Fast",Sound:"Slow"}}
],
biology:[
{title:"Organ Placement",items:["Heart","Lungs","Stomach"],targets:["Chest","Chest","Abdomen"],solution:{Heart:"Chest",Lungs:"Chest",Stomach:"Abdomen"}},
{title:"Food Chain",items:["Grass","Deer","Tiger"],targets:["Step1","Step2","Step3"],solution:{Grass:"Step1",Deer:"Step2",Tiger:"Step3"}},
{title:"Plant Function",items:["Root","Leaf","Flower"],targets:["Absorb","Photosynthesis","Reproduction"],solution:{Root:"Absorb",Leaf:"Photosynthesis",Flower:"Reproduction"}}
],
chemistry:[
{title:"Acid vs Base",items:["Lemon","Soap"],targets:["Acid","Base"],solution:{Lemon:"Acid",Soap:"Base"}},
{title:"Reaction Match",items:["Hydrogen","Oxygen"],targets:["Reaction Zone","Reaction Zone"],solution:{Hydrogen:"Reaction Zone",Oxygen:"Reaction Zone"}},
{title:"Compound Formation",items:["Sodium","Chlorine"],targets:["Salt","Salt"],solution:{Sodium:"Salt",Chlorine:"Salt"}}
]
};

const CONCEPT_ADVENTURE = {
physics:[
{
concept:"Newton's Laws of Motion",
story:"Imagine a skateboard. It stays still until push (1st law), speeds with stronger push (2nd law), and pushes you back when you jump (3rd law).",
mnemonic:"I-A-R: Inertia, Acceleration, Reaction",
challenge:"Which law explains rocket launch?",
options:["First law","Second law","Third law","Law of gravitation"],
answer:"Third law",
takeaway:"Rocket pushes gases down, gases push rocket up. Equal and opposite reaction.",
visual:"Think: hand pushes wall, wall pushes hand back."
},
{
concept:"Work, Energy and Power",
story:"Climbing stairs with a bag feels hard because force and distance both matter. Doing it fast needs more power.",
mnemonic:"WEP: Work = Force x Distance, Power = Work/Time",
challenge:"If work is same but time is less, power becomes?",
options:["Less","Same","More","Zero"],
answer:"More",
takeaway:"Power measures speed of doing work, not total work itself.",
visual:"Same hill, faster climb = more power."
},
{
concept:"Wave Behavior",
story:"At a beach, waves bounce from rocks, bend around gaps, and overlap to become bigger or smaller.",
mnemonic:"RDI: Reflection, Diffraction, Interference",
challenge:"Wave bending around an obstacle is called?",
options:["Reflection","Refraction","Diffraction","Dispersion"],
answer:"Diffraction",
takeaway:"Diffraction happens when waves pass edges/openings and spread.",
visual:"Water wave entering narrow gate and spreading out."
}
],
biology:[
{
concept:"Photosynthesis Flow",
story:"Leaves act like tiny food factories: sunlight is energy, roots send water, air gives CO2, and glucose is produced.",
mnemonic:"S-W-C-G-O: Sunlight, Water, CO2 -> Glucose + Oxygen",
challenge:"Main chlorophyll function is to?",
options:["Absorb sunlight","Absorb nitrogen","Store oxygen","Produce roots"],
answer:"Absorb sunlight",
takeaway:"Chlorophyll captures light energy to drive photosynthesis.",
visual:"Green leaf panel catching sunlight like a solar panel."
},
{
concept:"Human Circulatory Path",
story:"Blood travels in a loop: heart pumps, lungs oxygenate, body uses oxygen, and blood returns.",
mnemonic:"H-L-B-H loop",
challenge:"Which vessel carries blood away from heart?",
options:["Vein","Artery","Capillary","Lymph"],
answer:"Artery",
takeaway:"Arteries generally carry blood away from the heart.",
visual:"Heart as central pump with outgoing red arrows."
},
{
concept:"Cell Organelle Roles",
story:"Cell is a city: nucleus is control room, mitochondria are power plants, ribosomes are factories.",
mnemonic:"NMR: Nucleus, Mitochondria, Ribosomes",
challenge:"Which organelle is called powerhouse of cell?",
options:["Nucleus","Mitochondria","Ribosome","Vacuole"],
answer:"Mitochondria",
takeaway:"Mitochondria generate ATP, the usable cellular energy.",
visual:"City map where mitochondria are energy stations."
}
],
chemistry:[
{
concept:"Atomic Structure Basics",
story:"Atom is like a mini solar system: nucleus in center, electrons around it in shells.",
mnemonic:"P-N-E: Protons(+), Neutrons(0), Electrons(-)",
challenge:"Atomic number equals number of?",
options:["Neutrons","Electrons + neutrons","Protons","Shells"],
answer:"Protons",
takeaway:"Atomic number identifies element by proton count.",
visual:"Center core with orbiting dots."
},
{
concept:"Acid, Base and pH",
story:"pH scale is a seesaw. Acids are below 7, bases above 7, neutral at 7.",
mnemonic:"ABN: Acid < 7, Base > 7, Neutral = 7",
challenge:"Which is most likely basic?",
options:["Lemon juice","Vinegar","Soap solution","Rainwater"],
answer:"Soap solution",
takeaway:"Most soaps are alkaline, so they show basic nature.",
visual:"pH scale with 7 at center balance point."
},
{
concept:"Chemical Bonding",
story:"Atoms bond to become stable. Some share electrons (covalent), some transfer electrons (ionic).",
mnemonic:"STAB: Share or Transfer for stability",
challenge:"NaCl is mainly which bond type?",
options:["Covalent","Ionic","Metallic","Hydrogen"],
answer:"Ionic",
takeaway:"Sodium transfers electron to chlorine, forming ionic bond.",
visual:"Na gives one electron to Cl."
}
]
};

const UI = {
level:document.getElementById("level"),
xp:document.getElementById("xp"),
score:document.getElementById("score"),
coins:document.getElementById("coins"),
badges:document.getElementById("badges"),
xpBar:document.getElementById("xpBar"),
menu:document.getElementById("menu"),
subjects:document.getElementById("subjects"),
game:document.getElementById("game"),
mistakes:document.getElementById("mistakes"),
title:document.getElementById("title"),
content:document.getElementById("content"),
mistakeList:document.getElementById("mistakeList"),
playerName:document.getElementById("playerName"),
greetingTitle:document.getElementById("greetingTitle"),
tipText:document.getElementById("tipText"),
bestScore:document.getElementById("bestScore"),
questText:document.getElementById("questText"),
metricLevel:document.getElementById("metricLevel"),
metricCoins:document.getElementById("metricCoins"),
metricQuest:document.getElementById("metricQuest"),
metricBossWins:document.getElementById("metricBossWins"),
masteryPhysics:document.getElementById("masteryPhysics"),
masteryBiology:document.getElementById("masteryBiology"),
masteryChemistry:document.getElementById("masteryChemistry"),
masteryPhysicsText:document.getElementById("masteryPhysicsText"),
masteryBiologyText:document.getElementById("masteryBiologyText"),
masteryChemistryText:document.getElementById("masteryChemistryText"),
smartPlanText:document.getElementById("smartPlanText"),
dashboardBadges:document.getElementById("dashboardBadges"),
activityFeed:document.getElementById("activityFeed"),
randomMissionBtn:document.getElementById("randomMissionBtn"),
continueMissionBtn:document.getElementById("continueMissionBtn"),
toast:document.getElementById("toast")
};

const FrontPage = {
tips:[
"Tip: Start with a short mission and build momentum.",
"Tip: Use Mistake Review after every round for faster improvement.",
"Tip: Puzzle mode gives bigger XP rewards if you stay accurate.",
"Tip: Flashcards are best for quick revision before tests.",
"Tip: Concept Adventure helps memorize long concepts with story hooks.",
"Tip: Boss Battle gives highest rewards. Save coins for power-ups.",
"Tip: Press 1 to 8 to jump between training modes quickly."
],
tipIndex:0,
toastTimer:null,

init(){
this.attachCardTilt();
this.attachRipples();
this.attachShortcuts();
this.attachDashboardActions();
const name = localStorage.getItem(PROFILE_KEY) || "Learner";
UI.playerName.value = name;
this.setName(name,false);
this.startTipRotation();
this.refreshDashboard();
},

saveName(){
const raw = UI.playerName.value.trim();
if(!raw){
this.toast("Please enter a valid name.");
return;
}
const cleaned = raw.slice(0,20);
localStorage.setItem(PROFILE_KEY,cleaned);
this.setName(cleaned,true);
},

setName(name,showToast){
UI.greetingTitle.textContent = "Welcome, " + name;
if(showToast){
this.toast("Name saved.");
}
},

startTipRotation(){
this.renderTip();
setInterval(()=>{
this.tipIndex = (this.tipIndex + 1) % this.tips.length;
this.renderTip();
},3800);
},

renderTip(){
UI.tipText.style.opacity = ".1";
setTimeout(()=>{
UI.tipText.textContent = this.tips[this.tipIndex];
UI.tipText.style.opacity = "1";
},120);
},

attachShortcuts(){
document.addEventListener("keydown",(event)=>{
if(!UI.menu || UI.menu.classList.contains("hidden")) return;
const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
if(tag === "input" || tag === "textarea") return;
if(event.key === "1") Game.selectMode("puzzle");
if(event.key === "2") Game.selectMode("mcq");
if(event.key === "3") Game.selectMode("flash");
if(event.key === "4") Game.selectMode("rapid");
if(event.key === "5") Game.selectMode("tf");
if(event.key === "6") Game.selectMode("concept");
if(event.key === "7") Game.selectMode("boss");
if(event.key === "8") Game.showMistakes();
});
},

attachDashboardActions(){
if(UI.randomMissionBtn){
UI.randomMissionBtn.addEventListener("click",()=>Game.startRandomMission());
}
if(UI.continueMissionBtn){
UI.continueMissionBtn.addEventListener("click",()=>{
if(Game.save.lastMode && Game.save.lastSubject){
Game.quickStart(Game.save.lastMode,Game.save.lastSubject);
}else{
Game.startRandomMission();
}
});
}
},

paintMastery(subject,fill,text){
if(!fill || !text) return;
const mastery = Game.getSubjectMastery(subject);
fill.style.width = mastery + "%";
text.textContent = mastery + "%";
},

refreshDashboard(){
if(!UI.metricLevel) return;
const questPercent = Math.min(100,Math.round((Game.save.questProgress / Game.save.questTarget) * 100));
UI.metricLevel.textContent = String(Game.save.level);
UI.metricCoins.textContent = String(Game.save.coins);
UI.metricQuest.textContent = questPercent + "%";
UI.metricBossWins.textContent = String(Game.save.bossWins || 0);

this.paintMastery("physics",UI.masteryPhysics,UI.masteryPhysicsText);
this.paintMastery("biology",UI.masteryBiology,UI.masteryBiologyText);
this.paintMastery("chemistry",UI.masteryChemistry,UI.masteryChemistryText);

if(UI.smartPlanText){
UI.smartPlanText.textContent = Game.getSmartPlan();
}

if(UI.dashboardBadges){
UI.dashboardBadges.innerHTML = "";
const recent = Game.save.badgeList.slice(-4);
if(recent.length === 0){
const chip = document.createElement("span");
chip.className = "badge-chip";
chip.textContent = "No badges yet";
UI.dashboardBadges.appendChild(chip);
}else{
recent.forEach((badge)=>{
const chip = document.createElement("span");
chip.className = "badge-chip";
chip.textContent = badge;
UI.dashboardBadges.appendChild(chip);
});
}
}

if(UI.activityFeed){
UI.activityFeed.innerHTML = "";
const modeMap = {
mcq:"MCQ Learning",
puzzle:"Puzzle Missions",
flash:"Flashcards",
rapid:"Rapid Fire",
tf:"True/False Drill",
concept:"Concept Adventure",
boss:"Boss Battle"
};
const lastModeLabel = modeMap[Game.save.lastMode] || "Not started";
const lastSubjectLabel = Game.save.lastSubject ? (Game.save.lastSubject.charAt(0).toUpperCase() + Game.save.lastSubject.slice(1)) : "-";
const items = [
"Quest progress: " + Game.save.questProgress + "/" + Game.save.questTarget,
"Best score: " + Game.save.bestScore,
"Mistakes to review: " + Game.mistakes.length,
"Last mission: " + lastModeLabel + " / " + lastSubjectLabel
];
items.forEach((entry)=>{
const li = document.createElement("li");
li.textContent = entry;
UI.activityFeed.appendChild(li);
});
}
},

attachCardTilt(){
const card = UI.menu;
card.addEventListener("mousemove",(event)=>{
const rect = card.getBoundingClientRect();
const px = (event.clientX - rect.left) / rect.width - .5;
const py = (event.clientY - rect.top) / rect.height - .5;
card.style.transform = "rotateX(" + (-py * 3) + "deg) rotateY(" + (px * 4) + "deg)";
});
card.addEventListener("mouseleave",()=>{
card.style.transform = "rotateX(0deg) rotateY(0deg)";
});
},

attachRipples(){
document.querySelectorAll("#menu .item").forEach((item)=>{
item.addEventListener("click",(event)=>{
const rect = item.getBoundingClientRect();
const ripple = document.createElement("span");
ripple.className = "ripple";
ripple.style.left = (event.clientX - rect.left) + "px";
ripple.style.top = (event.clientY - rect.top) + "px";
item.appendChild(ripple);
setTimeout(()=>ripple.remove(),500);
});
});
},

toast(message){
UI.toast.textContent = message;
UI.toast.classList.add("show");
clearTimeout(this.toastTimer);
this.toastTimer = setTimeout(()=>UI.toast.classList.remove("show"),1400);
}
};

const Game = {
save:{
xp:0,
level:1,
score:0,
bestScore:0,
coins:0,
badges:0,
badgeList:[],
questDate:"",
questProgress:0,
questTarget:3,
questRewarded:false,
bossWins:0,
lastMode:"",
lastSubject:""
},
mistakes:[],
mode:null,
subject:null,
index:0,
selected:null,
placed:{},
activeTimer:null,
rapid:{streak:0,maxStreak:0,timeLeft:0,answered:false,correct:0},
flash:{known:0,review:0},
tf:{correct:0,wrong:0,currentIsTrue:false},
concept:{stars:0,combo:0,shieldArmed:false},
boss:{hp:3,maxHp:3,round:0,correct:0,totalRounds:5,pool:[],fiftyUsed:false},

init(){
this.loadState();
this.normalizeSave();
this.ensureQuest();
this.updateStats();
FrontPage.init();
},

normalizeSave(){
if(!Array.isArray(this.save.badgeList)) this.save.badgeList = [];
if(typeof this.save.coins !== "number") this.save.coins = 0;
if(typeof this.save.questTarget !== "number" || this.save.questTarget < 1) this.save.questTarget = 3;
if(typeof this.save.questProgress !== "number") this.save.questProgress = 0;
if(typeof this.save.questRewarded !== "boolean") this.save.questRewarded = false;
if(typeof this.save.bossWins !== "number") this.save.bossWins = 0;
if(typeof this.save.lastMode !== "string") this.save.lastMode = "";
if(typeof this.save.lastSubject !== "string") this.save.lastSubject = "";
this.save.badges = this.save.badgeList.length;
},

todayKey(){
return new Date().toISOString().slice(0,10);
},

ensureQuest(){
const today = this.todayKey();
if(this.save.questDate !== today){
this.save.questDate = today;
this.save.questProgress = 0;
this.save.questRewarded = false;
this.persist();
}
},

updateQuestLabel(){
if(!UI.questText) return;
UI.questText.textContent = "Daily Quest: Complete " + this.save.questTarget + " training modes (" + this.save.questProgress + "/" + this.save.questTarget + ").";
},

markQuestProgress(modeName){
this.ensureQuest();
if(this.save.questProgress < this.save.questTarget){
this.save.questProgress += 1;
FrontPage.toast(modeName + " counted in Daily Quest.");
}
if(this.save.questProgress >= this.save.questTarget && !this.save.questRewarded){
this.save.questRewarded = true;
this.reward(120,220,60);
this.unlockBadge("Daily Quest Hero");
FrontPage.toast("Daily Quest complete! Bonus claimed.");
}
this.persist();
this.updateQuestLabel();
},

resetTrainingState(){
this.flash = {known:0,review:0};
this.rapid = {streak:0,maxStreak:0,timeLeft:0,answered:false,correct:0};
this.tf = {correct:0,wrong:0,currentIsTrue:false};
this.concept = {stars:0,combo:0,shieldArmed:false};
this.boss = {hp:3,maxHp:3,round:0,correct:0,totalRounds:5,pool:[],fiftyUsed:false};
},

stopActiveTimer(){
if(this.activeTimer){
clearInterval(this.activeTimer);
this.activeTimer = null;
}
},

loadState(){
try{
const raw = localStorage.getItem(STORAGE_KEY);
if(!raw) return;
const data = JSON.parse(raw);
if(data && data.save){
this.save = Object.assign(this.save,data.save);
}
if(data && Array.isArray(data.mistakes)){
this.mistakes = data.mistakes.slice(-60);
}
}catch(_err){}
},

persist(){
localStorage.setItem(STORAGE_KEY,JSON.stringify({
save:this.save,
mistakes:this.mistakes.slice(-60)
}));
},

updateStats(){
this.save.badges = this.save.badgeList.length;
UI.level.textContent = this.save.level;
UI.xp.textContent = this.save.xp;
UI.score.textContent = this.save.score;
UI.coins.textContent = this.save.coins;
UI.badges.textContent = this.save.badges;
UI.xpBar.style.width = (this.save.xp % 200) / 2 + "%";
UI.bestScore.textContent = "Best Score: " + (this.save.bestScore || 0);
this.updateQuestLabel();
if(typeof FrontPage.refreshDashboard === "function"){
FrontPage.refreshDashboard();
}
},

reward(xp,score,coins){
const earnedCoins = typeof coins === "number" ? coins : 0;
this.save.xp += xp;
this.save.score += score;
this.save.coins += earnedCoins;
this.save.level = Math.floor(this.save.xp / 200) + 1;
this.save.bestScore = Math.max(this.save.bestScore || 0,this.save.score);
this.updateStats();
this.persist();
},

spendCoins(amount){
if(this.save.coins < amount){
FrontPage.toast("Not enough coins.");
return false;
}
this.save.coins -= amount;
this.updateStats();
this.persist();
return true;
},

unlockBadge(name){
if(this.save.badgeList.includes(name)) return;
this.save.badgeList.push(name);
this.save.badges = this.save.badgeList.length;
this.persist();
this.updateStats();
FrontPage.toast("Badge unlocked: " + name);
},

completeMode(modeName,bonus){
this.markQuestProgress(modeName);
if(bonus){
this.reward(bonus.xp || 0,bonus.score || 0,bonus.coins || 0);
}
},

shuffle(list){
const copy = list.slice();
for(let i=copy.length-1;i>0;i-=1){
const j = Math.floor(Math.random() * (i+1));
const temp = copy[i];
copy[i] = copy[j];
copy[j] = temp;
}
return copy;
},

buildBossPool(subject){
const fromMcq = MCQ[subject].map((q)=>({q:q[0],options:q[2].slice(),answer:q[1],exp:q[3]}));
const fromConcept = CONCEPT_ADVENTURE[subject].map((c)=>({q:"Concept Check: " + c.challenge,options:c.options.slice(),answer:c.answer,exp:c.takeaway}));
return this.shuffle(fromMcq.concat(fromConcept));
},

pickWrongOption(q){
const wrong = q[2].filter((option)=>option !== q[1]);
return wrong[Math.floor(Math.random() * wrong.length)] || q[1];
},

getSubjectMistakeCount(subject){
const anchors = MCQ[subject].map((q)=>q[0]).concat(CONCEPT_ADVENTURE[subject].map((c)=>c.challenge));
return this.mistakes.filter((m)=>anchors.some((anchor)=>String(m.q).includes(anchor))).length;
},

getSubjectMastery(subject){
const subjectMistakes = this.getSubjectMistakeCount(subject);
const levelBoost = Math.min(16,Math.floor(this.save.level / 2));
const xpBoost = Math.min(12,Math.floor(this.save.xp / 300));
const penalty = Math.min(48,subjectMistakes * 4);
const mastery = 54 + levelBoost + xpBoost - penalty;
return Math.max(10,Math.min(98,mastery));
},

getSmartPlan(){
const subjects = ["physics","biology","chemistry"];
const ranked = subjects
.map((subject)=>({subject:subject,mastery:this.getSubjectMastery(subject)}))
.sort((a,b)=>a.mastery-b.mastery);
const weakest = ranked[0];
let mode = "Rapid Fire";
if(weakest.mastery < 45) mode = "Flashcards";
else if(weakest.mastery < 62) mode = "Concept Adventure";
else if(weakest.mastery < 78) mode = "Rapid Fire";
else mode = "Boss Battle";
const name = weakest.subject.charAt(0).toUpperCase() + weakest.subject.slice(1);
return "Focus " + name + " (" + weakest.mastery + "% mastery). Suggested mode: " + mode + ".";
},

quickStart(mode,subject){
const modes = ["mcq","puzzle","flash","rapid","tf","concept","boss"];
const subjects = Object.keys(MCQ);
const selectedMode = modes.includes(mode) ? mode : "mcq";
const selectedSubject = subjects.includes(subject) ? subject : subjects[Math.floor(Math.random() * subjects.length)];
this.mode = selectedMode;
UI.menu.classList.add("hidden");
UI.subjects.classList.add("hidden");
this.start(selectedSubject);
},

startRandomMission(){
const modes = ["mcq","puzzle","flash","rapid","tf","concept","boss"];
const subjects = Object.keys(MCQ);
const mode = modes[Math.floor(Math.random() * modes.length)];
const subject = subjects[Math.floor(Math.random() * subjects.length)];
this.quickStart(mode,subject);
FrontPage.toast("Random mission started: " + subject + " / " + mode + ".");
},

selectMode(mode){
if(mode === "mistakes"){
this.showMistakes();
return;
}
this.stopActiveTimer();
this.mode = mode;
UI.menu.classList.add("hidden");
UI.subjects.classList.remove("hidden");
},

backMenu(){
this.stopActiveTimer();
UI.subjects.classList.add("hidden");
UI.menu.classList.remove("hidden");
},

start(subject){
this.stopActiveTimer();
this.subject = subject;
this.index = 0;
this.save.lastMode = this.mode || "";
this.save.lastSubject = this.subject || "";
this.persist();
if(typeof FrontPage.refreshDashboard === "function"){
FrontPage.refreshDashboard();
}
this.resetTrainingState();
UI.subjects.classList.add("hidden");
UI.game.classList.remove("hidden");
if(this.mode === "mcq"){
this.loadMCQ();
}else if(this.mode === "puzzle"){
this.loadPuzzle();
}else if(this.mode === "flash"){
this.loadFlashcard();
}else if(this.mode === "rapid"){
this.loadRapidFire();
}else if(this.mode === "tf"){
this.loadTrueFalse();
}else if(this.mode === "concept"){
this.loadConceptAdventure();
}else if(this.mode === "boss"){
this.startBossBattle();
}else{
this.loadMCQ();
}
},

loadMCQ(){
const q = MCQ[this.subject][this.index];
UI.title.textContent = q[0];
UI.content.innerHTML = "";
q[2].forEach((option)=>{
const box = document.createElement("div");
box.className = "option";
box.textContent = option;
box.onclick = ()=>this.checkMCQ(box,option,q);
UI.content.appendChild(box);
});
},

checkMCQ(box,option,q){
UI.content.querySelectorAll(".option").forEach((o)=>o.onclick = null);
if(option === q[1]){
box.classList.add("correct");
this.reward(50,100,8);
}else{
box.classList.add("wrong");
const correctBox = [...UI.content.querySelectorAll(".option")].find((x)=>x.textContent === q[1]);
if(correctBox) correctBox.classList.add("correct");
this.mistakes.push({q:q[0],your:option,correct:q[1],exp:q[3]});
this.persist();
}

const explanation = document.createElement("p");
explanation.innerHTML = "<b>Explanation:</b> " + q[3];
UI.content.appendChild(explanation);

const next = document.createElement("button");
next.className = "btn";
next.textContent = "Next";
next.onclick = ()=>{
this.index += 1;
if(this.index < MCQ[this.subject].length){
this.loadMCQ();
}else{
this.completeMode("MCQ Learning",{xp:60,score:120,coins:25});
alert("MCQ Completed! Bonus unlocked.");
this.backSubjects();
}
};
UI.content.appendChild(next);
},

loadPuzzle(){
const puzzle = PUZZLES[this.subject][this.index];
UI.title.textContent = "Puzzle: " + puzzle.title;
UI.content.innerHTML = "";
this.placed = {};

puzzle.items.forEach((item)=>{
const block = document.createElement("div");
block.className = "option";
block.textContent = item;
block.draggable = true;
block.ondragstart = (event)=>event.dataTransfer.setData("text",item);
block.onclick = ()=>this.selected = item;
UI.content.appendChild(block);
});

puzzle.targets.forEach((target)=>{
const zone = document.createElement("div");
zone.className = "target";
zone.textContent = target;
zone.ondragover = (event)=>event.preventDefault();
zone.ondrop = (event)=>this.place(event.dataTransfer.getData("text"),target,zone,puzzle);
zone.onclick = ()=>{
if(this.selected){
this.place(this.selected,target,zone,puzzle);
this.selected = null;
}
};
UI.content.appendChild(zone);
});
},

place(item,target,zone,puzzle){
this.placed[item] = target;
zone.textContent = target + " <- " + item;
if(Object.keys(puzzle.solution).every((key)=>this.placed[key] === puzzle.solution[key])){
this.reward(100,200,15);
this.index += 1;
if(this.index < PUZZLES[this.subject].length){
this.loadPuzzle();
}else{
this.completeMode("Puzzle Missions",{xp:80,score:160,coins:35});
alert("All Puzzle Missions Completed!");
this.backSubjects();
}
}
},

loadFlashcard(){
const cards = MCQ[this.subject];
const card = cards[this.index];
UI.title.textContent = "Flashcard " + (this.index + 1) + "/" + cards.length;
UI.content.innerHTML = "";

const stats = document.createElement("div");
stats.className = "stat-row";
stats.innerHTML = "<span>Known: " + this.flash.known + "</span><span>Need Practice: " + this.flash.review + "</span>";
UI.content.appendChild(stats);

const box = document.createElement("div");
box.className = "study-card";
box.innerHTML = "<p><b>Question:</b> " + card[0] + "</p>";
const answer = document.createElement("p");
answer.className = "hidden";
answer.innerHTML = "<b>Answer:</b> " + card[1] + "<br><span>" + card[3] + "</span>";
box.appendChild(answer);
UI.content.appendChild(box);

const actions = document.createElement("div");
actions.className = "action-row";

const show = document.createElement("button");
show.className = "btn small";
show.textContent = "Show Answer";

const knew = document.createElement("button");
knew.className = "btn small";
knew.textContent = "I Knew This";

const review = document.createElement("button");
review.className = "btn small";
review.textContent = "Need Practice";

const next = document.createElement("button");
next.className = "btn small";
next.textContent = "Next Card";
next.disabled = true;

actions.appendChild(show);
actions.appendChild(knew);
actions.appendChild(review);
actions.appendChild(next);
UI.content.appendChild(actions);

const note = document.createElement("p");
note.className = "result-note";
UI.content.appendChild(note);

let graded = false;
const lockCard = (message)=>{
graded = true;
next.disabled = false;
knew.disabled = true;
review.disabled = true;
note.textContent = message;
};

show.onclick = ()=>{
answer.classList.remove("hidden");
show.textContent = "Answer Shown";
show.disabled = true;
};

knew.onclick = ()=>{
if(graded) return;
this.flash.known += 1;
this.reward(20,40,5);
lockCard("Great. Marked as known (+20 XP).");
};

review.onclick = ()=>{
if(graded) return;
this.flash.review += 1;
this.mistakes.push({q:card[0],your:"Need practice",correct:card[1],exp:card[3]});
this.persist();
lockCard("Added to Mistake Review for revision.");
};

next.onclick = ()=>{
this.index += 1;
if(this.index < cards.length){
this.loadFlashcard();
}else{
this.completeMode("Flashcards Revision",{xp:40,score:80,coins:15});
alert("Flashcards completed! Known: " + this.flash.known + " | Need Practice: " + this.flash.review);
this.backSubjects();
}
};
},

loadRapidFire(){
const cards = MCQ[this.subject];
const q = cards[this.index];
this.rapid.answered = false;
this.rapid.timeLeft = 12;

UI.title.textContent = "Rapid Fire " + (this.index + 1) + "/" + cards.length;
UI.content.innerHTML = "";

const stats = document.createElement("div");
stats.className = "stat-row";
const timer = document.createElement("span");
const streak = document.createElement("span");
const maxStreak = document.createElement("span");
const scoreNow = document.createElement("span");
timer.textContent = "Time: " + this.rapid.timeLeft + "s";
streak.textContent = "Streak: " + this.rapid.streak;
maxStreak.textContent = "Max Streak: " + this.rapid.maxStreak;
scoreNow.textContent = "Correct: " + this.rapid.correct;
stats.appendChild(timer);
stats.appendChild(streak);
stats.appendChild(maxStreak);
stats.appendChild(scoreNow);
UI.content.appendChild(stats);

const question = document.createElement("div");
question.className = "study-card";
question.innerHTML = "<p><b>" + q[0] + "</b></p>";
UI.content.appendChild(question);

q[2].forEach((option)=>{
const box = document.createElement("div");
box.className = "option";
box.textContent = option;
box.onclick = ()=>this.submitRapidAnswer(option,q,timer,streak,maxStreak,scoreNow,cards.length);
UI.content.appendChild(box);
});

this.stopActiveTimer();
this.activeTimer = setInterval(()=>{
this.rapid.timeLeft -= 1;
timer.textContent = "Time: " + this.rapid.timeLeft + "s";
if(this.rapid.timeLeft <= 0){
this.submitRapidAnswer(null,q,timer,streak,maxStreak,scoreNow,cards.length);
}
},1000);
},

submitRapidAnswer(option,q,timer,streak,maxStreak,scoreNow,total){
if(this.rapid.answered) return;
this.rapid.answered = true;
this.stopActiveTimer();

const choices = [...UI.content.querySelectorAll(".option")];
choices.forEach((choice)=>choice.onclick = null);

const isCorrect = option === q[1];
if(isCorrect){
this.rapid.streak += 1;
this.rapid.maxStreak = Math.max(this.rapid.maxStreak,this.rapid.streak);
this.rapid.correct += 1;
this.reward(40,80,10);
}else{
this.rapid.streak = 0;
this.mistakes.push({q:q[0],your:option || "No answer",correct:q[1],exp:q[3]});
this.persist();
}

timer.textContent = "Time: 0s";
streak.textContent = "Streak: " + this.rapid.streak;
maxStreak.textContent = "Max Streak: " + this.rapid.maxStreak;
scoreNow.textContent = "Correct: " + this.rapid.correct;

if(option){
const picked = choices.find((choice)=>choice.textContent === option);
if(picked) picked.classList.add(isCorrect ? "correct" : "wrong");
}
const correctChoice = choices.find((choice)=>choice.textContent === q[1]);
if(correctChoice) correctChoice.classList.add("correct");

const note = document.createElement("p");
note.className = "result-note";
note.innerHTML = "<b>Explanation:</b> " + q[3];
UI.content.appendChild(note);

const next = document.createElement("button");
next.className = "btn";
next.textContent = "Next";
next.onclick = ()=>{
this.index += 1;
if(this.index < total){
this.loadRapidFire();
}else{
if(this.rapid.maxStreak >= 4) this.unlockBadge("Rapid Fire Sprinter");
this.completeMode("Rapid Fire Quiz",{xp:70,score:140,coins:30});
alert("Rapid Fire completed! Correct: " + this.rapid.correct + "/" + total + " | Max Streak: " + this.rapid.maxStreak);
this.backSubjects();
}
};
UI.content.appendChild(next);
},

loadTrueFalse(){
const cards = MCQ[this.subject];
const q = cards[this.index];
const isTrue = Math.random() >= 0.5;
const shownAnswer = isTrue ? q[1] : this.pickWrongOption(q);
this.tf.currentIsTrue = isTrue;

UI.title.textContent = "True/False Drill " + (this.index + 1) + "/" + cards.length;
UI.content.innerHTML = "";

const stats = document.createElement("div");
stats.className = "stat-row";
stats.innerHTML = "<span>Correct: " + this.tf.correct + "</span><span>Wrong: " + this.tf.wrong + "</span>";
UI.content.appendChild(stats);

const claim = document.createElement("div");
claim.className = "study-card";
claim.innerHTML = "<p><b>Claim:</b> For the question \"" + q[0] + "\", the correct answer is \"" + shownAnswer + "\".</p>";
UI.content.appendChild(claim);

const actions = document.createElement("div");
actions.className = "action-row";
const trueBtn = document.createElement("button");
const falseBtn = document.createElement("button");
trueBtn.className = "btn small";
falseBtn.className = "btn small";
trueBtn.textContent = "True";
falseBtn.textContent = "False";
actions.appendChild(trueBtn);
actions.appendChild(falseBtn);
UI.content.appendChild(actions);

const note = document.createElement("p");
note.className = "result-note";
UI.content.appendChild(note);

let answered = false;
const evaluate = (studentChoice)=>{
if(answered) return;
answered = true;
trueBtn.disabled = true;
falseBtn.disabled = true;

const correctChoice = studentChoice === this.tf.currentIsTrue;
if(correctChoice){
this.tf.correct += 1;
this.reward(30,60,7);
note.textContent = "Correct. " + q[3];
}else{
this.tf.wrong += 1;
this.mistakes.push({
q:q[0] + " (True/False claim)",
your:studentChoice ? "True" : "False",
correct:this.tf.currentIsTrue ? "True" : "False",
exp:q[3] + " Correct answer is " + q[1] + "."
});
this.persist();
note.textContent = "Not correct. " + q[3];
}

const next = document.createElement("button");
next.className = "btn";
next.textContent = "Next";
next.onclick = ()=>{
this.index += 1;
if(this.index < cards.length){
this.loadTrueFalse();
}else{
this.completeMode("True/False Drill",{xp:50,score:100,coins:20});
alert("True/False drill completed! Correct: " + this.tf.correct + " | Wrong: " + this.tf.wrong);
this.backSubjects();
}
};
UI.content.appendChild(next);
};

trueBtn.onclick = ()=>evaluate(true);
falseBtn.onclick = ()=>evaluate(false);
},

loadConceptAdventure(){
const deck = CONCEPT_ADVENTURE[this.subject];
const card = deck[this.index];
this.concept.shieldArmed = false;
UI.title.textContent = "Concept Adventure " + (this.index + 1) + "/" + deck.length;
UI.content.innerHTML = "";

const stats = document.createElement("div");
stats.className = "stat-row";
stats.innerHTML = "<span>Stars: " + this.concept.stars + "</span><span>Combo: " + this.concept.combo + "</span><span>Coins: " + this.save.coins + "</span>";
UI.content.appendChild(stats);

const story = document.createElement("div");
story.className = "study-card";
story.innerHTML = "<h4>" + card.concept + "</h4><p><b>Story Hook:</b> " + card.story + "</p><span class=\"memory-code\">Memory Code: " + card.mnemonic + "</span><p><b>Challenge:</b> " + card.challenge + "</p>";
UI.content.appendChild(story);

const actions = document.createElement("div");
actions.className = "action-row";
const hint = document.createElement("button");
hint.className = "btn small";
hint.textContent = "Visual Hint";
const shield = document.createElement("button");
shield.className = "btn small";
shield.textContent = "Shield Spell (-20 coins)";
actions.appendChild(hint);
actions.appendChild(shield);
UI.content.appendChild(actions);

const note = document.createElement("p");
note.className = "result-note";
UI.content.appendChild(note);

hint.onclick = ()=>{
note.textContent = "Visual Hint: " + card.visual;
};

shield.onclick = ()=>{
if(this.concept.shieldArmed){
note.textContent = "Shield already armed for this mission.";
return;
}
if(!this.spendCoins(20)) return;
this.concept.shieldArmed = true;
note.textContent = "Shield armed. Next wrong answer will not break combo.";
};

card.options.forEach((option)=>{
const box = document.createElement("div");
box.className = "option";
box.textContent = option;
box.onclick = ()=>this.checkConceptAnswer(box,option,card,deck.length);
UI.content.appendChild(box);
});
},

checkConceptAnswer(box,option,card,total){
const options = [...UI.content.querySelectorAll(".option")];
options.forEach((choice)=>choice.onclick = null);
const correctBox = options.find((choice)=>choice.textContent === card.answer);
let message = "";

if(option === card.answer){
box.classList.add("correct");
this.concept.combo += 1;
const earnedStars = this.concept.combo > 1 ? 2 : 1;
this.concept.stars += earnedStars;
this.reward(90,170,20);
message = "Correct. " + card.takeaway + " (+" + earnedStars + " star)";
}else{
box.classList.add("wrong");
if(correctBox) correctBox.classList.add("correct");
if(this.concept.shieldArmed){
message = "Shield saved your combo. " + card.takeaway;
this.concept.shieldArmed = false;
}else{
this.concept.combo = 0;
this.mistakes.push({q:card.challenge,your:option,correct:card.answer,exp:card.takeaway});
this.persist();
message = "Keep going. " + card.takeaway;
}
}

const note = document.createElement("p");
note.className = "result-note";
note.textContent = message;
UI.content.appendChild(note);

const next = document.createElement("button");
next.className = "btn";
next.textContent = "Next Mission";
next.onclick = ()=>{
this.index += 1;
if(this.index < total){
this.loadConceptAdventure();
}else{
const maxStars = total * 2;
if(this.concept.stars >= Math.ceil(maxStars * 0.7)){
this.unlockBadge(this.subject + " Concept Champion");
}
this.completeMode("Concept Adventure",{xp:120,score:220,coins:40});
alert("Concept Adventure complete! Stars: " + this.concept.stars + "/" + maxStars);
this.backSubjects();
}
};
UI.content.appendChild(next);
},

startBossBattle(){
this.boss = {
hp:3,
maxHp:3,
round:0,
correct:0,
totalRounds:5,
pool:this.buildBossPool(this.subject).slice(0,5),
fiftyUsed:false
};
this.loadBossBattleRound();
},

loadBossBattleRound(){
if(this.boss.hp <= 0){
this.loseBoss();
return;
}
if(this.boss.round >= this.boss.totalRounds){
this.winBoss();
return;
}

const q = this.boss.pool[this.boss.round];
this.boss.fiftyUsed = false;
UI.title.textContent = "Boss Battle Wave " + (this.boss.round + 1) + "/" + this.boss.totalRounds;
UI.content.innerHTML = "";

const stats = document.createElement("div");
stats.className = "stat-row";
const heart = document.createElement("span");
heart.className = "boss-health";
heart.textContent = "HP: " + this.boss.hp + "/" + this.boss.maxHp;
stats.appendChild(heart);
const stat2 = document.createElement("span");
stat2.textContent = "Correct: " + this.boss.correct;
const stat3 = document.createElement("span");
stat3.textContent = "Coins: " + this.save.coins;
stats.appendChild(stat2);
stats.appendChild(stat3);
UI.content.appendChild(stats);

const panel = document.createElement("div");
panel.className = "study-card";
panel.innerHTML = "<p><b>" + q.q + "</b></p>";
UI.content.appendChild(panel);

const actions = document.createElement("div");
actions.className = "action-row";
const fifty = document.createElement("button");
fifty.className = "btn small";
fifty.textContent = "Use 50-50 (-25 coins)";
actions.appendChild(fifty);
UI.content.appendChild(actions);

const optionBoxes = [];
q.options.forEach((option)=>{
const box = document.createElement("div");
box.className = "option";
box.textContent = option;
box.onclick = ()=>this.checkBossAnswer(box,option,q);
optionBoxes.push(box);
UI.content.appendChild(box);
});

fifty.onclick = ()=>{
if(this.boss.fiftyUsed){
FrontPage.toast("50-50 already used in this wave.");
return;
}
if(!this.spendCoins(25)) return;
this.boss.fiftyUsed = true;
const wrongBoxes = optionBoxes.filter((box)=>box.textContent !== q.answer);
this.shuffle(wrongBoxes).slice(0,2).forEach((box)=>box.classList.add("hidden"));
FrontPage.toast("Two wrong options removed.");
};
},

checkBossAnswer(box,option,q){
const optionBoxes = [...UI.content.querySelectorAll(".option")];
optionBoxes.forEach((item)=>item.onclick = null);

if(option === q.answer){
box.classList.add("correct");
this.boss.correct += 1;
this.reward(130,260,35);
}else{
box.classList.add("wrong");
const correct = optionBoxes.find((item)=>item.textContent === q.answer);
if(correct) correct.classList.add("correct");
this.boss.hp -= 1;
this.mistakes.push({q:q.q,your:option,correct:q.answer,exp:q.exp});
this.persist();
}

const note = document.createElement("p");
note.className = "result-note";
note.innerHTML = "<b>Boss Hint:</b> " + q.exp;
UI.content.appendChild(note);

const next = document.createElement("button");
next.className = "btn";
next.textContent = this.boss.hp <= 0 ? "See Result" : "Next Wave";
next.onclick = ()=>{
if(this.boss.hp <= 0){
this.loseBoss();
return;
}
this.boss.round += 1;
this.loadBossBattleRound();
};
UI.content.appendChild(next);
},

winBoss(){
this.save.bossWins += 1;
if(this.boss.correct >= 4) this.unlockBadge(this.subject + " Boss Slayer");
this.reward(260,520,120);
this.completeMode("Boss Battle");
alert("Boss defeated! Rewards: +260 XP, +120 coins.");
this.backSubjects();
},

loseBoss(){
this.completeMode("Boss Attempt",{xp:30,score:60,coins:10});
alert("Boss battle lost. Try again with more coins and power-ups.");
this.backSubjects();
},

showMistakes(){
this.stopActiveTimer();
UI.menu.classList.add("hidden");
UI.mistakes.classList.remove("hidden");
UI.mistakeList.innerHTML = "";
if(this.mistakes.length === 0){
UI.mistakeList.innerHTML = "<p>No mistakes yet.</p>";
return;
}
const badgeRow = document.createElement("div");
badgeRow.className = "badge-row";
this.save.badgeList.slice(-5).forEach((badge)=>{
const chip = document.createElement("span");
chip.className = "badge-chip";
chip.textContent = badge;
badgeRow.appendChild(chip);
});
if(badgeRow.children.length > 0){
UI.mistakeList.appendChild(badgeRow);
}
this.mistakes.forEach((m)=>{
const card = document.createElement("div");
card.className = "card";
card.innerHTML = "<b>Q:</b> " + m.q + "<br>Your: " + m.your + "<br>Correct: " + m.correct + "<br>Hint: " + m.exp;
UI.mistakeList.appendChild(card);
});
},

backMenuFromMistakes(){
this.stopActiveTimer();
UI.mistakes.classList.add("hidden");
UI.menu.classList.remove("hidden");
},

backSubjects(){
this.stopActiveTimer();
UI.game.classList.add("hidden");
UI.subjects.classList.remove("hidden");
}
};

window.FrontPage = FrontPage;
window.Game = Game;
Game.init();
