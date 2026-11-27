// EXERCÍCIO 1 - FUNCIONÁRIOS
// ===============================

class Funcionario {
  #salario;
  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }
  apresentar() {
    return `Olá, eu sou ${this.nome}, trabalho como ${this.cargo}.`;
  }
  calcularBonus() {
    return this.#salario * 0.1;
  }
  verSalario() {
    return this.#salario;
  }
  aumentarSalario(valor) {
    this.#salario += valor;
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, cargo, salario, linguagem) {
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }
  calcularBonus() {
    return this.verSalario() * 0.2;
  }
}

class Designer extends Funcionario {
  constructor(nome, cargo, salario, ferramenta) {
    super(nome, cargo, salario);
    this.ferramenta = ferramenta;
  }
  calcularBonus() {
    return this.verSalario() * 0.15;
  }
}

// Array para guardar os funcionários
let funcionarios = [];
funcionarios.push(
  new Desenvolvedor('Matheus', 'Desenvolvedor', 5000, 'JavaScript'),
);
funcionarios.push(new Designer('Ana', 'Designer', 4000, 'Figma'));

function mostrarFuncionarios() {
  let html = '';
  for (let i = 0; i < funcionarios.length; i++) {
    let f = funcionarios[i];
    let extra = '';
    if (f.linguagem) extra = `<p><b>Linguagem:</b> ${f.linguagem}</p>`;
    if (f.ferramenta) extra = `<p><b>Ferramenta:</b> ${f.ferramenta}</p>`;

    html += `
      <div class="card">
        <h3>${f.nome}</h3>
        <p>${f.apresentar()}</p>
        ${extra}
        <p><b>Salário:</b> R$ ${f.verSalario()}</p>
        <div class="bonus"><b>Bônus:</b> R$ ${f.calcularBonus()}</div>
        <button onclick="aumentarSalario(${i})">Aumentar + R$ 500</button>
        <button class="btn-remover" onclick="removerFuncionario(${i})">Remover</button>
      </div>
    `;
  }
  document.getElementById('lista-funcionarios').innerHTML = html;
}

// POPUP
function adicionarFuncionario() {
  let nome = prompt('Nome do funcionário:');
  if (!nome) return;
  let cargo = prompt('Cargo: Desenvolvedor ou Designer?');
  let salario = Number(prompt('Salário:'));
  let tipo = prompt('Digite 1 para Desenvolvedor, 2 para Designer:');

  if (tipo == '1') {
    let linguagem = prompt('Linguagem: ex: JavaScript');
    funcionarios.push(new Desenvolvedor(nome, cargo, salario, linguagem));
  } else {
    let ferramenta = prompt('Ferramenta: ex: Figma');
    funcionarios.push(new Designer(nome, cargo, salario, ferramenta));
  }
  mostrarFuncionarios();
}

function aumentarSalario(i) {
  funcionarios[i].aumentarSalario(500);
  mostrarFuncionarios();
}

function removerFuncionario(i) {
  funcionarios.splice(i, 1);
  mostrarFuncionarios();
}

mostrarFuncionarios();

// ===============================
// EXERCÍCIO 2 - LOCADORA

class Veiculo {
  #diaria;
  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }
  descricao() {
    return `${this.marca} ${this.modelo}`;
  }
  calcularAluguel(dias) {
    return this.#diaria * dias;
  }
  getDiaria() {
    return this.#diaria;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }
  descricao() {
    return `${super.descricao()} - ${this.portas} portas`;
  }
  calcularAluguel(dias) {
    return this.getDiaria() * dias + 50;
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }
  descricao() {
    return `${super.descricao()} - ${this.cilindradas}cc`;
  }
  calcularAluguel(dias) {
    return this.getDiaria() * dias * 0.9;
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }
  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo);
  }
  calcularTotal(dias) {
    let total = 0;
    for (let v of this.veiculos) {
      total += v.calcularAluguel(dias);
    }
    return total;
  }
  // BÔNUS PEDIDO NA LIÇÃO
  removerVeiculo(modelo) {
    this.veiculos = this.veiculos.filter((v) => v.modelo !== modelo);
    mostrarVeiculos();
  }
}

const locadora = new Locadora();
locadora.adicionarVeiculo(new Carro('Toyota', 'Corolla', 200, 4));
locadora.adicionarVeiculo(new Moto('Honda', 'CB 500', 120, 500));

function mostrarVeiculos() {
  let html = '';
  for (let v of locadora.veiculos) {
    html += `
      <div class="card">
        <h3>${v.descricao()}</h3>
        <p><b>Diária:</b> R$ ${v.getDiaria()}</p>
        <div class="preco">3 dias: R$ ${v.calcularAluguel(3)}</div>
        <button class="btn-remover" onclick="removerVeiculo('${v.modelo}')">Remover</button>
      </div>
    `;
  }
  document.getElementById('lista-veiculos').innerHTML = html;
  document.getElementById('total-locadora').innerText =
    `R$ ${locadora.calcularTotal(3)}`;
}

// ADICIONAR VEÍCULO PELO FORMULÁRIO
function adicionarVeiculo() {
  let marca = document.getElementById('marca').value;
  let modelo = document.getElementById('modelo').value;
  let diaria = Number(document.getElementById('diaria').value);
  let tipo = document.getElementById('tipo').value;

  if (marca == '' || modelo == '' || diaria == 0) {
    alert('Preencha todos os campos!');
    return;
  }

  if (tipo == 'carro') {
    locadora.adicionarVeiculo(new Carro(marca, modelo, diaria, 4));
  } else {
    locadora.adicionarVeiculo(new Moto(marca, modelo, diaria, 500));
  }

  // Limpa os campos
  document.getElementById('marca').value = '';
  document.getElementById('modelo').value = '';
  document.getElementById('diaria').value = '';

  mostrarVeiculos();
}

function removerVeiculo(modelo) {
  locadora.removerVeiculo(modelo);
}

mostrarVeiculos();
