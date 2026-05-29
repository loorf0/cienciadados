const dados = [
  {ano: 2016, curso: "Medicina", uni: "UEPG", cand: 4545, vagas: 16, notaMin: 720, salario: 18500},
  {ano: 2017, curso: "Medicina", uni: "UEPG", cand: 5200, vagas: 20, notaMin: 740, salario: 19000},
  {ano: 2018, curso: "Medicina", uni: "UEPG", cand: 4800, vagas: 20, notaMin: 760, salario: 19500},
  {ano: 2019, curso: "Medicina", uni: "UEPG", cand: 5100, vagas: 22, notaMin: 780, salario: 20000},
  {ano: 2020, curso: "Medicina", uni: "UEPG", cand: 4300, vagas: 25, notaMin: 810, salario: 20500},
  {ano: 2021, curso: "Medicina", uni: "UEPG", cand: 4800, vagas: 25, notaMin: 820, salario: 21000},
  {ano: 2022, curso: "Medicina", uni: "UEPG", cand: 5200, vagas: 25, notaMin: 830, salario: 21500},
  {ano: 2023, curso: "Medicina", uni: "UEPG", cand: 5800, vagas: 27, notaMin: 845, salario: 22000},
  {ano: 2024, curso: "Medicina", uni: "UEPG", cand: 6100, vagas: 27, notaMin: 860, salario: 22500},
  {ano: 2025, curso: "Medicina", uni: "UEPG", cand: 3098, vagas: 27, notaMin: 880, salario: 23000},

  {ano: 2020, curso: "Engenharia de Software", uni: "UEPG", cand: 180, vagas: 24, notaMin: 680, salario: 14800},
  {ano: 2022, curso: "Engenharia de Software", uni: "UEPG", cand: 250, vagas: 24, notaMin: 710, salario: 15200},
  {ano: 2024, curso: "Engenharia de Software", uni: "UEPG", cand: 374, vagas: 24, notaMin: 740, salario: 15500},
  {ano: 2025, curso: "Engenharia de Software", uni: "UEPG", cand: 375, vagas: 24, notaMin: 750, salario: 15800},

  {ano: 2025, curso: "Psicologia", uni: "UEPG", cand: 527, vagas: 22, notaMin: 720, salario: 8500},
  {ano: 2025, curso: "Direito", uni: "UEPG", cand: 411, vagas: 38, notaMin: 690, salario: 9500},

  {ano: 2023, curso: "Engenharia de Computação", uni: "UTFPR", cand: 72, vagas: 44, notaMin: 695, salario: 14500},
  {ano: 2024, curso: "Engenharia de Computação", uni: "UTFPR", cand: 81, vagas: 44, notaMin: 705, salario: 14800},
  {ano: 2025, curso: "Engenharia de Computação", uni: "UTFPR", cand: 95, vagas: 44, notaMin: 710, salario: 15000},

  {ano: 2023, curso: "Ciência da Computação", uni: "UTFPR", cand: 68, vagas: 40, notaMin: 680, salario: 14200},
  {ano: 2024, curso: "Ciência da Computação", uni: "UTFPR", cand: 78, vagas: 40, notaMin: 700, salario: 14500},
  {ano: 2025, curso: "Ciência da Computação", uni: "UTFPR", cand: 88, vagas: 40, notaMin: 725, salario: 14700},
];

let chartUEPG, chartUTFPR;

function criarGraficoUEPG() {
  const ctx = document.getElementById('chartUEPG');
  if (chartUEPG) chartUEPG.destroy();

  const dadosUEPG = dados.filter(d => d.uni === "UEPG");
  const anos = [...new Set(dadosUEPG.map(d => d.ano))].sort((a,b) => a - b);
  const cursos = [...new Set(dadosUEPG.map(d => d.curso))];

  const datasets = cursos.map((curso, i) => {
    const cores = ['#0d6efd', '#dc3545', '#198754', '#ffc107'];
    const dataPoints = anos.map(ano => {
      const item = dadosUEPG.find(d => d.ano === ano && d.curso === curso);
      return item ? Number((item.cand / item.vagas).toFixed(1)) : null;
    });

    return {
      label: curso,
      data: dataPoints,
      borderColor: cores[i % cores.length],
      backgroundColor: cores[i % cores.length] + '33',
      tension: 0.3,
      borderWidth: 3.5,
      pointRadius: 5
    };
  });

  chartUEPG = new Chart(ctx, {
    type: 'line',
    data: { labels: anos, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: { display: true, text: 'Concorrência - UEPG', font: { size: 16 } },
        legend: { position: 'top', labels: { font: { size: 12 } }}
      },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'Candidatos / Vaga' }},
        x: { title: { display: true, text: 'Ano' }}
      }
    }
  });
}

function criarGraficoUTFPR() {
  const ctx = document.getElementById('chartUTFPR');
  if (chartUTFPR) chartUTFPR.destroy();

  const dadosUTFPR = dados.filter(d => d.uni === "UTFPR");
  const anos = [...new Set(dadosUTFPR.map(d => d.ano))].sort((a,b) => a - b);
  const cursos = [...new Set(dadosUTFPR.map(d => d.curso))];

  const datasets = cursos.map((curso, i) => {
    const cores = ['#198754', '#fd7e14'];
    const dataPoints = anos.map(ano => {
      const item = dadosUTFPR.find(d => d.ano === ano && d.curso === curso);
      return item ? Number((item.cand / item.vagas).toFixed(1)) : null;
    });

    return {
      label: curso,
      data: dataPoints,
      borderColor: cores[i % cores.length],
      backgroundColor: cores[i % cores.length] + '33',
      tension: 0.3,
      borderWidth: 3.5,
      pointRadius: 5
    };
  });

  chartUTFPR = new Chart(ctx, {
    type: 'line',
    data: { labels: anos, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: { display: true, text: 'Concorrência - UTFPR-PG', font: { size: 16 } },
        legend: { position: 'top', labels: { font: { size: 12 } }}
      },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'Candidatos / Vaga' }},
        x: { title: { display: true, text: 'Ano' }}
      }
    }
  });
}

function popularTabela() {
  const tbody = document.querySelector('#dataTable tbody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  dados.forEach(row => {
    const candPorVaga = (row.cand / row.vagas).toFixed(1);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.ano}</td>
      <td>${row.curso}</td>
      <td><strong>${row.uni}</strong></td>
      <td>${row.cand.toLocaleString('pt-BR')}</td>
      <td>${row.vagas}</td>
      <td><strong>${candPorVaga}</strong></td>
      <td>${row.notaMin}</td>
      <td>R$ ${row.salario.toLocaleString('pt-BR')}</td>
    `;
    tbody.appendChild(tr);
  });
}

function calcularChance() {
  const cursoSel = document.getElementById('cursoCalc').value;
  const nota = parseFloat(document.getElementById('notaInput').value);
  
  if (!nota || !cursoSel) {
    document.getElementById('resultadoCalc').innerHTML = `<span class="text-danger">Preencha todos os campos!</span>`;
    return;
  }

  const item = dados.find(d => d.curso === cursoSel);
  if (!item) return;

  let chance = nota >= item.notaMin + 40 ? 
    "<span class='text-success fw-bold'>Alta</span>" : 
    nota >= item.notaMin - 30 ? 
    "<span class='text-warning fw-bold'>Média</span>" : 
    "<span class='text-danger fw-bold'>Baixa</span>";

  document.getElementById('resultadoCalc').innerHTML = `
    Curso: <strong>${cursoSel}</strong> (${item.uni})<br>
    Sua nota: <strong>${nota}</strong> | Nota mínima: <strong>${item.notaMin}</strong><br>
    Chance estimada: ${chance}
  `;
}

function popularCursosCalc() {
  const select = document.getElementById('cursoCalc');
  select.innerHTML = '<option value="">Selecione um curso</option>';
  
  const cursosUnicos = [...new Set(dados.map(d => d.curso))];
  cursosUnicos.forEach(curso => {
    const opt = document.createElement('option');
    opt.value = curso;
    opt.textContent = curso;
    select.appendChild(opt);
  });
}

window.onload = () => {
  popularCursosCalc();
  criarGraficoUEPG();
  criarGraficoUTFPR();
  popularTabela();
};