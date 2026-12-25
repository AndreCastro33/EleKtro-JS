const section = document.querySelector('.sec');
const div1 = document.querySelector('.div1');
// Title
const titleContainer = document.createElement('div');
    titleContainer.classList.add('title01Container');
    section.appendChild(titleContainer);

const title01 = document.createElement('h1');
    title01.classList.add('title01');
    title01.innerText = 'Measures:';
    titleContainer.appendChild(title01);
// Buttons
function showMenu() {
const buttonVolts = document.createElement('button');
    buttonVolts.classList.add('buttonVolts');
    buttonVolts.innerText = 'Voltage (V)';
    div1.appendChild(buttonVolts);

const buttonCurrent = document.createElement('button');
    buttonCurrent.classList.add('buttonCurrent');
    buttonCurrent.innerText = 'Current (I)';
    div1.appendChild(buttonCurrent);

const buttonResistance = document.createElement('button');
    buttonResistance.classList.add('buttonResistence');
    buttonResistance.innerText = 'Resistance (R)'
    div1.appendChild(buttonResistance);

buttonVolts.addEventListener('click', voltsScreen) // Button volts
}
// Actions
function voltsScreen() {   // Button volts function
    div1.innerHTML = '';
    const divResult = document.createElement('div');
    divResult.classList.add('divResult');

    const titleVolts = document.createElement('h2');   // Title Volts
        titleVolts.innerText = 'Volts';
        titleVolts.style.textAlign = 'center';
        titleVolts.style.margin = '0';
        divResult.appendChild(titleVolts);

    const inputContainers = document.createElement('div');   // Div containers
        inputContainers.classList.add('inputContainers');

    const divRes = document.createElement('div');   // Div resistance
        const res = document.createElement('h3');
        res.innerText = 'Resistance (R):';
        divRes.appendChild(res);

        const boxVoltsR = document.createElement('input');
        boxVoltsR.type = 'number';
        boxVoltsR.classList.add('textVoltsR');
        divRes.appendChild(boxVoltsR);
        
        inputContainers.appendChild(divRes);

        const x = document.createElement('span');   // Multiple sign
        x.innerText = 'X';
        x.classList.add('multipleSign');
        inputContainers.appendChild(x);
    
    const divCur = document.createElement('div');   // Div current
    const cur = document.createElement('h3');
        cur.innerText = 'Current (I):';
        divCur.appendChild(cur);

    const boxVoltsI = document.createElement('input');
        boxVoltsI.type = 'number'; 
        boxVoltsI.classList.add('textVoltsI');
        divCur.appendChild(boxVoltsI);

        inputContainers.appendChild(divCur);
    
    divResult.appendChild(inputContainers);

    const calcButtonV = document.createElement('button');   // Calculate button
        calcButtonV.classList.add('calcButtonV');
        calcButtonV.innerText = 'Calculate';
        
        divResult.appendChild(calcButtonV);

    const divTextResult = document.createElement('div');   // Result text
        divTextResult.classList.add('divTextResult');
        divResult.appendChild(divTextResult);

    calcButtonV.addEventListener('click', () => {
        divTextResult.innerHTML = '';

        const resistence = boxVoltsR.value;
        const current = boxVoltsI.value;
        const calcResult = resistence * current;
            
        const textResult = document.createElement('h1');
            textResult.innerText = `${calcResult} Volts`;
            textResult.style.textAlign = 'center';
            textResult.style.margin = '0';
            divTextResult.appendChild(textResult);
        });

        const backButtonV = document.createElement('button');   // Back button
            backButtonV.classList.add('backButtonV');
            backButtonV.innerText = 'Back';
            divResult.appendChild(backButtonV);

        backButtonV.addEventListener('click', () => {
            div1.innerHTML = '';
            showMenu();
        });

    div1.appendChild(divResult);
};
showMenu();
