const $ = (id) => document.getElementById(id);
const api = axios.create({ baseURL: '/api', timeout: 5000 });

async function sayHello() {
  const heading = $('message');
  heading.classList.add('loading');
  $('refresh').disabled = true;
  const start = performance.now();

  try {
    const { data, status } = await api.get('/hello');
    heading.textContent = data.message;
    heading.classList.remove('error');
    $('status').textContent = status;
    $('version').textContent = data.version;
    $('time').textContent = new Date(data.time).toLocaleTimeString();
  } catch (err) {
    heading.textContent = "Couldn't reach the server";
    heading.classList.add('error');
    $('status').textContent = err.response?.status ?? err.message;
    $('time').textContent = '–';
  } finally {
    $('duration').textContent = `${Math.round(performance.now() - start)} ms`;
    heading.classList.remove('loading');
    $('refresh').disabled = false;
  }
}

$('refresh').addEventListener('click', sayHello);
sayHello();
