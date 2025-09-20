import { runCorrected } from './correctedLogic.js'; 

let currentStep = 0;
let solutionSteps = []; 

const leftBank = document.getElementById('left-people');
const rightBank = document.getElementById('right-people');
const boat = document.getElementById('boat');
const boatPeople = document.getElementById('boat-people');
const stepInfo = document.getElementById('step-info');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function updateDisplay() {
    if (solutionSteps.length === 0 || currentStep < 0 || currentStep >= solutionSteps.length) {
        return;
    }

    const state = solutionSteps[currentStep];

    leftBank.innerHTML = '';
    rightBank.innerHTML = '';
    boatPeople.innerHTML = '';

    for (let i = 0; i < state.MA; i++) {
        const p = document.createElement('div');
        p.className = 'person missionary';
        leftBank.appendChild(p);
    }
    for (let i = 0; i < state.CA; i++) {
        const p = document.createElement('div');
        p.className = 'person cannibal';
        leftBank.appendChild(p);
    }

    for (let i = 0; i < state.MB; i++) {
        const p = document.createElement('div');
        p.className = 'person missionary';
        rightBank.appendChild(p);
    }
    for (let i = 0; i < state.CB; i++) {
        const p = document.createElement('div');
        p.className = 'person cannibal';
        rightBank.appendChild(p);
    }
    
    for (let i = 0; i < state.SM; i++) {
        const p = document.createElement('div');
        p.className = 'person missionary';
        boatPeople.appendChild(p);
    }
    for (let i = 0; i < state.SC; i++) {
        const p = document.createElement('div');
        p.className = 'person cannibal';
        boatPeople.appendChild(p);
    }

    if (state.SA === 1) {
        boat.className = 'left';
    } else {
        boat.className = 'right';
    }

    stepInfo.textContent = `Paso ${currentStep + 1} de ${solutionSteps.length}`;
    
    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentStep === solutionSteps.length - 1;
}

nextBtn.addEventListener('click', () => {
    if (currentStep < solutionSteps.length - 1) {
        currentStep++;
        updateDisplay();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        updateDisplay();
    }
});


try {
    const data = runCorrected();
    if (data.error) {
        console.error('Error:', data.error);
        stepInfo.textContent = 'Error al encontrar una solución.';
    } else {
        const path = [];
        let link = -1;

        for (let i = data.length - 1; i >= 0; i--) {
            const node = data[i];

            if (i === data.length - 1 || node.no === link) {
                path.push(node);
                console.log("No. " + node.no + " | Parent: " + node.parent + " | State: { MA: " + node.MA + ", MB: " + node.MB + ", CA: " + node.CA + ", CB: " + node.CB + ", SA: " + node.SA + " }");
                link = node.parent; 
            }
        }
        
        solutionSteps = path.reverse();
        
        updateDisplay();
    }
} catch (error) {
    console.error('Error:', error);
    stepInfo.textContent = 'Error al procesar los datos.';
}