const buttons = document.querySelectorAll(".songs>button");
const playlist = document.getElementById("playlist");
const message = document.getElementById("message");
const clear = document.getElementById("clear");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const songLi = document.createElement("li");
    songLi.textContent = button.textContent;
    songLi.classList.add("list-song");
    songLi.dataset.artist = button.dataset.artist;
    songLi.addEventListener("click", () => {
      message.textContent = `Artist : ${songLi.dataset.artist}`;
    });

    playlist.append(songLi);
  });
});
clear.addEventListener("click", () => {
  playlist.replaceChildren();
  message.textContent = "";
});
