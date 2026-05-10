
/* ═══════════════════════════════════════════════
   store.js  —  Global State Management
   ═══════════════════════════════════════════════ */

/* ── STUDENT HASH TABLE ── */
// Implements O(k) hash for fast student retrieval
/*
let students = {};       // hash table: id -> student object
let currentStudent = JSON.parse(localStorage.getItem("currentStudent")) || null;

/* ── HASH FUNCTION ── */
// Polynomial rolling hash: h = (h * 31 + charCode) mod 997
/*
function hashId(id) {
  let h = 0;
  for (let c of id) {
    h = (h * 31 + c.charCodeAt(0)) % 997;
  }
  return h;
}
*/
/* ── STORE HELPERS ── */
/*
function addStudent(student) {
  students[student.id] = student;
}

function getStudent(id) {
  return students[id] || null;
}

function getAllStudents() {
  return Object.values(students);
}

function setCurrentStudent(student) {
  currentStudent = student;
  localStorage.setItem("currentStudent", JSON.stringify(student));
  updateSidebarStudent(student);
}

function getCurrentStudent() {
  return currentStudent;
}

function logoutStudent() {
  currentStudent = null;
  localStorage.removeItem("currentStudent");
  location.reload();
}

function updateSidebarStudent(s) {
  const sideEl = document.getElementById('sidebarStudent');
  const topEl  = document.getElementById('topBarStudent');
  if (sideEl) sideEl.textContent = s ? `${s.name} (${s.id})` : 'No student loaded';
  if (topEl)  topEl.textContent  = s ? `👤 ${s.name}` : '👤 Load Student';
}
*/

let students = JSON.parse(localStorage.getItem("students")) || {};
let currentStudent = JSON.parse(localStorage.getItem("currentStudent")) || null;

function hashId(id){
  let h = 0;
  for(let c of id){
    h = (h * 31 + c.charCodeAt(0)) % 997;
  }
  return h;
}

function addStudent(student){
  students[student.id] = student;
  localStorage.setItem("students", JSON.stringify(students));
}

function getStudent(id){
  return students[id] || null;
}

function getAllStudents(){
  return Object.values(students);
}

function getCurrentStudent(){
  return currentStudent;
}

function updateProfileTab() {
  const el = document.getElementById("profileTabText");
  if (!el) return;

  if (currentStudent) {
    el.textContent = "My Profile";
  } else {
    el.textContent = "Register / Login";
  }
}

function toggleLogoutButton() {
  const btn = document.getElementById("logoutBtn");
  if (!btn) return;

  if (currentStudent) {
    btn.style.display = "inline-block";
  } else {
    btn.style.display = "none";
  }
}

function setCurrentStudent(student){
  currentStudent = student;
  localStorage.setItem("currentStudent", JSON.stringify(student));
  updateSidebarStudent(student);
  updateProfileTab();
  toggleLogoutButton(); 
}

function logoutStudent(){
  currentStudent = null;
  localStorage.removeItem("currentStudent");
  updateProfileTab();
  toggleLogoutButton();
  location.reload();
}

function updateSidebarStudent(s){
  const sideEl = document.getElementById("sidebarStudent");
  const topEl = document.getElementById("topBarStudent");

  if(sideEl) sideEl.textContent = s ? `${s.name} (${s.id})` : "No student loaded";
  if(topEl) topEl.textContent = s ? `👤 ${s.name}` : "👤 Load Student";
}


