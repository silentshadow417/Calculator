let string = ""; 
let buttons = document.querySelectorAll('.button');
document.querySelector('input').value = "";

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        let currentText = e.target.innerHTML.trim(); 

        if (currentText == '=') {
            try {
                let checkString = string.replaceAll('÷', '/');
                if (checkString.trim() !== "") {
                    string = eval(checkString).toString(); 
                    document.querySelector('input').value = string;
                }
            }
            catch (err) {
                document.querySelector('input').value = "Error";
                string = "";
            }
        }
        else if (currentText == 'C') {
            string = "";
            document.querySelector('input').value = string;
        }
        else if (currentText == '%') {
            try {
                if (string != "") {
                    string = (eval(string.replaceAll('÷', '/')) / 100).toString();
                    document.querySelector('input').value = string;
                }
            }
            catch (err) {
                document.querySelector('input').value = "Error";
                string = "";           
            }
        }
        else if (e.target.classList.contains('backspace') || (currentText == '⌫' || (currentText.length > 1 && currentText !== '00'))) {
            string = string.slice(0, -1);
            document.querySelector('input').value = string;
        }
        else {
            console.log(e.target);
            string = string + currentText;
            document.querySelector('input').value = string;
        }
    });
});