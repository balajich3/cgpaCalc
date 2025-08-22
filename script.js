// ======= Tabs Functionality =======
const tabBtns = document.querySelectorAll('.tab-btn');
const tabs = document.querySelectorAll('.tab');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const target = btn.getAttribute('data-tab');
    tabs.forEach(t => t.classList.remove('active-tab'));
    document.getElementById(target).classList.add('active-tab');
  });
});

// ======= Method 1: Subjects-based CGPA =======
const form = document.querySelector('.form');
const addBtn = document.getElementById('add-subject');
const calculateBtn = document.getElementById('calculate');
const resetBtn = document.getElementById('reset');
const cgpaDisplay = document.getElementById('cgpa');

// Add new subject row
addBtn.addEventListener('click', () => {
  const row = document.createElement('div');
  row.classList.add('input-row');
  row.innerHTML = `
    <input type="text" placeholder="Subject Name" class="subject">
    <input type="number" placeholder="Credit" class="credit" step="0.01">
    <input type="number" placeholder="Grade" class="grade" step="0.01">
    <button class="remove-btn">✕</button>
  `;
  form.appendChild(row);
});

// Remove subject row
form.addEventListener('click', e => {
  if(e.target.classList.contains('remove-btn')) {
    e.target.parentElement.remove();
  }
});

// Calculate CGPA
calculateBtn.addEventListener('click', () => {
  const rows = document.querySelectorAll('.input-row');
  let totalCredits = 0;
  let totalPoints = 0;
  let valid = true;

  rows.forEach(row => {
    const credit = parseFloat(row.querySelector('.credit').value);
    const grade = parseFloat(row.querySelector('.grade').value);

    if(isNaN(credit) || isNaN(grade) || credit < 0 || grade < 0){
      alert("Enter valid credits and grades.");
      valid = false;
      return;
    }

    totalCredits += credit;
    totalPoints += credit * grade;
  });

  if(!valid || totalCredits === 0) return;

  cgpaDisplay.textContent = (totalPoints / totalCredits).toFixed(2);
});

// Reset
resetBtn.addEventListener('click', () => {
  const rows = document.querySelectorAll('.input-row');
  rows.forEach((row, index) => {
    if(index === 0){
      row.querySelector('.subject').value = '';
      row.querySelector('.credit').value = '';
      row.querySelector('.grade').value = '';
    } else {
      row.remove();
    }
  });
  cgpaDisplay.textContent = '0.00';
});

// ======= Method 2: Semester SGPA-based CGPA =======
const semInputs = document.querySelectorAll('.sem');
const semCalcBtn = document.getElementById('calculate-sem');
const semDisplay = document.getElementById('sem-cgpa');

semCalcBtn.addEventListener('click', () => {
  let total = 0;
  let count = 0;

  semInputs.forEach(input => {
    const sgpa = parseFloat(input.value);
    if(!isNaN(sgpa) && sgpa >= 0){
      total += sgpa;
      count++;
    }
  });

  if(count === 0){
    alert("Enter at least one SGPA.");
    return;
  }

  semDisplay.textContent = (total / count).toFixed(2);
});
