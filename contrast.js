var ColorContrastChecker = require("color-contrast-checker");
var ccc = new ColorContrastChecker();

var color1 = "#FFFFFF";
var color2 = "#000000";

if (ccc.isLevelAA(color1, color2, 14)) {
  console.log("Valid Level AA");
} else {
  console.log("Invalid Contrast");
}
