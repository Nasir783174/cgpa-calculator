const SCALES = {
  nigerian: {
    max: 5,
    grades: [{
      label: "A  (5.00)",
      value: 5
    }, {
      label: "B  (4.00)",
      value: 4
    }, {
      label: "C  (3.00)",
      value: 3
    }, {
      label: "D  (2.00)",
      value: 2
    }, {
      label: "E  (1.00)",
      value: 1
    }, {
      label: "F  (0.00)",
      value: 0
    }]
  }
};
let currentScale = "nigerian",
  semesterCount = 0,
  sgpaRowCount = 0;
document.addEventListener("DOMContentLoaded", initCalculator);
