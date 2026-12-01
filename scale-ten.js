const SCALES = {
  ten: {
    max: 10,
    grades: [{
      label: "O  (10.00)",
      value: 10
    }, {
      label: "A+ (9.00)",
      value: 9
    }, {
      label: "A  (8.00)",
      value: 8
    }, {
      label: "B+ (7.00)",
      value: 7
    }, {
      label: "B  (6.00)",
      value: 6
    }, {
      label: "C  (5.00)",
      value: 5
    }, {
      label: "P  (4.00)",
      value: 4
    }, {
      label: "F  (0.00)",
      value: 0
    }]
  }
};
let currentScale = "ten",
  semesterCount = 0,
  sgpaRowCount = 0;
document.addEventListener("DOMContentLoaded", initCalculator);
