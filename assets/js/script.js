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
const buttonVolts = document.createElement('button');
    buttonVolts.classList.add('buttonVolts');
    buttonVolts.innerText = 'Voltage (V)';
    div1.appendChild(buttonVolts);

const buttonCurrent = document.createElement('button');
    buttonCurrent.classList.add('buttonCurrent');
    buttonCurrent.innerText = 'Current (I)';
    div1.appendChild(buttonCurrent);

const buttonResistence = document.createElement('button');
    buttonResistence.classList.add('buttonResistence');
    buttonResistence.innerText = 'Resistence (R)'
    div1.appendChild(buttonResistence);
