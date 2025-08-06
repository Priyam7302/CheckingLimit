let text = document.querySelector("textarea");
console.log(text);

let p = document.querySelector("p");

function findLimit() {
  p.innerText = text.value.length;
  if (text.value.length >= 20) {
    p.style.color = "black";
  } else {
    p.style.color = "red";
  }
}

text.addEventListener("keyup", findLimit);
