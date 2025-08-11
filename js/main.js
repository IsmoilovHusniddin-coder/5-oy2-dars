let added_list = document.getElementById("added_list");
let lists = document.querySelector(".lists");

const added_btn = () => {
  let list = document.createElement("div");
  list.classList.add("list");
  list.innerHTML = `<span><i class="checked fa-solid fa-check-double"></i></span>${prompt(
    "Reja kiriting"
  )} <i class="del fa-solid fa-pencil"></i>`;
  lists.append(list);
};
added_list.addEventListener("click", added_btn);

lists.addEventListener("click", (e) => {
  if (e.target.classList.contains("del")) {
    e.target.parentElement.remove();
  }
});

lists.addEventListener("click", (e) => {
  if (e.target.classList.contains("checked")) {
    let icon = e.target;
    if (icon.classList.contains("fa-check-double")) {
      icon.classList.remove("fa-check-double");
      icon.classList.add("fa-x");
    } else {
      icon.classList.remove("fa-x");
      icon.classList.add("fa-check-double");
    }
  }
});

let time = document.getElementsByClassName("time")[0];
let start = document.getElementsByClassName("start")[0];
let stop = document.getElementsByClassName("stop")[0];

let timer;

start.addEventListener("click", () => {
  clearInterval(timer);
  timer = setInterval(() => {
    time.textContent = parseInt(time.textContent) + 1;
  }, 1000);
});
stop.addEventListener("click", () => {
  clearInterval(timer);
  time.textContent = "00";
});
