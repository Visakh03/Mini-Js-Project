// Student Grade Categorizer

function getgrade(grade) {
  if (grade >= 90 && grade <= 100) return "A Grade";
  else if (grade >= 80 && grade <= 90) return "B Grade";
  else if (grade >= 70 && grade <= 80) return "C Grade";
  else if (grade >= 60 && grade <= 70) return "D Grade";
  else if (grade <= 60) return "Fail";
  else return " Invalid Grade Catagory";
}

let grade = 70
console.log(getgrade(grade));
