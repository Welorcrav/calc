const submit = document.getElementById('submit')
const input = document.getElementById('input')
const input1 = document.getElementById('input1')
const input2 = document.getElementById('input2')

function calc1() {
  const inputValue = Number(input.value);
  if (inputValue) {
    const result = inputValue + 10;
    console.log(result);
    input.value = "";
  }
}


const calc2 = function () {
  const input1Value = Number(input1.value);
  if (input1Value) {
    const result1 = input1Value + 10;
    console.log(result1);
    input1.value = "";
  }
}

const calc3 = () => {
  const input2Value = Number(input2.value);
  if (input2Value) {
    const result2 = input2Value + 10;
    console.log(result2);
    input2.value = "";
  }
}

submit.addEventListener('click', function (e) {
  e.preventDefault();
  calc1();
  calc2();
  calc3()
})
