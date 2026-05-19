interface SistemaNotebook {
  ligar(): void
  desligar(): void
  reiniciar(): void
}

abstract class Notebook implements SistemaNotebook {
  public marca: string
  public modelo: string

  protected memoriaRAM: string

  private numeroSerie: string

  constructor(
    marca: string,
    modelo: string,
    memoriaRAM: string,
    numeroSerie: string
  ) {
    this.marca = marca
    this.modelo = modelo
    this.memoriaRAM = memoriaRAM
    this.numeroSerie = numeroSerie
  }

  ligar(): void {
    console.log(`${this.modelo} ligando`)
  }

  desligar(): void {
    console.log(`${this.modelo} desligando`)
  }

  reiniciar(): void {
    console.log(`${this.modelo} reiniciando`)
  }

  mostrarNumeroSerie(): void {
    console.log(this.numeroSerie)
  }

  abstract iniciarSistema(): void
}

class NotebookGamer extends Notebook {
  constructor(
    marca: string,
    modelo: string,
    memoriaRAM: string,
    numeroSerie: string
  ) {
    super(marca, modelo, memoriaRAM, numeroSerie)
  }

  iniciarSistema(): void {
    console.log("Modo gamer iniciado")
    console.log("Alto desempenho ativado")
  }

  mostrarMemoria(): void {
    console.log(this.memoriaRAM)
  }
}

class NotebookEscritorio extends Notebook {
  constructor(
    marca: string,
    modelo: string,
    memoriaRAM: string,
    numeroSerie: string
  ) {
    super(marca, modelo, memoriaRAM, numeroSerie)
  }

  iniciarSistema(): void {
    console.log("Modo escritório iniciado")
    console.log("Economia de bateria ativada")
  }

  mostrarMemoria(): void {
    console.log(this.memoriaRAM)
  }
}

const notebook1 = new NotebookGamer(
  "Dell",
  "Latitude",
  "16GB",
  "ABC123"
)

const notebook2 = new NotebookEscritorio(
  "Acer",
  "Aspire",
  "8GB",
  "XYZ999"
)

notebook1.ligar()
notebook1.iniciarSistema()
notebook1.mostrarMemoria()

notebook2.ligar()
notebook2.iniciarSistema()
notebook2.mostrarMemoria()

function listarNotebook<T>(notebook: T): void {
  console.log(notebook)
}

listarNotebook(notebook1)
listarNotebook(notebook2)