let vendedores = require("./mockup.vendedores");

const cadastrar = (matricula, nome, salario, comissao) => {
    let vendedor = {
        matricula,
        nome,
        salario,
        comissao
    };

    vendedores.push(vendedor);
};

const listar = () => {
    vendedores.forEach((vendedor, indice) => {
        console.log(indice, vendedor);
    });
};

const buscar = (busca) => {
    let resultado = vendedores.filter((vendedor) => {
        return JSON.stringify(vendedor)
            .toLowerCase()
            .includes(busca.toString().toLowerCase());
    });

    console.log(resultado);
};


const buscarPorMatricula = (matricula) => {
    const vendedor = vendedores.find(
        vendedor => vendedor.matricula == matricula
    );

    if (vendedor) {
        console.log(vendedor);
    } else {
        console.log("Vendedor não encontrado!");
    }
};

const buscarPorNome = (nome) => {
    const resultado = vendedores.filter(
        vendedor => vendedor.nome.toLowerCase().includes(nome.toLowerCase())
    );

    if (resultado.length > 0) {
        console.log(resultado);
    } else {
        console.log("Vendedor não encontrado!");
    }
};

const excluirPorMatricula = (matricula) => {
    const indice = vendedores.findIndex(
        vendedor => vendedor.matricula == matricula
    );

    if (indice !== -1) {
        vendedores.splice(indice, 1);
        console.log("Vendedor excluído com sucesso");
    } else {
        console.log("Vendedor não encontrado");
    }
};


console.log("Cadastrar");
cadastrar(1005, "Pedro Guarizo", 3500, 0.20);

console.log("Listar");
listar();

console.log("Buscar Geral");
buscar("Pedro");

console.log("Buscar por Matricula");
buscarPorMatricula(1005);

console.log("Buscar por nome");
buscarPorNome("Pedro");

console.log("Excluir por Matricula");
excluirPorMatricula(1005);

console.log("Listar Após Exclusão");
listar();