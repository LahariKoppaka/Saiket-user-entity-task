const http = require('http');

http.get('http://localhost:5000/api/users', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try{
      const parsed = JSON.parse(data);
      console.log(JSON.stringify(parsed, null, 2));
    }catch(e){
      console.log(data);
    }
    process.exit(0);
  });
}).on('error', err => {
  console.error('Error:', err.message);
  process.exit(1);
});
