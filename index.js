function showLogin() {
  document.getElementById('registerBox').style.display = 'none';
  document.getElementById('loginBox').style.display = 'block';
  document.getElementById('welcomeBox').style.display = 'none';
  clearMessages();
}

function showRegister() {
  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('registerBox').style.display = 'block';
  document.getElementById('welcomeBox').style.display = 'none';
  clearMessages();
}

function clearMessages() {
  document.getElementById('registerMessage').innerText = '';
  document.getElementById('loginMessage').innerText = '';
}

function registerUser() {
  const name = document.getElementById('regName').value;
  const grade = document.getElementById('regGrade').value;
  const password = document.getElementById('regPassword').value;
  const message = document.getElementById('registerMessage');

  if (name && grade && password) {
    const user = { name, grade, password };
    localStorage.setItem('user', JSON.stringify(user));

    message.style.color = 'green';
    message.innerText = '✅ Registration successful! You can now log in.';
    

  } else {
    message.style.color = 'red';
    message.innerText = 'Please fill in all fields.';
  }
}

function loginUser() {
  const grade = document.getElementById('loginGrade').value;
  const password = document.getElementById('loginPassword').value;
  const message = document.getElementById('loginMessage');
  const user = JSON.parse(localStorage.getItem('user'));

  if (user && grade == user.grade && password === user.password) {
    document.getElementById('loginBox').style.display = 'none';
    document.getElementById('welcomeBox').style.display = 'block';
    document.getElementById('welcomeMessage').innerText = `Hello, ${user.name} from Grade ${user.grade}! 🎉`;
  } else {
    message.style.color = 'red';
    message.innerText = '❌ Wrong grade or password!';
  }
}

function logoutUser() {
  document.getElementById('welcomeBox').style.display = 'none';
  showLogin();
}
