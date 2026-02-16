let count = 0;

const countEl = document.getElementById("count");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");

function updateCount() {
  countEl.textContent = count;
}

incrementBtn.addEventListener("click", function () {
  count = count + 1;
  updateCount();
});

decrementBtn.addEventListener("click", function () {
  count = count - 1;
  updateCount();
});

updateCount();
