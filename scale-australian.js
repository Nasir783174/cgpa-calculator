const SCALES = {
  australian: {
    max: 7,
    grades: [{
      label: "HD (7.00)",
      value: 7
    }, {
      label: "D (6.00)",
      value: 6
    }, {
      label: "CR (5.00)",
      value: 5
    }, {
      label: "P (4.00)",
      value: 4
    }, {
      label: "F (0.00)",
      value: 0
    }]
  }
};
let currentScale = "australian",
  semesterCount = 0,
  sgpaRowCount = 0;
document.addEventListener("DOMContentLoaded", initCalculator);
