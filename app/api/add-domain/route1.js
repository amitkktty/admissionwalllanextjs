function getTokenData(apiKey) {
    const t = Math.floor(Date.now() / 1000);
    const crypto = require('crypto');
    const requestToken = crypto.createHash('md5').update(t + apiKey).digest('hex');
    return { request_token: requestToken, request_time: t };
  }
  
  async function addDomain(domain, rootPath) {
    const apiKey = 'YOUR_AAPANEL_API_KEY';
    const panelUrl = 'http://YOUR_AAPANEL_IP:7800/site';
    const { request_token, request_time } = getTokenData(apiKey);
  
    const formData = new URLSearchParams({
      action: 'addsite',
      domain: domain,
      domainlist: JSON.stringify([domain]),
      path: rootPath,
      type_id: '0',  // Site Type ID (0 = default)
      type: 'php',   // Change to 'nodejs' if needed
      version: '00', // Version ID (e.g., PHP 7.3 -> '73', Node.js as per panel)
      port: '80',
      ps: 'Added via API',
      request_token: request_token,
      request_time: request_time.toString(),
    });
  
    const response = await fetch(panelUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: formData.toString()
    });
  
    const data = await response.json();
    console.log(data);
  
    if (data.status) {
      console.log('✅ Domain added successfully!');
    } else {
      console.error('❌ Failed to add domain:', data.msg);
    }
  }
  

  