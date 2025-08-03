let string = "";
let buttons = document.querySelectorAll('.button');
const input1 = document.querySelector('.input1');
const input2 = document.querySelector('.input2');
const operators = ['+', '-', '*', '/', '%'];

function isOperator(char) {
  return ['+', '-', '*', '/'].includes(char);
}

Array.from(buttons).forEach((button) => {
  button.addEventListener('click', (e) => {
    const value = e.target.innerHTML;

    if (value === '=') {
      try {
        string = eval(string).toString();
        input2.value = '= ' + string;
      } catch {
        input2.value = 'ERROR';
      }
      return;
    } 
    if (value === 'AC') {
      string = "";
      input1.value = "";
      input2.value = "";
      return;
    }

    if (value === 'X') {
      newChar = '*';
    } else if (value === '%') {
      // Convert last number to a percentage
      let match = string.match(/(\d+\.?\d*)$/); // match last number
      if (match) {
        let lastNumber = match[0];
        let converted = `(${lastNumber}/100)`;
        string = string.slice(0, -lastNumber.length) + converted;
        input1.value = string;
      }
      return;
    } else {
      newChar = value;
    }

    // prevent two operators in a row
    if (
      isOperator(newChar) &&
      isOperator(string[string.length - 1])
    ) {
      input2.value = 'ERROR';
      return;
    }

    string += newChar;
    input1.value = string;
    input2.value = '';
  });
});
