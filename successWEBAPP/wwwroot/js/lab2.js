const studentsUri = 'api/Students';
const disciplinesUri = 'api/Disciplines';
const gradesUri = 'api/Grades';


let students = [];
let disciplines = [];
let grades = [];


function showTab(name) {
    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('tab-' + name).style.display = 'block';
    document.querySelector(`[onclick="showTab('${name}')"]`).classList.add('active');
}


function getStudents() {
    fetch(studentsUri)
        .then(r => r.json())
        .then(data => _displayStudents(data))
        .catch(err => console.error('Unable to get students.', err));
}

function addStudent() {
    const student = {
        lastName: document.getElementById('s-add-lastName').value.trim(),
        firstName: document.getElementById('s-add-firstName').value.trim(),
        middleName: document.getElementById('s-add-middleName').value.trim(),
        faculty: document.getElementById('s-add-faculty').value.trim(),
        department: document.getElementById('s-add-department').value.trim()
    };
    fetch(studentsUri, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student)
    })
        .then(r => r.json())
        .then(() => {
            getStudents();
            ['s-add-lastName', 's-add-firstName', 's-add-middleName', 's-add-faculty', 's-add-department']
                .forEach(id => document.getElementById(id).value = '');
        })
        .catch(err => console.error('Unable to add student.', err));
}

function deleteStudent(id) {
    fetch(`${studentsUri}/${id}`, { method: 'DELETE' })
        .then(() => getStudents())
        .catch(err => console.error('Unable to delete student.', err));
}

function displayEditStudentForm(id) {
    const s = students.find(s => s.id === id);
    document.getElementById('s-edit-id').value = s.id;
    document.getElementById('s-edit-lastName').value = s.lastName;
    document.getElementById('s-edit-firstName').value = s.firstName;
    document.getElementById('s-edit-middleName').value = s.middleName;
    document.getElementById('s-edit-faculty').value = s.faculty;
    document.getElementById('s-edit-department').value = s.department;
    document.getElementById('s-editForm').style.display = 'block';
}

function updateStudent() {
    const id = document.getElementById('s-edit-id').value;
    const student = {
        id: parseInt(id),
        lastName: document.getElementById('s-edit-lastName').value.trim(),
        firstName: document.getElementById('s-edit-firstName').value.trim(),
        middleName: document.getElementById('s-edit-middleName').value.trim(),
        faculty: document.getElementById('s-edit-faculty').value.trim(),
        department: document.getElementById('s-edit-department').value.trim()
    };
    fetch(`${studentsUri}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student)
    })
        .then(() => { getStudents(); closeStudentInput(); })
        .catch(err => console.error('Unable to update student.', err));
    return false;
}

function closeStudentInput() {
    document.getElementById('s-editForm').style.display = 'none';
}

function _displayStudents(data) {
    const tbody = document.getElementById('students-tbody');
    tbody.innerHTML = '';
    data.forEach(s => {
        const tr = tbody.insertRow();
        tr.insertCell(0).textContent = s.lastName;
        tr.insertCell(1).textContent = s.firstName;
        tr.insertCell(2).textContent = s.middleName;
        tr.insertCell(3).textContent = s.faculty;
        tr.insertCell(4).textContent = s.department;

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Редагувати';
        editBtn.onclick = () => displayEditStudentForm(s.id);
        tr.insertCell(5).appendChild(editBtn);

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Видалити';
        delBtn.className = 'btn-delete';
        delBtn.onclick = () => deleteStudent(s.id);
        tr.insertCell(6).appendChild(delBtn);
    });

    students = data;
    document.getElementById('s-counter').textContent = `Всього студентів: ${data.length}`;

    
    _populateSelect('g-add-studentId', students, s => `${s.lastName} ${s.firstName}`);
    _populateSelect('g-edit-studentId', students, s => `${s.lastName} ${s.firstName}`);
}


function getDisciplines() {
    fetch(disciplinesUri)
        .then(r => r.json())
        .then(data => _displayDisciplines(data))
        .catch(err => console.error('Unable to get disciplines.', err));
}

function addDiscipline() {
    const discipline = {
        name: document.getElementById('d-add-name').value.trim()
    };
    fetch(disciplinesUri, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(discipline)
    })
        .then(r => r.json())
        .then(() => {
            getDisciplines();
            document.getElementById('d-add-name').value = '';
        })
        .catch(err => console.error('Unable to add discipline.', err));
}

function deleteDiscipline(id) {
    fetch(`${disciplinesUri}/${id}`, { method: 'DELETE' })
        .then(() => getDisciplines())
        .catch(err => console.error('Unable to delete discipline.', err));
}

function displayEditDisciplineForm(id) {
    const d = disciplines.find(d => d.id === id);
    document.getElementById('d-edit-id').value = d.id;
    document.getElementById('d-edit-name').value = d.name;
    document.getElementById('d-editForm').style.display = 'block';
}

function updateDiscipline() {
    const id = document.getElementById('d-edit-id').value;
    const discipline = {
        id: parseInt(id),
        name: document.getElementById('d-edit-name').value.trim()
    };
    fetch(`${disciplinesUri}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(discipline)
    })
        .then(() => { getDisciplines(); closeDisciplineInput(); })
        .catch(err => console.error('Unable to update discipline.', err));
    return false;
}

function closeDisciplineInput() {
    document.getElementById('d-editForm').style.display = 'none';
}

function _displayDisciplines(data) {
    const tbody = document.getElementById('disciplines-tbody');
    tbody.innerHTML = '';
    data.forEach(d => {
        const tr = tbody.insertRow();
        tr.insertCell(0).textContent = d.name;

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Редагувати';
        editBtn.onclick = () => displayEditDisciplineForm(d.id);
        tr.insertCell(1).appendChild(editBtn);

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Видалити';
        delBtn.className = 'btn-delete';
        delBtn.onclick = () => deleteDiscipline(d.id);
        tr.insertCell(2).appendChild(delBtn);
    });

    disciplines = data;
    document.getElementById('d-counter').textContent = `Всього дисциплін: ${data.length}`;

   
    _populateSelect('g-add-disciplineId', disciplines, d => d.name);
    _populateSelect('g-edit-disciplineId', disciplines, d => d.name);
}


function getGrades() {
    fetch(gradesUri)
        .then(r => r.json())
        .then(data => _displayGrades(data))
        .catch(err => console.error('Unable to get grades.', err));
}

function addGrade() {
    const grade = {
        studentId: parseInt(document.getElementById('g-add-studentId').value),
        disciplineId: parseInt(document.getElementById('g-add-disciplineId').value),
        value: parseInt(document.getElementById('g-add-value').value),
        date: document.getElementById('g-add-date').value + 'T00:00:00'
    };

    console.log('Відправляємо:', JSON.stringify(grade));  

    fetch(gradesUri, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(grade)
    })
        .then(async r => {
            if (!r.ok) {
                const text = await r.text();
                console.error('Помилка сервера:', r.status, text);  
                alert(`Помилка ${r.status}:\n${text}`);             
                return;
            }
            return r.json();
        })
        .then(data => {
            if (data) {
                getGrades();
                document.getElementById('g-add-value').value = '';
                document.getElementById('g-add-date').value = '';
            }
        })
        .catch(err => console.error('Fetch помилка:', err));
}

function deleteGrade(id) {
    fetch(`${gradesUri}/${id}`, { method: 'DELETE' })
        .then(() => getGrades())
        .catch(err => console.error('Unable to delete grade.', err));
}

function displayEditGradeForm(id) {
    const g = grades.find(g => g.id === id);
    document.getElementById('g-edit-id').value = g.id;
    document.getElementById('g-edit-studentId').value = g.studentId;
    document.getElementById('g-edit-disciplineId').value = g.disciplineId;
    document.getElementById('g-edit-value').value = g.value;
    document.getElementById('g-edit-date').value = g.date ? g.date.substring(0, 10) : '';
    document.getElementById('g-editForm').style.display = 'block';
}

function updateGrade() {
    const id = document.getElementById('g-edit-id').value;
    const grade = {
        id: parseInt(id),
        studentId: parseInt(document.getElementById('g-edit-studentId').value),
        disciplineId: parseInt(document.getElementById('g-edit-disciplineId').value),
        value: parseInt(document.getElementById('g-edit-value').value),
        date: document.getElementById('g-edit-date').value + 'T00:00:00'
    };
    fetch(`${gradesUri}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(grade)
    })
        .then(() => { getGrades(); closeGradeInput(); })
        .catch(err => console.error('Unable to update grade.', err));
    return false;
}

function closeGradeInput() {
    document.getElementById('g-editForm').style.display = 'none';
}

function _displayGrades(data) {
    const tbody = document.getElementById('grades-tbody');
    tbody.innerHTML = '';
    data.forEach(g => {
        const s = students.find(s => s.id === g.studentId);
        const d = disciplines.find(d => d.id === g.disciplineId);
        const studentName = s ? `${s.lastName} ${s.firstName}` : `ID ${g.studentId}`;
        const disciplineName = d ? d.name : `ID ${g.disciplineId}`;

        const tr = tbody.insertRow();
        tr.insertCell(0).textContent = studentName;
        tr.insertCell(1).textContent = disciplineName;
        tr.insertCell(2).textContent = g.value;
        tr.insertCell(3).textContent = g.date ? g.date.substring(0, 10) : '';

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Редагувати';
        editBtn.onclick = () => displayEditGradeForm(g.id);
        tr.insertCell(4).appendChild(editBtn);

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Видалити';
        delBtn.className = 'btn-delete';
        delBtn.onclick = () => deleteGrade(g.id);
        tr.insertCell(5).appendChild(delBtn);
    });

    grades = data;
    document.getElementById('g-counter').textContent = `Всього оцінок: ${data.length}`;
}


function _populateSelect(selectId, items, labelFn) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const current = sel.value;
    sel.innerHTML = '<option value="">-- Оберіть --</option>';
    items.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = labelFn(item);
        sel.appendChild(opt);
    });
    if (current) sel.value = current;
}