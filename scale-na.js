const SCALES = {
  na: {
    max: 4,
    grades: [{
      label: "A  (4.00)",
      value: 4
    }, {
      label: "A− (3.70)",
      value: 3.7
    }, {
      label: "B+ (3.30)",
      value: 3.3
    }, {
      label: "B  (3.00)",
      value: 3
    }, {
      label: "B− (2.70)",
      value: 2.7
    }, {
      label: "C+ (2.30)",
      value: 2.3
    }, {
      label: "C  (2.00)",
      value: 2
    }, {
      label: "C− (1.70)",
      value: 1.7
    }, {
      label: "D+ (1.30)",
      value: 1.3
    }, {
      label: "D  (1.00)",
      value: 1
    }, {
      label: "F  (0.00)",
      value: 0
    }]
  }
};
let currentScale = "na",
  semesterCount = 0,
  sgpaRowCount = 0;
document.addEventListener("DOMContentLoaded", initCalculator);
