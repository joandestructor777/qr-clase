let store = []; // in-memory store (will reset when function cold-starts)
exports.handler = async function(event, context) {
  try {
    if(event.httpMethod !== 'POST') return { statusCode: 405, body: JSON.stringify({ success:false, error:'Only POST' }) };
    const body = JSON.parse(event.body || '{}');
    if(!body.text || !body.url) return { statusCode: 400, body: JSON.stringify({ success:false, error:'Falta text o url' }) };
    const item = { text: body.text, url: body.url, size: body.size || '300', createdAt: new Date().toISOString() };
    store.push(item);
    return { statusCode: 200, body: JSON.stringify({ success:true, item }) };
  } catch(err){
    return { statusCode: 500, body: JSON.stringify({ success:false, error: err.message }) };
  }
};
