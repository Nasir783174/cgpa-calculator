const SCALES = {
  canadian: {
    max: 4.33,
    grades: [{
      label: "A+ (4.33)",
      value: 4.33
    }, {
      label: "A  (4.00)",
      value: 4
    }, {
      label: "A− (3.67)",
      value: 3.67
    }, {
      label: "B+ (3.33)",
      value: 3.33
    }, {
      label: "B  (3.00)",
      value: 3
    }, {
      label: "B− (2.67)",
      value: 2.67
    }, {
      label: "C+ (2.33)",
      value: 2.33
    }, {
      label: "C  (2.00)",
      value: 2
    }, {
      label: "C− (1.67)",
      value: 1.67
    }, {
      label: "D+ (1.33)",
      value: 1.33
    }, {
      label: "D  (1.00)",
      value: 1
    }, {
      label: "F  (0.00)",
      value: 0
    }]
  }
};
let currentScale = "canadian",
  semesterCount = 0,
  sgpaRowCount = 0;
document.addEventListener("DOMContentLoaded", initCalculator);
