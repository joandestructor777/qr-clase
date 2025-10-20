let store = []; // Will try to reuse same module-scope store when possible
// For demo purposes we seed with a sample item
store.push({ text: 'https://ejemplo.com', url: 'https://chart.googleapis.com/chart?cht=qr&chs=300x300&chl=https%3A%2F%2Fejemplo.com', size:'300', createdAt: new Date().toISOString() });

exports.handler = async function(event, context) {
  try {
    return { statusCode: 200, body: JSON.stringify(store) };
  } catch(err){
    return { statusCode: 500, body: JSON.stringify({ success:false, error: err.message }) };
  }
};
