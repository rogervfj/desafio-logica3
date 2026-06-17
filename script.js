class hero{
    constructor(nome, idade, tipo) {
        this.nome= nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    atacar(tipo){
        let arma;
        switch(this.tipo) {
            case "mago":
                arma = "magia";
                break;
            case "guerreiro":
                arma = "espada";
                break;
            case "monge":
                arma = "artes marciais";
                break;
            case "ninja":
                arma = "shuriken";
                break;
        }
        console.log(`O ${this.tipo} atacou usando ${arma}`);
    }
}
let heroiOne = new hero("Gandalf", 2019, "mago");
let heroiTwo = new hero("Conan", 35, "guerreiro");
let heroiThree = new hero("Bruce Lee", 32, "monge");
let heroiFour = new hero("Naruto", 17, "ninja");
heroiOne.atacar();
heroiTwo.atacar();
heroiThree.atacar();
heroiFour.atacar();