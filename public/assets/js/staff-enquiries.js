(() => {
  const login = document.querySelector('#staff-login');
  const list = document.querySelector('#staff-list');
  const logout = document.querySelector('#staff-logout');
  const status = document.querySelector('#staff-status');
  const endpoint = '/.netlify/functions/staff-enquiries';
  const statuses = ['new', 'contacted', 'qualified', 'proposal_sent', 'negotiation', 'converted', 'not_interested', 'closed'];
  let token;

  function show(text) { status.textContent = text; }
  function signOut() {
    token = undefined;
    list.replaceChildren();
    login.hidden = false;
    logout.hidden = true;
    show('Signed out.');
  }
  async function call(method = 'GET', body, action = '') {
    const headers = { Accept: 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    if (body) headers['Content-Type'] = 'application/json';
    const response = await fetch(endpoint + action, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 401 && token) signOut();
      throw new Error(data.error || 'Could not complete the request.');
    }
    return data;
  }
  function node(name, value) {
    const item = document.createElement(name);
    item.textContent = value;
    return item;
  }
  function render(row) {
    const card = node('article', '');
    card.className = 'panel';
    card.append(node('h2', row.reference + ' · ' + row.full_name));
    card.append(node('p', [row.work_email, row.company_name, row.country].filter(Boolean).join(' · ')));
    card.append(node('p', [row.service_required, row.estimated_workload, row.engagement_model].filter(Boolean).join(' · ')));
    card.append(node('p', row.message));
    const label = node('label', 'Enquiry status ');
    const select = node('select', '');
    for (const value of statuses) {
      const option = node('option', value.replaceAll('_', ' '));
      option.value = value;
      select.append(option);
    }
    select.value = row.status;
    label.append(select);
    card.append(label);
    select.addEventListener('change', async () => {
      select.disabled = true;
      try {
        const updated = await call('PATCH', { id: row.id, status: select.value });
        row.status = updated.status;
        show('Saved ' + row.reference + '.');
      } catch (error) {
        select.value = row.status;
        show(error.message);
      } finally {
        select.disabled = false;
      }
    });
    return card;
  }
  login.addEventListener('submit', async event => {
    event.preventDefault();
    const button = login.querySelector('button');
    button.disabled = true;
    show('Signing in…');
    try {
      const { access_token } = await call('POST', Object.fromEntries(new FormData(login)), '?action=login');
      login.reset();
      token = access_token;
      const { enquiries } = await call();
      login.hidden = true;
      logout.hidden = false;
      list.replaceChildren(...enquiries.map(render));
      show(enquiries.length ? `Showing ${enquiries.length} recent enquiries.` : 'No enquiries yet.');
    } catch (error) {
      signOut();
      show(error.message);
    } finally {
      button.disabled = false;
    }
  });
  logout.addEventListener('click', signOut);
})();
