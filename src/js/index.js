
let firstSlideContainer = 
document.getElementsByClassName("slide--content")[0];

let secondSlideContainer = 
document.getElementsByClassName("slide--content--one")[0];

let secondCanvas = 
document.getElementsByClassName("second--canvas")[0];

let messageCanvas = 
document.getElementsByClassName("message--canvas")[0];

secondSlideContainer.setAttribute("style","display:none");
messageCanvas.setAttribute("style","display:none");
secondCanvas.setAttribute("style","display:none");

let thirdCanvas = 
document.getElementsByClassName("third--canvas")[0];

let memoryCanvas = 
document.getElementsByClassName("memory--canvas")[0];

thirdCanvas.setAttribute("style","display:none");
memoryCanvas.setAttribute("style","display:none");



let containerToggleOne = setTimeout(function(){
	firstSlideContainer.setAttribute("style","display:none");
	secondSlideContainer.setAttribute("style","display:block");
},2500);


let removeFirstSlide = setTimeout(function(){
	document.getElementsByClassName("first--slide")[0].setAttribute("style","display:none;")
	messageCanvas.setAttribute("style","display:block");
},6500);

let removeMessageCanvas = setTimeout(function(){
	messageCanvas.setAttribute("style","display:none");
	secondCanvas.setAttribute("style","display:block");
},16000);

let removeSecondCanvas = setTimeout(function(){
	secondCanvas.setAttribute("style","display:none");
	thirdCanvas.setAttribute("style","display:block")
},19500);

let showMemoryCanvas = setTimeout(function(){
	thirdCanvas.setAttribute("style","display:none");
	memoryCanvas.setAttribute("style","display:block");
},27500);

let memorySlides = Array.from(document.getElementsByClassName("memory--slide"));
let activeMemorySlide = 0;
let memorySlideLocked = false;
let touchStartY = 0;
let wheelDeltaTotal = 0;
let lastMemorySlideTime = 0;
const memorySlideCooldown = 1250;

function goToMemorySlide(direction){
	let now = Date.now();

	if (
		memorySlideLocked ||
		memoryCanvas.style.display === "none" ||
		now - lastMemorySlideTime < memorySlideCooldown
	) {
		return;
	}

	let nextSlide = activeMemorySlide + direction;

	if (nextSlide < 0 || nextSlide >= memorySlides.length) {
		return;
	}

	memorySlideLocked = true;
	lastMemorySlideTime = now;
	activeMemorySlide = nextSlide;
	replayMemoryCaption(memorySlides[activeMemorySlide]);
	memorySlides[activeMemorySlide].scrollIntoView({
		behavior:"smooth",
		block:"start"
	});

	setTimeout(function(){
		memorySlideLocked = false;
	},memorySlideCooldown);
}

function replayMemoryCaption(slide){
	let caption = slide.querySelector(".memory--caption p");

	if (!caption) {
		return;
	}

	caption.style.animation = "none";
	caption.offsetHeight;
	caption.style.animation = "";
}

memoryCanvas.addEventListener("wheel", function(event){
	event.preventDefault();

	if (memorySlideLocked) {
		return;
	}

	wheelDeltaTotal += event.deltaY;

	if (Math.abs(wheelDeltaTotal) < 120) {
		return;
	}

	goToMemorySlide(wheelDeltaTotal > 0 ? 1 : -1);
	wheelDeltaTotal = 0;
}, { passive:false });

memoryCanvas.addEventListener("touchstart", function(event){
	touchStartY = event.touches[0].clientY;
}, { passive:true });

memoryCanvas.addEventListener("touchmove", function(event){
	event.preventDefault();
}, { passive:false });

memoryCanvas.addEventListener("touchend", function(event){
	let touchEndY = event.changedTouches[0].clientY;
	let swipeDistance = touchStartY - touchEndY;

	if (Math.abs(swipeDistance) > 45) {
		goToMemorySlide(swipeDistance > 0 ? 1 : -1);
	}
}, { passive:true });
