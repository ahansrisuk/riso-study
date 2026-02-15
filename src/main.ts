import "./style.css";

const colors = [
  "bg-black",
  "bg-bright-red",
  "bg-blue",
  "bg-green",
  "bg-yellow",
  "bg-fluorescent-pink",
  "bg-mint",
  "bg-metallic-gold",
  "bg-cornflower",
  "bg-orange",
  "bg-orchid",
  "bg-hunter-green",
  "bg-sunflower",
];

const opacityGrades = ["1", "0.75", "0.5", "0.25"];
const palette = document.getElementById("palette");

const colorDivs = colors.map((color) => {
  const gradedColorDivs = opacityGrades.map((opacity) => {
    const colorDiv = createColorDiv(color);
    colorDiv.style.opacity = opacity;

    return colorDiv;
  });

  return gradedColorDivs;
});

colorDivs.forEach((colorDiv) => {
  const colorRow = document.createElement("div");
  colorRow.style = "display: flex";
  colorDiv.forEach((grade) => colorRow.appendChild(grade));
  palette?.appendChild(colorRow);
});

function createColorDiv(color: string) {
  const div = document.createElement("div");
  div.style = "height: 40px; width:40px";
  div.classList.add(color);

  return div;
}
