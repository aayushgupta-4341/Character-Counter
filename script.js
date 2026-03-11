const textarea = document.getElementById("textarea");
const charCount = document.getElementById("charCount");
const progressBar = document.getElementById("progressBar");
const limitInput = document.getElementById("limitInput");
const maxLimit = document.getElementById("maxLimit");

let maxLength = limitInput.value;
textarea.setAttribute("maxlength", maxLength);

limitInput.addEventListener("input", () => {
maxLength = limitInput.value;
maxLimit.innerText = "/ " + maxLength;
textarea.setAttribute("maxlength", maxLength);
});

textarea.addEventListener("input", () => {
let text = textarea.value;
if(text.length > maxLength){
textarea.value = text.substring(0, maxLength);
}

let length = textarea.value.length;
charCount.innerText = length;
let percent = (length / maxLength) * 100;
progressBar.style.width = percent + "%";


if(percent < 50){
progressBar.style.background = "green";
}
else if(percent < 70){
progressBar.style.background = "yellow";
}
else if(percent < 90){
progressBar.style.background = "orange";
}
else{
progressBar.style.background = "red";
}

});