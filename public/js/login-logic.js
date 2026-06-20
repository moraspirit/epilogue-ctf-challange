// SYSTEM OVERRIDE: LOGIN LOGIC
// Only authorized personnel can pass.

function xorObfuscate(str, key) {
  let out = [];
  for (let i = 0; i < str.length; i++) {
    out.push(str.charCodeAt(i) ^ key);
  }
  return out;
}

function validateAccess(u, p) {
  const k = 66; // Sub-frequency layer key
  
  const expected_u = [35, 58, 123, 52, 45, 48, 54, 39, 58];
  const expected_p = [19, 47, 117, 56, 16, 41, 112, 14, 50, 99];
  
  const u_enc = xorObfuscate(u, k);
  const p_enc = xorObfuscate(p, k);
  
  if (u_enc.length !== expected_u.length || p_enc.length !== expected_p.length) return false;
  
  for (let i = 0; i < expected_u.length; i++) {
    if (u_enc[i] !== expected_u[i]) return false;
  }
  for (let i = 0; i < expected_p.length; i++) {
    if (p_enc[i] !== expected_p[i]) return false;
  }
  
  return true;
}

window.authenticate = async function(e, u, p) {
  e.preventDefault();
  
  // First check locally if it matches the pattern
  if (!validateAccess(u, p)) {
    document.getElementById('error-msg').classList.remove('hidden');
    return;
  }

  // If valid locally, request the authorization token from the server
  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: u, password: p })
    });
    
    if (res.ok) {
      window.location.href = '/dashboard';
    } else {
      document.getElementById('error-msg').classList.remove('hidden');
    }
  } catch (err) {
    console.error('Network error', err);
  }
}
