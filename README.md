# Projeto Brechó - Backend

<br />

<div align="center">
    <img src="https://i.imgur.com/icgjsRQ.png" title="source: imgur.com" width="50%"/>
</div>
<br /><br />


## 1. Descrição

Um sistema de **brechó online** permite que usuários consultem e adquiram **roupas, calçados e acessórios seminovos ou usados**, promovendo o consumo consciente e a sustentabilidade. Geralmente, este tipo de plataforma oferece as seguintes funcionalidades:

1. Catálogo de produtos disponíveis para venda
2. Organização dos produtos por categorias
3. Busca e filtragem de itens por nome, categoria ou preço
5. Entre outros recursos

No contexto de um brechó, é fundamental considerar:

* Informações detalhadas (tamanho, marca, material, entre outros.)
* Imagens reais do item anunciado
* Classificação do produto de acordo com a categoria

<br />

## 2. Sobre esta API

A API foi desenvolvida utilizando o framework **NestJS**, oferecendo endpoints para gerenciamento **dos produtos e das categorias**, permitindo o controle completo dos produtos visíveis na vitrine do brechó.

### Principais funcionalidades:

1. Registro e gerenciamento de categorias de produtos
3. Criação e gerenciamento de produtos (anúncios)
4. Associação de produtos às Categorias, de acordo com a classificação do produto

<br />

## 3. Diagrama de Classes

```mermaid
classDiagram
class Categoria {
  - id : number
  - tipo : string
  - produto : []Produto
  + findAll()
  + findById(id : number)
  + findByTipo(tipo : string)
  + create(categoria : Categoria)
  + update(categoria : Categoria)
  + delete(id : number)
}

class Produto {
  - id : number
  - nome : string
  - tamanho : string
  - preco : number
  - foto : string
  - categoria : Categoria
  + findAll()
  + findById(id : number)
  + findByNome(nome : string)
  + create(produto : Produto)
  + update(produto : Produto)
  + delete(id : number)
}

Categoria --> Produto
```

<br />

## 4. Diagrama Entidade-Relacionamento (DER)

```mermaid
erDiagram
    CATEGORIA o|--o{ PRODUTO : classifica
    CATEGORIA {
        int id PK
        varchar(255) tipo
    }

    PRODUTO {
        int id PK
        varchar(255) nome
        varchar(100) tamanho
        decimal preco
        varchar(5000) foto
        int categoria_id FK
    }

```

<br />

## 5. Tecnologias Utilizadas

| Item                          | Descrição  |
| ----------------------------- | ---------- |
| **Servidor**                  | Node.js    |
| **Linguagem de Programação**  | TypeScript |
| **Framework**                 | NestJS     |
| **ORM**                       | TypeORM    |
| **Banco de Dados Relacional** | MySQL      |

<br />

## 6. Configuração e Execução

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Configure o banco de dados no arquivo `app.module.ts`
4. Execute a aplicação: `npm run start:dev`

<br />
