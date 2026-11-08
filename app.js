console.log("Cozy Cafe Javascript is connected!!");




//Part 1:
const mainTitleEl = document.getElementById("main-title");
mainTitleEl.textContent = "Welcome to the Cozy Cafe";





//Part 2:
const highlightTitleEls = document.querySelectorAll(".highlight-title");
highlightTitleEls.forEach( (highlightTitleEl) => {
    console.log(highlightTitleEl.textContent);
    highlightTitleEl.style.fontStyle = "italic";
} );

const pQuoteElement = document.querySelector("#quote-of-the-day");
pQuoteElement.innerHTML = `My God, it is enough honor for me to be your servant, and it is enough pride for me to have you as my Lord. You are as I love, so make me as you love. 
                          <strong> - Ali ibn Abi Talib </strong>`;
                            
pQuoteElement.innerHTML += " </br> </br> إلهي كفى بي عزاً أن أكون لك عبداً ، و كفى بي فخراً أن تكون لي رباً ، أنت كما أحب فاجعلني كما تحب. <strong> - علي بن ابي طالب </strong>";
pQuoteElement.classList.add("featured");





//Part 3:
const imgMainPhoto = document.getElementById("main-photo");
imgMainPhoto.getAttribute("src");
console.log(imgMainPhoto);

imgMainPhoto.setAttribute("src" , "./assets/berry-cake.jpg");
imgMainPhoto.setAttribute("alt" , "A berry cake served at the cafe");





//Part 4:
const changeBgColorBtn = document.querySelector("#bg-color-btn");
const bodyElement = document.querySelector("body");
const handleBackgroundChange = () => {
    bodyElement.style.color = "lightsteelblue";
}
changeBgColorBtn.addEventListener("click", handleBackgroundChange);





//Part 5:
const roseLatteEl = document.querySelector("#rose-latte");
roseLatteEl.textContent = "Available";
const pistachioCroissantEl = document.getElementById("croissant");
pistachioCroissantEl.textContent = "Sold Out";
const lotusCheescakeEl = document.querySelector("#cheesecake");
lotusCheescakeEl.textContent = "Available";

const roseLatteButtonEl = document.getElementById("0");
roseLatteButtonEl.addEventListener("click", () => {
    roseLatteEl.textContent = "Sold Out";
});
const pistachioCroissantButtonEl = document.getElementById("1");
pistachioCroissantButtonEl.addEventListener("click", () => {
    pistachioCroissantEl.textContent = "Sold Out";
});
const lotusCheescakeButtonEl = document.getElementById("2");
lotusCheescakeButtonEl.addEventListener("click", () => {
    lotusCheescakeEl.textContent = "Sold Out";
});


