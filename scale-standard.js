const SCALES = {
  standard: {
    max: 4,
    grades: [{
      label: "A+ (4.00)",
      value: 4
    }, {
      label: "A  (3.75)",
      value: 3.75
    }, {
      label: "A− (3.50)",
      value: 3.5
    }, {
      label: "B+ (3.25)",
      value: 3.25
    }, {
      label: "B  (3.00)",
      value: 3
    }, {
      label: "B− (2.75)",
      value: 2.75
    }, {
      label: "C+ (2.50)",
      value: 2.5
    }, {
      label: "C  (2.25)",
      value: 2.25
    }, {
      label: "D  (2.00)",
      value: 2
    }, {
      label: "F  (0.00)",
      value: 0
    }]
  }
};
let currentScale = "standard",
  semesterCount = 0,
  sgpaRowCount = 0;
document.addEventListener("DOMContentLoaded", initCalculator);
