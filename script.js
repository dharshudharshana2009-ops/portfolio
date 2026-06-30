function showPage(id){
  document.querySelectorAll(".page")
  .forEach(p => p.classList.remove("active"));

  document.getElementById(id).classList.add("active");
}

showPage("home");

function submitForm(){
  alert("Message sent successfully ✨");
  return false;
}

const text = "AI Student | Exploring Artificial Intelligence with Interest in IAS & Governance Systems ⚖️";
let i = 0;

function type(){
  if(i < text.length){
    document.querySelector(".typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 80);
  }
}
type();

particlesJS("particles-js", {
  particles: {
    number: { value: 60 },
    color: { value: "#a855f7" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    move: { speed: 2 }
  }
});