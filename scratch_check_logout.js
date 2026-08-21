const axios = require('axios');
const endpoint = 'https://adminvaagaimaiyam.vebbox.in/vaagaibackend/controllers/api/';
async function check() {
  try {
    const res = await axios.get(endpoint + 'admin/get/A_logout.php');
    console.log('GET A_logout.php status:', res.status, res.data);
  } catch (e) {
    console.log('GET A_logout.php error:', e.message);
  }
  try {
    const res2 = await axios.get(endpoint + 'admin/get/A_checksession.php');
    console.log('GET A_checksession.php status:', res2.status, res2.data);
  } catch (e) {
    console.log('GET A_checksession.php error:', e.message);
  }
}
check();
