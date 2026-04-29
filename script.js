document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  
  const validUsername = 'kambingconge';
  const validPassword = '123456';

  if (username === validUsername && password === validPassword) {
  window.location.href = 'yuki.html'; 
  } else {
    document.getElementById('error-msg').style.display = 'block';
  }
});
