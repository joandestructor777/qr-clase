exports.handler = async function(event, context) {
  // Simple function that returns a QR image URL built with Google Chart API
  try {
    const qs = event.queryStringParameters || {};
    const text = qs.text || (event.body ? JSON.parse(event.body).text : '');
    const size = qs.size || (event.body ? (JSON.parse(event.body).size || '300') : '300');
    if(!text){
      return { statusCode: 400, body: JSON.stringify({ success:false, error: 'Falta campo text' }) };
    }
    const url = `https://chart.googleapis.com/chart?cht=qr&chs=${encodeURIComponent(size)}x${encodeURIComponent(size)}&chl=${encodeURIComponent(text)}`;
    return { statusCode: 200, body: JSON.stringify({ success:true, url }) };
  } catch(err){
    return { statusCode: 500, body: JSON.stringify({ success:false, error: err.message }) };
  }
};
