module.exports = (req, res) =
  res.setHeader('Access-Control-Allow-Origin', '*'); 
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS'); 
 
  if (req.method === 'OPTIONS') return res.status(200).end(); 
 
  const fs = require('fs'); 
  const path = require('path'); 
  const dataPath = path.join(__dirname, '../data.json'); 
 
  if (req.method === 'GET') { 
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8')); 
    return res.json(data); 
  } 
 
  if (req.method === 'POST') { 
    let body = ''; 
    req.on('data', chunk = += chunk); 
    req.on('end', () =
      fs.writeFileSync(dataPath, JSON.stringify(JSON.parse(body), null, 2)); 
      res.end('ok'); 
    }); 
  } 
}; 
