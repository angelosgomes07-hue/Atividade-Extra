let tasks = [];
let urgencyPercent = 0;

function addTask() {
    const name = document.getElementById('task-name').value || 'Nova Tarefa';
    const hours = parseFloat(document.getElementById('hours').value) || 0;
    const minutes = parseFloat(document.getElementById('minutes').value) || 0;
    const rate = parseFloat(document.getElementById('hourly-rate').value) || 1200;

    const totalHoursDecimal = hours + (minutes / 60);
    const subtotal = Math.round(totalHoursDecimal * rate);

    tasks.push({ name, hours: `${hours}h ${minutes}m`, rate, subtotal });

    renderTasks();
    updateSummary();
    calculateTotal();

    document.getElementById('task-name').value = '';
}

function renderTasks() {
    const tbody = document.getElementById('tasks-body');
    tbody.innerHTML = '';

    tasks.forEach((task, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${task.name}</td>
            <td>${task.hours}</td>
            <td>R$ ${task.rate}</td>
            <td>R$ ${task.subtotal}</td>
            <td><button onclick="removeTask(${index})" style="color:#ef4444; background:none; border:none; cursor:pointer;">🗑</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function removeTask(index) {
    tasks.splice(index, 1);
    renderTasks();
    updateSummary();
    calculateTotal();
}

function updateSummary() {
    let totalHours = 0;
    tasks.forEach(task => {
        const [h, m] = task.hours.split('h ').map(Number);
        totalHours += h + (m / 60);
    });

    const hoursStr = `${Math.floor(totalHours)}h ${Math.round((totalHours % 1) * 60)}m`;
    
    document.getElementById('total-hours').textContent = hoursStr;
    document.getElementById('total-tasks').textContent = tasks.length;
}

function setUrgency(percent) {
    urgencyPercent = percent;
    document.querySelectorAll('.urgency-btn').forEach(btn => btn.classList.remove('active'));
    
    if (percent === 0) document.getElementById('urg-none').classList.add('active');
    else if (percent === 20) document.getElementById('urg-medium').classList.add('active');
    else document.getElementById('urg-high').classList.add('active');
    
    calculateTotal();
}

function calculateTotal() {
    let subtotal = tasks.reduce((sum, task) => sum + task.subtotal, 0);
    const urgencyAmount = subtotal * (urgencyPercent / 100);
    let total = subtotal + urgencyAmount;
    
    const discount = parseFloat(document.getElementById('discount').value) || 0;
    total = total * (1 - discount / 100);
    
    document.getElementById('final-cost').textContent = `R$ ${total.toLocaleString('pt-BR')}`;
}

function generateBudget() {
    alert("✅ Orçamento gerado com sucesso!");
}

function viewPDF() {
    alert("📄 Visualizando PDF...");
}

function calculateSubtotal() {
    // Para preview futuro
}