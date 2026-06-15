export interface Dependency {
  name: string;
  xml: string; // snippet listo para pegar en pom.xml
  note?: string;
}

export interface Step {
  title: string;
  conceptId?: string; // referencia al glosario (concepts.ts)
  text?: string; // instrucciones
  dependency?: Dependency; // si este paso añade una dependencia
  file?: string; // ruta donde va el código
  code?: { lang: string; content: string };
  why?: string; // cómo se conecta con el resto
}

export interface QuizItem {
  q: string;
  options: string[];
  answer: number; // índice de la opción correcta
  explain: string;
}

export interface Lesson {
  id: number; // número global de lección
  title: string;
  build: string; // qué construyes aquí
  steps?: Step[]; // guía paso a paso
  summary?: string[]; // resumen (módulos aún sin desarrollar)
  checkpoint?: { text: string; code?: { lang: string; content: string } };
  recruiter?: string;
  goal: string;
  isNew?: boolean;
}

export interface Module {
  module: number;
  title: string;
  project: { name: string; desc: string; stack: string };
  guided: boolean;
  architecture?: {
    label: string;
    tree: string;
    notes: { path: string; desc: string }[];
    rationale: string;
  };
  lessons: Lesson[];
  quiz?: QuizItem[];
}

export const plan: Module[] = [
  {
    module: 0,
    title: "Punto de partida · teoría y Java desde cero",
    guided: true,
    project: {
      name: "Bases antes de programar",
      desc: "Antes de tocar Spring, entiendes el terreno: qué es un backend, cómo hablan cliente y servidor, y los fundamentos de Java (tipos, control de flujo, colecciones, programación orientada a objetos y Java moderno). No es un proyecto que despliegas: es la base sin la que todo lo demás se vuelve copiar y pegar. Tómatelo con calma; aquí no hay prisa.",
      stack: "Teoría · Java 21 · OOP · Maven · de cero a entender el Módulo 1",
    },
    lessons: [
      {
        id: 101,
        title: "¿Qué es el backend y una API?",
        build:
          "El mapa mental antes de programar: dónde encaja un backend, cómo se comunica con el frontend por HTTP, qué es una API REST y en qué formato viajan los datos (JSON). Sin esto, el resto del bootcamp serían recetas sin contexto.",
        steps: [
          {
            title: "El backend en una frase",
            conceptId: "backend",
            text: "Todo lo que construirás en el bootcamp es un backend: el lado servidor que recibe peticiones, aplica reglas y guarda/lee datos. No tiene pantalla; expone una API.",
          },
          {
            title: "Cómo hablan cliente y servidor: HTTP",
            conceptId: "http",
            text: "El cliente pide con un verbo + una ruta; el servidor responde con datos y un código de estado. Así se ve una conversación típica:",
            code: {
              lang: "text",
              content: `GET    /api/tasks       -> lista tareas      (200 OK)
POST   /api/tasks       -> crea una tarea     (201 Created)
GET    /api/tasks/99    -> no existe          (404 Not Found)
DELETE /api/tasks/1     -> borra la tarea 1   (204 No Content)`,
            },
          },
          {
            title: "Qué es una API REST",
            conceptId: "api-rest-basic",
            text: "Tu backend expone endpoints (URL + verbo) organizados por recurso. Eso es una API REST, y es lo que construyes en cada módulo guiado.",
          },
          {
            title: "JSON: el formato de los datos",
            conceptId: "json",
            text: "Los datos viajan como JSON. Spring lo convierte solo a/desde objetos Java, pero tienes que reconocerlo:",
            code: {
              lang: "json",
              content: `{
  "id": 1,
  "title": "Aprender Java",
  "status": "TODO"
}`,
            },
          },
        ],
        checkpoint: {
          text: "Sabrías explicar con tus palabras: ¿qué hace un backend? ¿qué es un endpoint y un verbo HTTP? ¿qué devuelve un 404? ¿en qué formato viajan los datos? Si sí, ya tienes el mapa.",
        },
        goal: "Entender qué vas a construir y con qué vocabulario",
      },
      {
        id: 102,
        title: "¿Qué es Java y cómo se ejecuta?",
        build:
          "Entiendes el lenguaje que vas a usar: qué es Java, por qué lo piden tanto las empresas, y la diferencia entre compilar y ejecutar (JDK / JVM). Acabas con Java instalado y comprobado.",
        steps: [
          {
            title: "Qué es Java (y por qué importa)",
            conceptId: "java-lang",
            text: "Lenguaje tipado, compilado y orientado a objetos. Robusto y con un ecosistema gigante: por eso domina el backend empresarial.",
          },
          {
            title: "JDK, JVM y JRE",
            conceptId: "jvm-jdk",
            text: "Instalas un JDK (versión 21) para desarrollar. Dentro va la JVM, que ejecuta tu código compilado en cualquier sistema operativo.",
          },
          {
            title: "Compilar vs ejecutar",
            conceptId: "how-java-runs",
            text: "Tu .java se compila a bytecode (.class) y la JVM lo ejecuta. Ese paso de compilación es el que caza los errores de tipos antes de arrancar.",
          },
          {
            title: "Comprueba tu instalación",
            text: "Instala un JDK 21 (Temurin/Adoptium es una opción gratuita y estándar) y verifica en la terminal:",
            code: {
              lang: "bash",
              content: `java -version
# debería mostrar algo como: openjdk version "21.x"
# si no aparece, instala un JDK 21 y reinicia la terminal`,
            },
          },
        ],
        checkpoint: {
          text: "java -version muestra la versión 21. Sabes explicar qué es la JVM y por qué Java es 'compilado'. Listo para escribir tu primer programa.",
        },
        goal: "Java instalado y claro cómo se ejecuta",
        recruiter: "Qué es la JVM y por qué 'compila una vez, corre en cualquier sitio'",
      },
      {
        id: 103,
        title: "Tu primer programa Java",
        build:
          "Escribes y ejecutas tu primer programa: entiendes la estructura mínima de una clase, el método main (el punto de entrada) y cómo se organiza el código en paquetes.",
        steps: [
          {
            title: "El método main",
            conceptId: "main-method",
            text: "Todo programa arranca en main. Crea un archivo Main.java con esto y ejecútalo desde tu IDE:",
            code: {
              lang: "java",
              content: `package com.tuempresa.fundamentos;

public class Main {
    public static void main(String[] args) {
        System.out.println("¡Hola, Java!");
    }
}`,
            },
          },
          {
            title: "Paquetes e imports",
            conceptId: "package-import",
            text: "La primera línea (package) dice a qué carpeta lógica pertenece la clase. Para usar clases de otros paquetes, las importas:",
            code: {
              lang: "java",
              content: `package com.tuempresa.fundamentos;   // a qué paquete pertenece

import java.util.List;               // traes una clase de otro paquete

public class Demo {
    // ...
}`,
            },
            why: "En el Módulo 1 organizarás todo POR FEATURE en paquetes (task/, exception/...). Esto es la base de esa estructura.",
          },
        ],
        checkpoint: {
          text: "Ejecutas Main y ves '¡Hola, Java!' en la consola. Entiendes que la JVM buscó tu main y lo ejecutó. Acabas de correr tu primer programa Java.",
        },
        goal: "Primer programa corriendo y estructura básica clara",
        isNew: true,
      },
      {
        id: 104,
        title: "Variables y tipos",
        build:
          "Aprendes a guardar datos: declarar variables con su tipo, los tipos primitivos básicos y la diferencia entre primitivos y objetos (referencias).",
        steps: [
          {
            title: "Declarar variables con tipo",
            conceptId: "variables-types",
            code: {
              lang: "java",
              content: `int edad = 30;             // entero
double precio = 9.99;      // decimal
boolean activo = true;     // verdadero / falso
char inicial = 'A';        // un carácter
String nombre = "Ana";     // texto (es un objeto)

var ciudad = "Madrid";     // el tipo se deduce: String`,
            },
          },
          {
            title: "Primitivos vs referencias",
            conceptId: "primitives-vs-reference",
            code: {
              lang: "java",
              content: `int a = 5;          // primitivo: guarda el valor 5 directamente
Integer b = 5;      // objeto: la versión "envoltorio" de int
String s = "hola";  // objeto: la variable apunta al texto en memoria`,
            },
            why: "Esta distinción explica por qué comparar Strings con == falla (lo ves en la próxima lección).",
          },
        ],
        checkpoint: {
          text: "Declaras variables de cada tipo y las imprimes con System.out.println. Entiendes que int es un valor y String es un objeto. El compilador te marca si mezclas tipos incompatibles.",
        },
        goal: "Guardar datos con el tipo correcto",
      },
      {
        id: 105,
        title: "Operadores y Strings",
        build:
          "Operas con tus datos (aritmética, comparaciones, lógica) y manejas texto. Aquí cae el error nº1 del que viene de JS: comparar objetos con == en vez de .equals().",
        steps: [
          {
            title: "Operadores (y la trampa del ==)",
            conceptId: "operators",
            code: {
              lang: "java",
              content: `int suma = 2 + 3;              // 5
boolean mayor = 10 > 4;        // true
boolean ambas = true && false; // false  (&& = y, || = o, ! = no)

// comparar OBJETOS (como String):
String x = "hola";
String y = "hola";
x == y;          // ⚠️ compara referencias, NO fiable
x.equals(y);     // ✅ compara el contenido -> true`,
            },
          },
          {
            title: "Trabajar con texto",
            conceptId: "strings",
            code: {
              lang: "java",
              content: `String t = "Spring Boot";
t.length();          // 11
t.toUpperCase();     // "SPRING BOOT"
t.contains("Boot");  // true
t.substring(0, 6);   // "Spring"
t.isBlank();         // false`,
            },
          },
        ],
        checkpoint: {
          text: "Compruebas en código que \"hola\" == \"hola\" no es de fiar y que .equals() sí. Usas 3-4 métodos de String. Ese reflejo (== vs equals) te ahorrará bugs toda la carrera.",
        },
        goal: "Operar con datos y texto sin caer en la trampa del ==",
        recruiter: "Diferencia entre == y .equals() en Java",
      },
      {
        id: 106,
        title: "Control de flujo (if / switch)",
        build:
          "Haces que tu programa tome decisiones con if/else y con el switch moderno como expresión.",
        steps: [
          {
            title: "Decidir con if y switch",
            conceptId: "control-flow",
            code: {
              lang: "java",
              content: `int nota = 7;

if (nota >= 9)       System.out.println("Sobresaliente");
else if (nota >= 5)  System.out.println("Aprobado");
else                 System.out.println("Suspenso");

// switch moderno: una expresión que DEVUELVE un valor
int dia = 3;
String nombre = switch (dia) {
    case 1 -> "Lunes";
    case 2 -> "Martes";
    case 3 -> "Miércoles";
    default -> "Otro";
};`,
            },
            why: "Las condiciones deben ser boolean de verdad: en Java no existen los 'truthy/falsy' de JS.",
          },
        ],
        checkpoint: {
          text: "Escribes un if/else que clasifica una nota y un switch que traduce un número a texto. Entiendes que la condición tiene que ser boolean.",
        },
        goal: "Tomar decisiones en el código",
      },
      {
        id: 107,
        title: "Bucles",
        build:
          "Repites trabajo con for, while y, sobre todo, el for-each para recorrer colecciones.",
        steps: [
          {
            title: "for, while y for-each",
            conceptId: "loops",
            code: {
              lang: "java",
              content: `// for clásico
for (int i = 0; i < 3; i++) {
    System.out.println("Vuelta " + i);
}

// while: repite mientras se cumpla la condición
int n = 3;
while (n > 0) { n--; }

// for-each: recorrer una lista sin índice
List<String> nombres = List.of("Ana", "Luis");
for (String nombre : nombres) {
    System.out.println(nombre);
}`,
            },
            why: "Más adelante reemplazarás muchos bucles por Streams (.stream().map()...), pero el for-each sigue siendo el pan de cada día.",
          },
        ],
        checkpoint: {
          text: "Recorres una lista con for-each e imprimes cada elemento. Sabes cuándo usar for clásico (con índice) y cuándo for-each (recorrer).",
        },
        goal: "Repetir trabajo y recorrer colecciones",
      },
      {
        id: 108,
        title: "Métodos",
        build:
          "Encapsulas comportamiento en métodos: funciones con tipo de retorno y parámetros tipados, la pieza con la que construirás services y controllers.",
        steps: [
          {
            title: "Definir y usar métodos",
            conceptId: "methods",
            code: {
              lang: "java",
              content: `public class Calculadora {

    int sumar(int a, int b) {       // devuelve un int
        return a + b;
    }

    void saludar(String nombre) {   // void = no devuelve nada
        System.out.println("Hola, " + nombre);
    }
}

// usarlos:
Calculadora c = new Calculadora();
int total = c.sumar(2, 3);   // 5
c.saludar("Ana");`,
            },
          },
        ],
        checkpoint: {
          text: "Creas una clase con un método que devuelve un valor y otro void. Los llamas desde main. Entiendes la firma: tipo de retorno, nombre y parámetros.",
        },
        goal: "Agrupar comportamiento en métodos reutilizables",
      },
      {
        id: 109,
        title: "Arrays y colecciones",
        build:
          "Manejas conjuntos de datos: arrays (tamaño fijo) y, sobre todo, las colecciones que usarás de verdad: List, Map y Set.",
        steps: [
          {
            title: "Arrays (tamaño fijo)",
            conceptId: "arrays",
            code: {
              lang: "java",
              content: `int[] numeros = {10, 20, 30};
numeros[0];        // 10
numeros.length;    // 3`,
            },
          },
          {
            title: "Colecciones: List, Map, Set",
            conceptId: "collections",
            code: {
              lang: "java",
              content: `// List: lista ordenada que crece
List<String> tareas = new ArrayList<>();
tareas.add("Estudiar");
tareas.get(0);          // "Estudiar"
tareas.size();          // 1

// Map: pares clave -> valor
Map<String, Integer> stock = new HashMap<>();
stock.put("manzanas", 5);
stock.get("manzanas");  // 5

// Set: sin duplicados
Set<String> roles = new HashSet<>();
roles.add("ADMIN");
roles.add("ADMIN");     // se ignora, ya estaba`,
            },
            why: "List<Task> aparecerá en CADA service del bootcamp. El <T> es un genérico: lo ves en la lección de Java moderno.",
          },
        ],
        checkpoint: {
          text: "Creas una List y la recorres, un Map y recuperas un valor por su clave, y un Set donde un duplicado se ignora. Estas tres estructuras te acompañan todo el bootcamp.",
        },
        goal: "Guardar y recuperar conjuntos de datos",
        isNew: true,
      },
      {
        id: 110,
        title: "Clases y objetos (empieza la OOP)",
        build:
          "El salto a la programación orientada a objetos: una clase es un molde con datos (estado) y métodos (comportamiento); los objetos son instancias concretas creadas con new.",
        steps: [
          {
            title: "Molde (clase) e instancia (objeto)",
            conceptId: "class-object",
            code: {
              lang: "java",
              content: `// la CLASE: el molde
public class Task {
    String title;          // estado (datos)
    boolean done;

    void complete() {      // comportamiento
        this.done = true;
    }
}

// crear OBJETOS con new
Task t1 = new Task();
t1.title = "Aprender OOP";
t1.complete();             // ahora t1.done == true`,
            },
            why: "En el Módulo 1, tu primera @Entity (Task) será exactamente una clase como esta, con anotaciones encima.",
          },
        ],
        checkpoint: {
          text: "Defines una clase con campos y un método, creas dos objetos distintos con new y compruebas que cada uno tiene su propio estado. Acabas de hacer tu primera OOP.",
        },
        goal: "Modelar cosas como clases y crear objetos",
      },
      {
        id: 111,
        title: "Encapsulación y constructores",
        build:
          "Proteges el estado de tus objetos: campos privados, acceso controlado con getters/setters y modificadores de acceso, e inicialización con constructores.",
        steps: [
          {
            title: "Campos privados + getters/setters",
            conceptId: "encapsulation",
            code: {
              lang: "java",
              content: `public class Task {
    private String title;     // privado: nadie lo toca directo
    private boolean done;

    public String getTitle() { return title; }   // getter

    public void setTitle(String title) {          // setter con validación
        if (title == null || title.isBlank())
            throw new IllegalArgumentException("título vacío");
        this.title = title;
    }
}`,
            },
          },
          {
            title: "Quién ve qué: modificadores de acceso",
            conceptId: "access-modifiers",
            text: "private (solo la clase), public (todos), protected (clase + hijas), y sin modificador (mismo paquete). Regla: campos private, API pública public.",
          },
          {
            title: "Inicializar con un constructor",
            conceptId: "constructors",
            code: {
              lang: "java",
              content: `public class Task {
    private String title;

    public Task(String title) {     // se ejecuta al hacer new
        this.title = title;
    }
}

Task t = new Task("Estudiar");      // crea un objeto ya válido`,
            },
            why: "En el bootcamp, Lombok generará getters, setters y constructores por ti con @Getter/@Setter/@RequiredArgsConstructor. Pero primero hay que entender qué genera.",
          },
        ],
        checkpoint: {
          text: "Conviertes los campos de Task en private, añades getter/setter con validación y un constructor. Compruebas que ya no puedes poner un título vacío. Eso es encapsulación.",
        },
        goal: "Proteger el estado interno de tus objetos",
        recruiter: "Por qué los campos van private y se accede por getters/setters",
      },
      {
        id: 112,
        title: "Herencia y polimorfismo",
        build:
          "Reutilizas código con herencia (una clase hija extiende a una padre) y aprovechas el polimorfismo: tratar objetos distintos por su tipo común y que cada uno responda a su manera.",
        steps: [
          {
            title: "Herencia: reutilizar de una clase padre",
            conceptId: "inheritance",
            code: {
              lang: "java",
              content: `public class User {
    protected String email;
    public void login() { System.out.println("login"); }
}

public class Admin extends User {   // Admin ES un User
    public void banUser() { System.out.println("ban"); }
}

Admin a = new Admin();
a.login();     // heredado de User
a.banUser();   // propio de Admin`,
            },
          },
          {
            title: "Polimorfismo: el mismo método, distinta respuesta",
            conceptId: "polymorphism",
            code: {
              lang: "java",
              content: `public class Animal { String sonido() { return "..."; } }
public class Dog extends Animal { String sonido() { return "Guau"; } }
public class Cat extends Animal { String sonido() { return "Miau"; } }

List<Animal> animales = List.of(new Dog(), new Cat());
for (Animal a : animales)
    System.out.println(a.sonido());   // Guau, Miau (cada uno el suyo)`,
            },
            why: "Esta idea es la que permite a Spring intercambiar implementaciones (p.ej. una interfaz de repositorio) sin que tu código se entere.",
          },
        ],
        checkpoint: {
          text: "Creas una jerarquía (padre + dos hijas que redefinen un método), las metes en una List del tipo padre y, al recorrerla, cada objeto responde a su manera. Eso es polimorfismo.",
        },
        goal: "Reutilizar código y tratar tipos por su forma común",
        isNew: true,
      },
      {
        id: 113,
        title: "Interfaces y clases abstractas",
        build:
          "Lo que de verdad usa Spring: separar el QUÉ del CÓMO. Una interfaz es un contrato; una clase abstracta es una base parcial. Saber cuándo usar cada una es pregunta de entrevista.",
        steps: [
          {
            title: "Interfaz: el contrato",
            conceptId: "interface",
            code: {
              lang: "java",
              content: `public interface Repository {
    void save(Task t);        // QUÉ hace, no CÓMO
    Task findById(Long id);
}

public class InMemoryRepository implements Repository {
    public void save(Task t) { /* ... */ }
    public Task findById(Long id) { /* ... */ return null; }
}`,
            },
            why: "En el Módulo 1 tu TaskRepository será una interfaz... y Spring genera la implementación por ti. Por eso esto importa tanto.",
          },
          {
            title: "Clase abstracta: base parcial",
            conceptId: "abstract-class",
            code: {
              lang: "java",
              content: `public abstract class Shape {
    abstract double area();           // las hijas DEBEN implementarlo
    void describe() {                 // código común compartido
        System.out.println("Área: " + area());
    }
}

public class Circle extends Shape {
    double r = 2;
    double area() { return Math.PI * r * r; }
}`,
            },
          },
        ],
        checkpoint: {
          text: "Defines una interfaz y una clase que la implementa, y una clase abstracta con un método abstracto que una hija completa. Sabes resumir: contrato = interfaz; código base compartido = abstracta.",
        },
        goal: "Separar el contrato de la implementación",
        recruiter: "Diferencia entre interface y clase abstracta, y cuándo usar cada una",
      },
      {
        id: 114,
        title: "Enums y excepciones",
        build:
          "Dos herramientas que usarás sin parar: enums para valores fijos (estados, roles) y excepciones para señalar errores. En Spring lanzarás excepciones y un manejador global las convertirá en respuestas HTTP.",
        steps: [
          {
            title: "Enums: valores fijos y seguros",
            conceptId: "enum-basic",
            code: {
              lang: "java",
              content: `public enum Status { TODO, IN_PROGRESS, DONE }

Status s = Status.TODO;
if (s == Status.DONE) { /* ... */ }   // con enums, == sí es correcto`,
            },
            why: "TaskStatus y Role (USER/ADMIN) del bootcamp son enums. El compilador te impide poner un estado inexistente.",
          },
          {
            title: "Excepciones: señalar y manejar errores",
            conceptId: "exceptions",
            code: {
              lang: "java",
              content: `// LANZAR una excepción
if (saldo < 0)
    throw new IllegalArgumentException("saldo negativo");

// CAPTURAR una excepción
try {
    int x = 10 / 0;            // lanza ArithmeticException
} catch (ArithmeticException e) {
    System.out.println("No se puede dividir por cero");
}`,
            },
            why: "En el Módulo 1 NO llenarás de try/catch: lanzarás tu excepción (ResourceNotFoundException) y un manejador global la traducirá a un 404. Pero el mecanismo es este.",
          },
        ],
        checkpoint: {
          text: "Creas un enum y lo comparas con ==, lanzas una excepción con throw y capturas otra con try/catch. Entiendes que una excepción 'sube' hasta que alguien la maneja.",
        },
        goal: "Modelar valores fijos y manejar errores",
      },
      {
        id: 115,
        title: "Java moderno: records, lambdas, streams, Optional, genéricos",
        build:
          "El Java que verás de verdad en el bootcamp (no el de los tutoriales antiguos): records para datos, genéricos para tipar colecciones, lambdas y streams para procesar listas, y Optional para evitar los null.",
        steps: [
          {
            title: "Records: clases de datos en una línea",
            conceptId: "records-basic",
            code: {
              lang: "java",
              content: `// una clase que solo lleva datos, sin boilerplate:
public record TaskResponse(Long id, String title) {}

var r = new TaskResponse(1L, "Hola");
r.id();      // 1     (getter generado)
r.title();   // "Hola"`,
            },
            why: "Todos los DTOs del bootcamp (lo que entra y sale de la API) son records.",
          },
          {
            title: "Genéricos: colecciones tipadas",
            conceptId: "generics-basic",
            code: {
              lang: "java",
              content: `List<Task> tareas = new ArrayList<>();  // una lista DE Task
tareas.add(new Task("x"));
// tareas.add("texto");   // ❌ el compilador no te deja
Task t = tareas.get(0);   // sin castear: ya sabe que es Task`,
            },
          },
          {
            title: "Lambdas y streams: procesar listas",
            conceptId: "lambdas",
            code: {
              lang: "java",
              content: `List<Task> tareas = List.of(/* ... */);

// lambda: (parámetro) -> cuerpo
tareas.forEach(t -> System.out.println(t.getTitle()));

// stream: filtrar -> transformar -> recoger
List<String> titulos = tareas.stream()
    .filter(t -> t.isDone())
    .map(Task::getTitle)
    .toList();`,
            },
            why: "Esto es idéntico a .filter().map() de JS. Lo verás en casi todos los services (findAll().stream().map(...).toList()).",
          },
          {
            title: "Optional: adiós a los null",
            conceptId: "optional-basic",
            code: {
              lang: "java",
              content: `Optional<Task> posible = repo.findById(99L);

Task t = posible.orElseThrow(
    () -> new RuntimeException("no existe"));`,
            },
            why: "findById del repositorio devuelve Optional. Ese .orElseThrow(...) es justo el patrón del Módulo 1 para devolver un 404.",
          },
        ],
        checkpoint: {
          text: "Declaras un record y accedes a sus campos, filtras y transformas una List con stream, y manejas un Optional con orElseThrow. Reconocerás todo esto en cuanto empiece el Módulo 1.",
        },
        goal: "Leer y escribir el Java moderno que usa el bootcamp",
        isNew: true,
        recruiter: "Qué es un record y para qué se usa (DTOs)",
      },
      {
        id: 117,
        title: "🎮 Playground: practica todo lo anterior",
        build:
          "Hasta aquí has leído; ahora ESCRIBE. Un único archivo Java con 7 mini-retos (TODO) que cubren todo lo del módulo: variables, decisiones, bucles, métodos, objetos, streams y Optional. Lo ejecutas y ves tus resultados en la consola. Aprender a programar es teclear y equivocarse, no solo leer.",
        steps: [
          {
            title: "Crea tu archivo de práctica",
            text: "Crea un archivo llamado Playground.java (en cualquier carpeta, no hace falta un proyecto). Pega el esqueleto del siguiente paso. No te preocupes por equivocarte: para eso es.",
          },
          {
            title: "El reto: completa los TODO",
            text: "Cada bloque tiene una instrucción. Rellena el código bajo cada // TODO y ejecuta para ver si sale lo esperado. Hazlos de uno en uno.",
            file: "Playground.java",
            code: {
              lang: "java",
              content: `import java.util.List;
import java.util.Optional;

public class Playground {
    public static void main(String[] args) {

        // === Ej 1 · variables ===
        // TODO: crea un String con tu nombre y un int con tu edad,
        //       e imprime: "Soy <nombre> y tengo <edad> años".


        // === Ej 2 · decisión (if/else o ternario) ===
        int nota = 7;   // cámbiala y vuelve a ejecutar
        // TODO: imprime "Aprobado" si nota >= 5, si no "Suspenso".


        // === Ej 3 · bucle ===
        List<String> lenguajes = List.of("Java", "JS", "Python");
        // TODO: recorre la lista con for-each e imprime cada lenguaje.


        // === Ej 4 · método ===
        // TODO: llama a doble(21) (definido más abajo) e imprime el resultado.


        // === Ej 5 · objetos (OOP) ===
        // TODO: crea una Task con título "Practicar", llama a complete()
        //       e imprime su título y si está done.


        // === Ej 6 · stream ===
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
        // TODO: con stream, quédate solo con los pares, multiplícalos por 10
        //       y imprime la lista resultante.


        // === Ej 7 · Optional ===
        Optional<String> quizas = Optional.empty();
        // TODO: imprime su valor o, si está vacío, "sin valor" (usa orElse).
    }

    // ---- apoyo para los ejercicios (no lo toques) ----
    static int doble(int x) {
        return x * 2;
    }

    static class Task {
        private String title;
        private boolean done;
        Task(String title) { this.title = title; }
        void complete() { this.done = true; }
        String getTitle() { return title; }
        boolean isDone() { return done; }
    }
}`,
            },
          },
          {
            title: "Cómo ejecutarlo (sin Maven)",
            text: "Java 21 puede ejecutar un único archivo directamente, sin compilar a mano ni crear un proyecto. Desde la terminal, en la carpeta del archivo:",
            code: {
              lang: "bash",
              content: `java Playground.java`,
            },
            why: "Esto es el 'modo single-file' de Java: perfecto para practicar. Para una app de verdad sí usarás Maven (lo ves en la próxima lección).",
          },
          {
            title: "¿Atascado? Una posible solución",
            text: "Intenta cada ejercicio TÚ primero. Solo si te bloqueas, compara con esto (hay muchas formas válidas de resolverlo):",
            code: {
              lang: "java",
              content: `// Ej 1
String nombre = "Ana";
int edad = 30;
System.out.println("Soy " + nombre + " y tengo " + edad + " años");

// Ej 2
System.out.println(nota >= 5 ? "Aprobado" : "Suspenso");

// Ej 3
for (String l : lenguajes) System.out.println(l);

// Ej 4
System.out.println(doble(21));            // 42

// Ej 5
Task t = new Task("Practicar");
t.complete();
System.out.println(t.getTitle() + " · done=" + t.isDone());

// Ej 6
List<Integer> res = nums.stream()
    .filter(n -> n % 2 == 0)
    .map(n -> n * 10)
    .toList();
System.out.println(res);                  // [20, 40, 60]

// Ej 7
System.out.println(quizas.orElse("sin valor"));`,
            },
          },
        ],
        checkpoint: {
          text: "Al ejecutar, tu consola muestra (con tus datos): tu frase del Ej 1, 'Aprobado', los 3 lenguajes, 42, 'Practicar · done=true', [20, 40, 60] y 'sin valor'. Si lo lograste tecleándolo tú: ya no estás leyendo Java, lo estás escribiendo. 🎉",
        },
        goal: "Escribir y ejecutar Java de verdad, no solo leerlo",
        isNew: true,
      },
      {
        id: 116,
        title: "Del Java puro a Spring Boot",
        build:
          "El puente final: cómo se gestiona un proyecto Java de verdad (Maven), qué son las anotaciones que verás por todas partes, y la idea de inyección de dependencias. Después de esto, el Módulo 1 tiene sentido.",
        steps: [
          {
            title: "Maven: build y dependencias",
            conceptId: "maven",
            text: "Un proyecto Java real no se compila a mano. Maven lo hace, y baja las librerías que declaras en el pom.xml:",
            code: {
              lang: "xml",
              content: `<!-- pom.xml: declaras una dependencia y Maven la descarga -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>`,
            },
            why: "El pom.xml es el package.json de Java; añadir un 'starter' es como un npm install.",
          },
          {
            title: "Anotaciones: el lenguaje de Spring",
            conceptId: "annotations",
            text: "Una anotación (@Algo) es metadato que el framework lee. Ya conoces @Override; en Spring, una anotación convierte una clase normal en un componente web:",
            code: {
              lang: "java",
              content: `public class User {
    @Override                       // "esto redefine un método"
    public String toString() { return email; }
}

// en Spring, esta anotación hace de una clase un controlador web:
@RestController
public class TaskController { /* ... */ }`,
            },
          },
          {
            title: "Inyección de dependencias (la idea)",
            conceptId: "di-overview",
            text: "No crearás tus objetos con new: los declararás y Spring te los entregará ya montados. Es el corazón del framework. No tienes que dominarlo hoy; solo reconocer la idea cuando aparezca.",
          },
          {
            title: "Lo que viene ahora",
            text: "Con esto ya entiendes el terreno y el lenguaje. En el Módulo 1 montas tu primer backend real (Task API): verás clases (@Entity), interfaces (repositorios), records (DTOs), streams, Optional y anotaciones... todo lo que acabas de aprender, pero trabajando junto.",
          },
        ],
        checkpoint: {
          text: "Sabes qué es el pom.xml y para qué sirve Maven, reconoces una anotación y entiendes la idea de que el framework te entrega tus dependencias. Estás listo para el Módulo 1.",
        },
        goal: "Conectar los fundamentos con Spring Boot",
      },
    ],
    quiz: [
      {
        q: "¿Qué es un backend?",
        options: [
          "La interfaz que ve el usuario",
          "El lado servidor: lógica, datos y reglas, expuesto como una API",
          "La base de datos únicamente",
          "El navegador",
        ],
        answer: 1,
        explain:
          "El backend corre en el servidor: recibe peticiones, aplica reglas y guarda/lee datos. No tiene pantalla; expone una API que el frontend consume.",
      },
      {
        q: "Para comparar el contenido de dos String en Java usas:",
        options: ["==", ".equals()", "===", "el operador is"],
        answer: 1,
        explain:
          "== compara referencias (no fiable con objetos). Para comparar el contenido de objetos como String se usa .equals(). Es un error clásico al venir de JS.",
      },
      {
        q: "¿Qué hace la JVM?",
        options: [
          "Compila el código fuente",
          "Ejecuta el bytecode ya compilado en cualquier sistema operativo",
          "Es el editor de código",
          "Gestiona las dependencias",
        ],
        answer: 1,
        explain:
          "Escribes .java, el compilador genera bytecode (.class) y la JVM lo ejecuta. Por eso 'compila una vez, corre en cualquier sitio'.",
      },
      {
        q: "Diferencia entre una interfaz y una clase abstracta:",
        options: [
          "Son lo mismo",
          "La interfaz es solo un contrato; la abstracta puede tener estado y código común y solo se hereda una",
          "La interfaz puede instanciarse y la abstracta no",
          "La abstracta no puede tener métodos",
        ],
        answer: 1,
        explain:
          "Interfaz = contrato (puedes implementar varias). Abstracta = base parcial con código/estado compartido (solo heredas una). Contrato -> interface; código base -> abstract.",
      },
      {
        q: "¿Qué es un record en Java moderno?",
        options: [
          "Una fila de la base de datos",
          "Una clase de datos inmutable que se declara en una línea (ideal para DTOs)",
          "Un tipo de bucle",
          "Una anotación de Spring",
        ],
        answer: 1,
        explain:
          "Un record genera constructor, getters, equals/hashCode y toString por ti, y es inmutable. Es lo que se usa para los DTOs de la API.",
      },
      {
        q: "¿Qué es una anotación (@Algo)?",
        options: [
          "Un comentario que ignora el compilador",
          "Metadato que un framework como Spring lee para activar comportamiento",
          "Una variable global",
          "Un tipo de excepción",
        ],
        answer: 1,
        explain:
          "Una anotación es una etiqueta de metadatos. Por sí sola no hace nada; Spring las lee (p.ej. @RestController) y actúa en consecuencia.",
      },
    ],
  },
  {
    module: 1,
    title: "Fundamentos · construyendo la Task API",
    guided: true,
    project: {
      name: "Task API",
      desc: "Backend para gestionar tareas, de cero hasta tenerlo corriendo, validado, paginado y testeado. Cada concepto se explica cuando lo necesitas para una pieza concreta.",
      stack: "Spring Boot · PostgreSQL · Spring Data JPA · Lombok · JUnit 5",
    },
    architecture: {
      label: "Arquitectura del backend · organización por feature",
      tree: `com.tuempresa.taskapi/
├── TaskApiApplication.java     # arranque de la app
├── config/                     # configuración transversal
│   └── CorsConfig.java         # (Swagger, Security... van aquí)
├── task/                       # FEATURE: todo lo de tareas, junto
│   ├── Task.java               # entidad (@Entity)
│   ├── TaskStatus.java         # enum
│   ├── TaskController.java     # capa web (HTTP)
│   ├── TaskService.java        # lógica de negocio
│   ├── TaskRepository.java     # acceso a datos
│   ├── TaskMapper.java         # Entity <-> DTO
│   └── dto/
│       ├── CreateTaskRequest.java   # lo que entra
│       └── TaskResponse.java        # lo que sale
└── exception/                  # errores globales
    ├── ResourceNotFoundException.java
    └── GlobalExceptionHandler.java`,
      notes: [
        { path: "config/", desc: "Configuración que afecta a toda la app: CORS, Swagger y, más adelante, Spring Security." },
        { path: "task/", desc: "La feature completa en un solo package: controller, service, repository, mapper y dtos. Cuando añadas 'reservation/' o 'product/' será otra carpeta igual, autocontenida." },
        { path: "task/dto/", desc: "Los objetos de entrada/salida de la API, separados de la entidad." },
        { path: "exception/", desc: "Transversal: el manejador global y las excepciones de negocio que usa cualquier feature." },
      ],
      rationale:
        "Organizar POR FEATURE (no por capas) es lo que hace que el proyecto escale: añadir una funcionalidad nueva = añadir una carpeta sin tocar las demás, cada feature es autocontenida (fácil de entender, mover o borrar) y dos personas pueden trabajar en features distintas sin pisarse. Lo único transversal (config, exception) vive aparte porque lo comparten todas.",
    },
    lessons: [
      {
        id: 1,
        title: "Arrancar el proyecto",
        build:
          "Un proyecto Spring Boot que arranca, se conecta a Postgres y abre Swagger. Aún sin lógica: dejar el motor funcionando.",
        steps: [
          {
            title: "Generar el proyecto",
            conceptId: "spring-boot",
            text: "Entra a start.spring.io con estas opciones, descomprime y abre en IntelliJ IDEA.",
            code: {
              lang: "text",
              content: `Project: Maven · Language: Java · Java: 21 · Packaging: Jar
Spring Boot: última versión estable (no SNAPSHOT)

Dependencies:
  Spring Web · Spring Data JPA · PostgreSQL Driver · Lombok · Validation`,
            },
          },
          {
            title: "Entender qué son esas dependencias",
            conceptId: "starter",
            text: "Las que elegiste son starters: cada una activa una capacidad entera (web, JPA, validación). Ya vienen en el pom.xml generado, no tienes que añadirlas.",
          },
          {
            title: "Crear la base de datos",
            text: "Con Postgres corriendo, crea la BD desde psql o tu cliente (DBeaver/pgAdmin):",
            code: { lang: "sql", content: `CREATE DATABASE taskapi;` },
          },
          {
            title: "Configurar la conexión con perfiles",
            conceptId: "profiles",
            text: "Borra application.properties y crea application.yml:",
            file: "src/main/resources/application.yml",
            code: {
              lang: "yaml",
              content: `spring:
  profiles:
    active: dev
  datasource:
    url: jdbc:postgresql://localhost:5432/taskapi
    username: postgres
    password: postgres

---
spring:
  config:
    activate:
      on-profile: dev
  jpa:
    hibernate:
      ddl-auto: update   # crea/actualiza tablas en dev
    show-sql: true       # imprime el SQL en consola`,
            },
            why: "show-sql te dejará VER las queries; clave para entender el N+1 en el Módulo 2.",
          },
          {
            title: "Añadir Swagger",
            text: "Documentación interactiva de tu API, generada sola. Añade esta dependencia dentro de <dependencies> en pom.xml y arranca con ./mvnw spring-boot:run.",
            dependency: {
              name: "springdoc-openapi (Swagger)",
              xml: `<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.6.0</version>
</dependency>`,
            },
          },
        ],
        checkpoint: {
          text: "Arranca sin errores y abre Swagger. Aún no hay endpoints pero la página carga: confirma que la app y la conexión a BD funcionan.",
          code: { lang: "text", content: "http://localhost:8080/swagger-ui.html" },
        },
        goal: "Proyecto corriendo y conectado a Postgres",
      },
      {
        id: 2,
        title: "Primera entidad + ver datos reales",
        build:
          "Creas la entidad Task, su repositorio y un controller mínimo. Al final verás datos REALES saliendo por un endpoint y entenderás la arquitectura por capas porque la habrás construido.",
        steps: [
          {
            title: "Cómo se organiza el código",
            conceptId: "layers",
            text: "Hoy harás Controller → Repository directo para ver el flujo. En la lección 3 metemos el Service en medio y entiendes por qué hace falta.",
          },
          {
            title: "Crear la entidad Task",
            conceptId: "entity",
            file: "src/main/java/.../task/Task.java",
            code: {
              lang: "java",
              content: `@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Enumerated(EnumType.STRING)
    private TaskStatus status = TaskStatus.TODO;
}

// archivo aparte TaskStatus.java
public enum TaskStatus { TODO, IN_PROGRESS, DONE }`,
            },
            why: "Al arrancar, Hibernate creará la tabla 'task' sola (ddl-auto: update).",
          },
          {
            title: "Crear el repositorio",
            conceptId: "repository",
            file: "src/main/java/.../task/TaskRepository.java",
            code: {
              lang: "java",
              content: `public interface TaskRepository extends JpaRepository<Task, Long> {
}`,
            },
            why: "El service de la lección 3 inyectará este repositorio.",
          },
          {
            title: "Controller mínimo para VER que funciona",
            conceptId: "di",
            text: "Controller temporal que lista y crea. Sí, devuelve la entidad directa: en la lección 3 verás por qué eso es mala idea. El objetivo hoy es ver la cadena completa.",
            file: "src/main/java/.../task/TaskController.java",
            code: {
              lang: "java",
              content: `@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskRepository taskRepository;

    @GetMapping
    public List<Task> getAll() {
        return taskRepository.findAll();
    }

    @PostMapping
    public Task create(@RequestBody Task task) {
        return taskRepository.save(task);
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "POST a /api/tasks con {\"title\": \"Mi primera tarea\"}, luego GET /api/tasks: debe devolver tu tarea con id y status TODO. Acabas de recorrer Controller → Repository → Postgres y de vuelta.",
        },
        goal: "Ver datos reales saliendo de la BD por un endpoint",
      },
      {
        id: 3,
        title: "DTOs + Service (la arquitectura de verdad)",
        build:
          "Metes la capa Service y dejas de exponer la entidad usando DTOs. El controller queda limpio. Acabas con crear / listar / ver por id como en una empresa.",
        steps: [
          {
            title: "El problema: ¿por qué no devolver la entidad?",
            conceptId: "dto",
            file: "src/main/java/.../task/dto/TaskResponse.java",
            code: {
              lang: "java",
              content: `// lo que la API DEVUELVE
public record TaskResponse(Long id, String title, TaskStatus status) {}

// lo que la API RECIBE al crear
public record CreateTaskRequest(String title) {}`,
            },
          },
          {
            title: "Crear el Service",
            conceptId: "service",
            file: "src/main/java/.../task/TaskService.java",
            code: {
              lang: "java",
              content: `@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskResponse create(CreateTaskRequest req) {
        Task task = new Task();
        task.setTitle(req.title());
        task.setStatus(TaskStatus.TODO);
        return toResponse(taskRepository.save(task));
    }

    public List<TaskResponse> getAll() {
        return taskRepository.findAll().stream()
            .map(this::toResponse).toList();
    }

    public TaskResponse getById(Long id) {
        Task task = taskRepository.findById(id)
            .orElseThrow(() ->
                new ResourceNotFoundException("Tarea " + id + " no existe"));
        return toResponse(task);
    }

    private TaskResponse toResponse(Task t) {
        return new TaskResponse(t.getId(), t.getTitle(), t.getStatus());
    }
}`,
            },
            why: "orElseThrow lanza una excepción si no existe; en la lección 4 ese error se convierte en un 404 limpio.",
          },
          {
            title: "Limpiar el Controller (ahora usa el Service)",
            text: "El controller ya no toca el repositorio: solo recibe y responde. Compara con la lección 2.",
            file: "src/main/java/.../task/TaskController.java",
            code: {
              lang: "java",
              content: `@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping
    public TaskResponse create(@RequestBody CreateTaskRequest req) {
        return taskService.create(req);
    }

    @GetMapping
    public List<TaskResponse> getAll() { return taskService.getAll(); }

    @GetMapping("/{id}")
    public TaskResponse getById(@PathVariable Long id) {
        return taskService.getById(id);
    }
}`,
            },
          },
          {
            title: "Crear la excepción que usaste",
            file: "src/main/java/.../exception/ResourceNotFoundException.java",
            code: {
              lang: "java",
              content: `public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "POST para crear, GET /api/tasks/1 para verla. GET /api/tasks/999 da un 500 feo por ahora: en la lección 4 lo convertimos en 404. La respuesta ya es el DTO, no la entidad.",
        },
        goal: "Arquitectura Controller→Service→Repository con DTOs",
        recruiter: "Por qué nunca expones la entidad directa en la API",
      },
      {
        id: 4,
        title: "Validación + errores limpios + MapStruct",
        build:
          "La API rechaza datos malos con mensajes claros, los errores salen siempre con el mismo formato, y automatizas el mapeo con MapStruct.",
        steps: [
          {
            title: "Validar lo que entra",
            conceptId: "bean-validation",
            text: "El starter de validation ya lo añadiste al generar el proyecto. Añade anotaciones al DTO y marca el parámetro con @Valid.",
            file: "src/main/java/.../task/dto/CreateTaskRequest.java",
            code: {
              lang: "java",
              content: `public record CreateTaskRequest(
    @NotBlank(message = "El título es obligatorio")
    @Size(max = 120, message = "Máximo 120 caracteres")
    String title
) {}

// en el controller:
@PostMapping
public TaskResponse create(@Valid @RequestBody CreateTaskRequest req) {
    return taskService.create(req);
}`,
            },
          },
          {
            title: "Formato único de error",
            conceptId: "controller-advice",
            file: "src/main/java/.../exception/GlobalExceptionHandler.java",
            code: {
              lang: "java",
              content: `public record ApiError(int status, String message) {}

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ApiError notFound(ResourceNotFoundException ex) {
        return new ApiError(404, ex.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ApiError validation(MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors().stream()
            .map(e -> e.getField() + ": " + e.getDefaultMessage())
            .collect(Collectors.joining(", "));
        return new ApiError(400, msg);
    }
}`,
            },
            why: "Ahora el GET de un id inexistente devuelve un 404 limpio, no un 500.",
          },
          {
            title: "Automatizar el mapeo con MapStruct",
            conceptId: "mapstruct",
            text: "Añade AMBAS dependencias al pom.xml (la librería y el annotation processor). Si usas Lombok, el orden importa: Lombok debe ir antes que MapStruct en el processor.",
            dependency: {
              name: "MapStruct (2 piezas)",
              xml: `<!-- 1) en <dependencies> -->
<dependency>
    <groupId>org.mapstruct</groupId>
    <artifactId>mapstruct</artifactId>
    <version>1.6.2</version>
</dependency>

<!-- 2) en el maven-compiler-plugin, dentro de <annotationProcessorPaths> -->
<path>
    <groupId>org.mapstruct</groupId>
    <artifactId>mapstruct-processor</artifactId>
    <version>1.6.2</version>
</path>`,
              note: "Tras añadirlo, ejecuta ./mvnw clean compile para que se generen las clases.",
            },
            file: "src/main/java/.../task/TaskMapper.java",
            code: {
              lang: "java",
              content: `@Mapper(componentModel = "spring")
public interface TaskMapper {
    TaskResponse toResponse(Task task);
}

// en el service: inyecta TaskMapper y sustituye toResponse() manual por
// return taskMapper.toResponse(saved);`,
            },
          },
        ],
        checkpoint: {
          text: "POST con title vacío → 400 con 'title: El título es obligatorio'. GET de id inexistente → 404 limpio. Ya tienes errores de producción.",
        },
        goal: "API que valida y responde errores consistentes",
        recruiter: "Cómo manejas errores de forma global en vez de try/catch por endpoint",
        isNew: true,
      },
      {
        id: 5,
        title: "Paginación + filtro + CRUD completo",
        build:
          "Completas el CRUD (actualizar estado, borrar) y haces que el listado devuelva páginas y se filtre por estado.",
        steps: [
          {
            title: "Paginar el listado",
            conceptId: "pageable",
            file: "src/main/java/.../task/TaskController.java",
            code: {
              lang: "java",
              content: `// Controller
@GetMapping
public Page<TaskResponse> getAll(Pageable pageable) {
    return taskService.getAll(pageable);
}

// Service
public Page<TaskResponse> getAll(Pageable pageable) {
    return taskRepository.findAll(pageable).map(taskMapper::toResponse);
}`,
            },
          },
          {
            title: "Filtrar por estado",
            conceptId: "query-method",
            file: "src/main/java/.../task/TaskRepository.java",
            code: {
              lang: "java",
              content: `public interface TaskRepository extends JpaRepository<Task, Long> {
    Page<Task> findByStatus(TaskStatus status, Pageable pageable);
}`,
            },
          },
          {
            title: "Actualizar estado y borrar",
            file: "src/main/java/.../task/TaskService.java",
            code: {
              lang: "java",
              content: `public TaskResponse updateStatus(Long id, TaskStatus status) {
    Task task = taskRepository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("No existe"));
    task.setStatus(status);
    return taskMapper.toResponse(taskRepository.save(task));
}

public void delete(Long id) {
    if (!taskRepository.existsById(id))
        throw new ResourceNotFoundException("No existe");
    taskRepository.deleteById(id);
}`,
            },
          },
          {
            title: "Permitir que un frontend consuma la API (CORS)",
            conceptId: "cors",
            text: "Tu API ya funciona desde Swagger/Postman. Pero en cuanto la llames desde un React/Vite, el navegador la bloqueará si no habilitas CORS. Déjalo configurado ahora con un bean global.",
            file: "src/main/java/.../config/CorsConfig.java",
            code: {
              lang: "java",
              content: `@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:5173") // tu frontend (Vite)
            .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE");
    }
}`,
            },
            why: "Cuando añadas Spring Security (Módulo 3), la config de CORS pasa al SecurityFilterChain; este bean es la versión simple para una API aún sin seguridad.",
          },
        ],
        checkpoint: {
          text: "GET /api/tasks?page=0&size=5 → respuesta con 'content' y metadatos. PATCH del estado a DONE, lista de nuevo. DELETE y comprueba que desaparece. CRUD completo + paginación + CORS listo para tu frontend.",
        },
        goal: "CRUD completo, paginado y filtrable",
      },
      {
        id: 6,
        title: "Tests (lo que te separa del resto)",
        build:
          "Testeas el service aislado (sin BD) y el controller simulando HTTP. El día que más valoran en entrevistas Java.",
        steps: [
          {
            title: "Test del service con mocks",
            conceptId: "junit-mockito",
            text: "JUnit y Mockito ya vienen con spring-boot-starter-test (incluido al generar el proyecto). No añades nada.",
            file: "src/test/java/.../task/TaskServiceTest.java",
            code: {
              lang: "java",
              content: `@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @Mock TaskRepository taskRepository;
    @Mock TaskMapper taskMapper;
    @InjectMocks TaskService taskService;

    @Test
    void getById_lanzaError_siNoExiste() {
        when(taskRepository.findById(99L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> taskService.getById(99L))
            .isInstanceOf(ResourceNotFoundException.class);
    }
}`,
            },
          },
          {
            title: "Test del controller con MockMvc",
            conceptId: "webmvctest",
            file: "src/test/java/.../task/TaskControllerTest.java",
            code: {
              lang: "java",
              content: `@WebMvcTest(TaskController.class)
class TaskControllerTest {

    @Autowired MockMvc mockMvc;
    @MockBean TaskService taskService;

    @Test
    void getById_devuelve200() throws Exception {
        when(taskService.getById(1L))
            .thenReturn(new TaskResponse(1L, "Tarea", TaskStatus.TODO));

        mockMvc.perform(get("/api/tasks/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("Tarea"));
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "Ejecuta ./mvnw test. Todo en verde. Demostrado que tu lógica funciona y que sabes testear las dos capas clave.",
        },
        goal: "Service y controller testeados, build en verde",
        recruiter: "Diferencia entre @WebMvcTest y @SpringBootTest",
        isNew: true,
      },
      {
        id: 7,
        title: "Refactor + README + cierre",
        build:
          "Limpias, organizas por feature, escribes el README y dejas el proyecto presentable para GitHub.",
        steps: [
          {
            title: "Organizar por feature",
            text: "En vez de carpetas controller/, service/, repository/ mezcladas, agrupa por funcionalidad. Escala mejor cuando el proyecto crece.",
            code: {
              lang: "text",
              content: `com.tuempresa.taskapi/
  task/
    Task.java  TaskStatus.java  TaskController.java
    TaskService.java  TaskRepository.java  TaskMapper.java
    dto/ CreateTaskRequest.java  TaskResponse.java
  exception/
    ResourceNotFoundException.java  GlobalExceptionHandler.java`,
            },
          },
          {
            title: "Checklist de buenas prácticas",
            text: "¿El controller toca el repositorio directo? (no). ¿Algún endpoint devuelve la entidad? (no). ¿Errores con el mismo formato? ¿Hay tests? ¿Los nombres se entienden solos?",
          },
          {
            title: "Escribir el README",
            file: "README.md",
            code: {
              lang: "markdown",
              content: `# Task API
Backend de gestión de tareas en Spring Boot.

## Stack
Java 21 · Spring Boot · PostgreSQL · JPA · JUnit 5

## Arrancar
1. CREATE DATABASE taskapi;
2. ./mvnw spring-boot:run
3. Swagger: http://localhost:8080/swagger-ui.html

## Endpoints
POST /api/tasks · GET /api/tasks · GET /api/tasks/{id}
PATCH /api/tasks/{id} · DELETE /api/tasks/{id}`,
            },
          },
        ],
        checkpoint: {
          text: "Arranca, tests en verde, código ordenado por feature, README claro. Súbelo a GitHub: tu primer proyecto presentable.",
        },
        goal: "Proyecto 1 cerrado y subido a GitHub",
      },
    ],
    quiz: [
      {
        q: "¿Por qué el controller no debe acceder directamente al repository?",
        options: [
          "Por rendimiento, es más lento",
          "Para separar responsabilidades: la lógica vive en el service y el código queda testeable",
          "Porque Spring lo prohíbe y da error de compilación",
          "No importa, es indiferente",
        ],
        answer: 1,
        explain:
          "El controller solo recibe/responde; la lógica va en el service. Así puedes testear la lógica sin HTTP y cambiar piezas sin romper otras.",
      },
      {
        q: "¿Cuál es el principal motivo para devolver un DTO en vez de la entidad?",
        options: [
          "Los DTOs son más rápidos de serializar",
          "Para no exponer campos sensibles ni acoplar la API a la tabla",
          "Porque las entidades no se pueden convertir a JSON",
          "Es solo una convención sin efecto real",
        ],
        answer: 1,
        explain:
          "El DTO controla exactamente qué sale de la API: ocultas campos como password y desacoplas la API de tu esquema de BD.",
      },
      {
        q: "¿Qué hace @Valid en un parámetro del controller?",
        options: [
          "Convierte la entidad a DTO",
          "Activa la validación de las anotaciones del DTO antes de ejecutar la lógica",
          "Guarda el objeto en la base de datos",
          "Inyecta dependencias",
        ],
        answer: 1,
        explain:
          "@Valid dispara Bean Validation: si algún @NotBlank/@Size falla, Spring lanza la excepción antes de entrar a tu código.",
      },
      {
        q: "¿Para qué sirve @RestControllerAdvice?",
        options: [
          "Para crear endpoints REST",
          "Para capturar excepciones de todos los controllers en un solo sitio y dar respuestas consistentes",
          "Para configurar la base de datos",
          "Para paginar resultados",
        ],
        answer: 1,
        explain:
          "Centraliza el manejo de errores: un único lugar transforma cada excepción en un status + cuerpo, sin try/catch por endpoint.",
      },
      {
        q: "Diferencia entre @WebMvcTest y @SpringBootTest:",
        options: [
          "Son lo mismo con distinto nombre",
          "@WebMvcTest carga solo la capa web (rápido); @SpringBootTest arranca toda la app (lento, integración)",
          "@SpringBootTest solo testea la base de datos",
          "@WebMvcTest no permite mockear",
        ],
        answer: 1,
        explain:
          "@WebMvcTest = rápido, solo controller con el service mockeado. @SpringBootTest = contexto completo para tests de integración.",
      },
    ],
  },
  {
    module: 2,
    title: "Base de datos y lógica real · Sistema de Reservas",
    guided: true,
    project: {
      name: "Sistema de Reservas",
      desc: "Backend con DOS entidades relacionadas (Resource y Reservation) y DOS endpoints, que evita solapamientos de horario. Aplica las MISMAS reglas no negociables del Módulo 1 (DTO, validación, mapper, errores globales) y añade relaciones JPA, el N+1 y transacciones. Reutilizarás este módulo en el marketplace del Módulo 4.",
      stack: "+ Relaciones JPA · JPQL · @Transactional",
    },
    architecture: {
      label: "Arquitectura del backend · dos features relacionadas",
      tree: `com.tuempresa.bookings/
├── BookingsApplication.java
├── config/                          # CORS, Swagger
├── resource/                        # FEATURE 1: recursos reservables
│   ├── Resource.java                # entidad
│   ├── ResourceController.java      # /api/resources
│   ├── ResourceService.java
│   ├── ResourceRepository.java
│   ├── ResourceMapper.java
│   └── dto/
│       ├── CreateResourceRequest.java
│       └── ResourceResponse.java
├── reservation/                     # FEATURE 2: reservas (depende de resource)
│   ├── Reservation.java             # @ManyToOne -> Resource
│   ├── ReservationController.java   # /api/reservations
│   ├── ReservationService.java      # @Transactional, valida solapes
│   ├── ReservationRepository.java   # query de solape + N+1 resuelto
│   ├── ReservationMapper.java
│   └── dto/
│       ├── CreateReservationRequest.java
│       └── ReservationResponse.java
└── exception/                       # COMPARTIDO entre features
    ├── ResourceNotFoundException.java   # reutilizada del Módulo 1
    ├── SlotUnavailableException.java    # nueva (este módulo)
    └── GlobalExceptionHandler.java      # le añadimos el handler del 409`,
      notes: [
        { path: "resource/", desc: "Feature completa e independiente, MISMA estructura que task/ del Módulo 1: entidad, repo, service, controller, mapper y dtos." },
        { path: "reservation/", desc: "Segunda feature que DEPENDE de resource vía @ManyToOne. Mismo patrón de carpetas; su service añade la lógica de negocio (transacción + solapes)." },
        { path: "exception/", desc: "Transversal: las dos features comparten el GlobalExceptionHandler. Aquí registras la nueva excepción de negocio (slot ocupado -> 409)." },
      ],
      rationale:
        "Dos features = dos carpetas hermanas con el mismo patrón del Módulo 1. Lo que las relaciona (la clave foránea) vive en la entidad de reservation, no en una estructura aparte. Los errores se gestionan en UN solo handler compartido. Así, cuando en el Módulo 4 necesites reservas, copias la carpeta reservation/ y funciona.",
    },
    lessons: [
      {
        id: 8,
        title: "Feature Resource completa (repaso del patrón)",
        build:
          "El primer recurso reservable, aplicando TODAS las reglas del Módulo 1: entidad, DTOs, validación, mapper, service y errores. Acabas con /api/resources funcionando. Es el mismo patrón de feature que task/, para anclar cómo se ve una feature completa antes de complicarla.",
        steps: [
          {
            title: "Dónde va todo: la feature resource/",
            conceptId: "package-by-feature",
            text: "Crea el package resource/ con su subcarpeta dto/, igual que task/ en el Módulo 1. Todo lo de recursos vivirá aquí.",
          },
          {
            title: "Entidad Resource",
            conceptId: "entity",
            file: "src/main/java/.../resource/Resource.java",
            code: {
              lang: "java",
              content: `@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Resource {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
}`,
            },
          },
          {
            title: "Repository",
            conceptId: "repository",
            file: "src/main/java/.../resource/ResourceRepository.java",
            code: {
              lang: "java",
              content: `public interface ResourceRepository extends JpaRepository<Resource, Long> {
}`,
            },
          },
          {
            title: "DTOs con validación",
            conceptId: "dto",
            text: "Misma regla del Módulo 1: nunca expones la entidad. Request validado con @NotBlank, response plano.",
            file: "src/main/java/.../resource/dto/",
            code: {
              lang: "java",
              content: `// CreateResourceRequest.java
public record CreateResourceRequest(
    @NotBlank(message = "El nombre es obligatorio")
    String name
) {}

// ResourceResponse.java
public record ResourceResponse(Long id, String name) {}`,
            },
          },
          {
            title: "Mapper",
            conceptId: "mapstruct",
            file: "src/main/java/.../resource/ResourceMapper.java",
            code: {
              lang: "java",
              content: `@Mapper(componentModel = "spring")
public interface ResourceMapper {
    ResourceResponse toResponse(Resource resource);
}`,
            },
          },
          {
            title: "Service (reutiliza la excepción del Módulo 1)",
            conceptId: "service",
            text: "Fíjate: reutiliza ResourceNotFoundException, que ya creaste en el Módulo 1 y vive en exception/. No la dupliques.",
            file: "src/main/java/.../resource/ResourceService.java",
            code: {
              lang: "java",
              content: `@Service
@RequiredArgsConstructor
public class ResourceService {

    private final ResourceRepository resourceRepository;
    private final ResourceMapper resourceMapper;

    public ResourceResponse create(CreateResourceRequest req) {
        Resource r = new Resource();
        r.setName(req.name());
        return resourceMapper.toResponse(resourceRepository.save(r));
    }

    public List<ResourceResponse> getAll() {
        return resourceRepository.findAll().stream()
            .map(resourceMapper::toResponse).toList();
    }

    public ResourceResponse getById(Long id) {
        return resourceMapper.toResponse(
            resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Recurso " + id + " no existe")));
    }
}`,
            },
          },
          {
            title: "Controller /api/resources",
            text: "Con @Valid, igual que en el Módulo 1. El manejador global ya convierte los errores; no tocas nada de excepciones aquí.",
            file: "src/main/java/.../resource/ResourceController.java",
            code: {
              lang: "java",
              content: `@RestController
@RequestMapping("/api/resources")
@RequiredArgsConstructor
public class ResourceController {

    private final ResourceService resourceService;

    @PostMapping
    public ResourceResponse create(@Valid @RequestBody CreateResourceRequest req) {
        return resourceService.create(req);
    }

    @GetMapping
    public List<ResourceResponse> getAll() { return resourceService.getAll(); }

    @GetMapping("/{id}")
    public ResourceResponse getById(@PathVariable Long id) {
        return resourceService.getById(id);
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "POST /api/resources con {\"name\": \"Sala A\"} y GET /api/resources funcionan. POST con name vacío -> 400. GET /api/resources/999 -> 404 limpio. Es una feature idéntica en estructura a la Task API.",
        },
        goal: "Feature Resource completa con todas las reglas aplicadas",
      },
      {
        id: 9,
        title: "Entidad Reservation + la relación @ManyToOne",
        build:
          "La segunda entidad, conectada a Resource con @ManyToOne, y lo más importante: cómo reflejar la relación en los DTOs (exponer resourceId y resourceName, NUNCA la entidad Resource entera).",
        steps: [
          {
            title: "Cómo se mapea una relación",
            conceptId: "jpa-relations",
            text: "Una reserva pertenece a un recurso: @ManyToOne. Este es el lado DUEÑO (tiene la columna de clave foránea resource_id). Lo ponemos LAZY a propósito (lo entenderás en la lección 11).",
            file: "src/main/java/.../reservation/Reservation.java",
            code: {
              lang: "java",
              content: `@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Reservation {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "resource_id")   // la FK vive aquí
    private Resource resource;

    private LocalDateTime startsAt;
    private LocalDateTime endsAt;
}`,
            },
          },
          {
            title: "El lado inverso (opcional) con mappedBy",
            conceptId: "mappedby",
            text: "Solo si necesitas navegar de un recurso a sus reservas. Si lo añades, DEBE llevar mappedBy apuntando al campo 'resource' de Reservation, o Hibernate crearía una tabla extra.",
            file: "src/main/java/.../resource/Resource.java",
            code: {
              lang: "java",
              content: `// dentro de Resource.java (opcional)
@OneToMany(mappedBy = "resource")
private List<Reservation> reservations = new ArrayList<>();`,
            },
            why: "El dueño es Reservation (tiene la FK); Resource es el lado inverso. Por eso mappedBy va en el @OneToMany.",
          },
          {
            title: "DTOs: cómo manejar la relación",
            conceptId: "dto",
            text: "ESTA es la clave que faltaba. El request NO recibe el objeto Resource: recibe su id (resourceId). El response NO devuelve la entidad Resource: devuelve datos planos (resourceId + resourceName). Así no expones la entidad ni provocas bucles de JSON.",
            file: "src/main/java/.../reservation/dto/",
            code: {
              lang: "java",
              content: `// CreateReservationRequest.java  (lo que ENTRA)
public record CreateReservationRequest(
    @NotNull(message = "resourceId es obligatorio")
    Long resourceId,

    @NotNull @Future(message = "startsAt debe ser futuro")
    LocalDateTime startsAt,

    @NotNull @Future(message = "endsAt debe ser futuro")
    LocalDateTime endsAt
) {}

// ReservationResponse.java  (lo que SALE: relación aplanada)
public record ReservationResponse(
    Long id,
    Long resourceId,
    String resourceName,
    LocalDateTime startsAt,
    LocalDateTime endsAt
) {}`,
            },
          },
          {
            title: "Mapper que aplana la relación",
            conceptId: "mapstruct",
            text: "MapStruct saca resourceId y resourceName del Resource asociado con @Mapping. Aquí es donde la entidad relacionada se convierte en campos planos del DTO.",
            file: "src/main/java/.../reservation/ReservationMapper.java",
            code: {
              lang: "java",
              content: `@Mapper(componentModel = "spring")
public interface ReservationMapper {

    @Mapping(target = "resourceId", source = "resource.id")
    @Mapping(target = "resourceName", source = "resource.name")
    ReservationResponse toResponse(Reservation reservation);
}`,
            },
            why: "El acceso a resource.name dentro del mapper es lo que disparará el N+1 al listar; lo resolvemos en la lección 11.",
          },
        ],
        checkpoint: {
          text: "Arranca y revisa las tablas: 'reservation' debe tener una columna resource_id (la FK) y NO debe existir una tabla intermedia. Si la hay, te falta mappedBy en el lado inverso.",
        },
        goal: "Segunda entidad y relación @ManyToOne, reflejada en los DTOs",
        recruiter: "Por qué en el DTO expones resourceId y no el objeto entidad",
        isNew: true,
      },
      {
        id: 10,
        title: "Service de reservas + excepciones de ESTE caso",
        build:
          "El service que crea reservas dentro de una transacción, validando que el recurso existe (404) y que no haya solapamiento (409). Aquí ves exactamente DÓNDE y CÓMO se manejan las excepciones propias de este módulo.",
        steps: [
          {
            title: "La query que detecta solapamientos",
            conceptId: "jpql",
            text: "Dos rangos [a,b] y [c,d] se solapan si a < d Y c < b. Esa condición la preguntamos a la BD con JPQL. Si cuenta > 0, hay conflicto.",
            file: "src/main/java/.../reservation/ReservationRepository.java",
            code: {
              lang: "java",
              content: `public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {

    @Query("""
        SELECT COUNT(r) FROM Reservation r
        WHERE r.resource.id = :resourceId
          AND r.startsAt < :endsAt
          AND :startsAt < r.endsAt
        """)
    long countOverlapping(Long resourceId,
                          LocalDateTime startsAt,
                          LocalDateTime endsAt);
}`,
            },
          },
          {
            title: "Excepción de negocio + registrarla en el handler global",
            conceptId: "controller-advice",
            text: "Aquí está la respuesta a 'cómo manejo los errores de este caso': creas la excepción y AÑADES su handler al GlobalExceptionHandler del Módulo 1. No se maneja en el controller ni en el service: se centraliza, como siempre. Slot ocupado -> 409; rango inválido -> 400.",
            file: "exception/SlotUnavailableException.java  +  exception/GlobalExceptionHandler.java",
            code: {
              lang: "java",
              content: `// SlotUnavailableException.java  (nueva)
public class SlotUnavailableException extends RuntimeException {
    public SlotUnavailableException(String message) { super(message); }
}

// En GlobalExceptionHandler.java AÑADES estos dos métodos:
@ExceptionHandler(SlotUnavailableException.class)
@ResponseStatus(HttpStatus.CONFLICT)              // 409
public ApiError slotUnavailable(SlotUnavailableException ex) {
    return new ApiError(409, ex.getMessage());
}

@ExceptionHandler(IllegalArgumentException.class)
@ResponseStatus(HttpStatus.BAD_REQUEST)           // 400
public ApiError badRequest(IllegalArgumentException ex) {
    return new ApiError(400, ex.getMessage());
}`,
            },
            why: "Reusas el mismo ApiError y el mismo handler del Módulo 1: toda la app sigue respondiendo errores con el mismo formato.",
          },
          {
            title: "El service con @Transactional",
            conceptId: "transactional",
            text: "Comprobar disponibilidad y guardar deben ir juntos: por eso @Transactional. Busca el recurso (o 404), comprueba solape (o 409), guarda y devuelve el DTO.",
            file: "src/main/java/.../reservation/ReservationService.java",
            code: {
              lang: "java",
              content: `@Service
@RequiredArgsConstructor
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final ResourceRepository resourceRepository;
    private final ReservationMapper reservationMapper;

    @Transactional
    public ReservationResponse create(CreateReservationRequest req) {
        if (!req.startsAt().isBefore(req.endsAt()))
            throw new IllegalArgumentException("startsAt debe ser anterior a endsAt");

        Resource resource = resourceRepository.findById(req.resourceId())
            .orElseThrow(() -> new ResourceNotFoundException(
                "Recurso " + req.resourceId() + " no existe"));

        long overlaps = reservationRepository.countOverlapping(
            req.resourceId(), req.startsAt(), req.endsAt());
        if (overlaps > 0)
            throw new SlotUnavailableException("Esa franja ya está reservada");

        Reservation r = new Reservation();
        r.setResource(resource);
        r.setStartsAt(req.startsAt());
        r.setEndsAt(req.endsAt());
        return reservationMapper.toResponse(reservationRepository.save(r));
    }
}`,
            },
          },
          {
            title: "Controller /api/reservations",
            text: "Igual que siempre: recibe, valida con @Valid, delega. Las excepciones las traduce el handler global.",
            file: "src/main/java/.../reservation/ReservationController.java",
            code: {
              lang: "java",
              content: `@RestController
@RequestMapping("/api/reservations")
@RequiredArgsConstructor
public class ReservationController {

    private final ReservationService reservationService;

    @PostMapping
    public ReservationResponse create(
            @Valid @RequestBody CreateReservationRequest req) {
        return reservationService.create(req);
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "Crea un recurso. Reserva 10:00-11:00 (mañana) -> OK. Otra 10:30-11:30 mismo recurso -> 409. Recurso 999 -> 404. startsAt en pasado -> 400 por @Future. Las dos features colaboran y los errores salen consistentes.",
        },
        goal: "Crear reservas atómicas, sin solapes y con errores bien manejados",
        recruiter: "Qué pasa si falla a mitad de una operación con varias escrituras",
        isNew: true,
      },
      {
        id: 11,
        title: "Listar reservas + el problema N+1 (con alternativas)",
        build:
          "Listas reservas paginadas mostrando el recurso de cada una. Al hacerlo aparece el N+1; lo ves en la consola y lo resuelves, conociendo las alternativas y cuándo usar cada una.",
        steps: [
          {
            title: "Añade el listado (y provoca el problema)",
            text: "Listado paginado. Al mapear cada reserva, el mapper accede a resource.name (relación LAZY)... una query extra por cada reserva.",
            file: "src/main/java/.../reservation/ReservationService.java",
            code: {
              lang: "java",
              content: `@Transactional(readOnly = true)
public Page<ReservationResponse> list(Pageable pageable) {
    return reservationRepository.findAll(pageable)
        .map(reservationMapper::toResponse); // accede a resource.name (LAZY)
}`,
            },
          },
          {
            title: "Cuándo se cargan los datos",
            conceptId: "fetch-type",
          },
          {
            title: "Qué está pasando: el N+1",
            conceptId: "n-plus-1",
            text: "Con show-sql activo (Módulo 1), lista las reservas: verás 1 SELECT de reservas + 1 SELECT de recurso por CADA reserva. Eso es el N+1.",
          },
          {
            title: "Alternativas para resolverlo",
            conceptId: "join-fetch",
            text: "Tres opciones, de menos a más específica: (A) @EntityGraph -> recomendada cuando hay paginación; (B) JOIN FETCH en @Query -> ideal para listas SIN paginar; (C) proyección DTO directa en la query -> la más eficiente, devuelve solo lo que necesitas. Para nuestro listado paginado usamos @EntityGraph.",
            file: "src/main/java/.../reservation/ReservationRepository.java",
            code: {
              lang: "java",
              content: `// OPCIÓN A (la que usamos): @EntityGraph + paginación
@EntityGraph(attributePaths = "resource")
Page<Reservation> findAllBy(Pageable pageable);

// OPCIÓN B: JOIN FETCH (para listas sin paginar)
@Query("SELECT r FROM Reservation r JOIN FETCH r.resource")
List<Reservation> findAllWithResource();

// OPCIÓN C: proyección directa al DTO (la más eficiente)
@Query("""
    SELECT new com.tuempresa.bookings.reservation.dto.ReservationResponse(
        r.id, r.resource.id, r.resource.name, r.startsAt, r.endsAt)
    FROM Reservation r
    """)
Page<ReservationResponse> findAllAsResponse(Pageable pageable);`,
            },
            why: "Cuidado: JOIN FETCH + paginación pagina en memoria (mala idea con muchos datos). Por eso con Pageable se prefiere @EntityGraph o la proyección.",
          },
          {
            title: "Aplica la solución en el service",
            file: "src/main/java/.../reservation/ReservationService.java",
            code: {
              lang: "java",
              content: `@Transactional(readOnly = true)
public Page<ReservationResponse> list(Pageable pageable) {
    return reservationRepository.findAllBy(pageable) // trae el recurso de una
        .map(reservationMapper::toResponse);
}`,
            },
          },
        ],
        checkpoint: {
          text: "Vuelve a listar mirando la consola: ahora ves 1-2 queries en vez de 1+N. Sabes reproducir el N+1, verlo y resolverlo, y explicar las 3 alternativas.",
        },
        goal: "Listado eficiente sin N+1",
        recruiter: "Explicar el problema N+1 y las alternativas para resolverlo",
        isNew: true,
      },
      {
        id: 12,
        title: "Tests de la feature",
        build:
          "Testeas el service (recurso inexistente -> 404, solape -> 409) con Mockito y el controller con MockMvc, exactamente como en el Módulo 1.",
        steps: [
          {
            title: "Test del service",
            conceptId: "junit-mockito",
            text: "Mockeas los dos repositorios y el mapper. Pruebas los dos caminos de error de la lógica de negocio.",
            file: "src/test/java/.../reservation/ReservationServiceTest.java",
            code: {
              lang: "java",
              content: `@ExtendWith(MockitoExtension.class)
class ReservationServiceTest {

    @Mock ReservationRepository reservationRepository;
    @Mock ResourceRepository resourceRepository;
    @Mock ReservationMapper reservationMapper;
    @InjectMocks ReservationService service;

    private CreateReservationRequest req() {
        var s = LocalDateTime.now().plusDays(1);
        return new CreateReservationRequest(1L, s, s.plusHours(1));
    }

    @Test
    void lanzaNotFound_siRecursoNoExiste() {
        when(resourceRepository.findById(1L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.create(req()))
            .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void lanzaConflicto_siHaySolapamiento() {
        when(resourceRepository.findById(1L))
            .thenReturn(Optional.of(new Resource()));
        when(reservationRepository.countOverlapping(any(), any(), any()))
            .thenReturn(1L);
        assertThatThrownBy(() -> service.create(req()))
            .isInstanceOf(SlotUnavailableException.class);
    }
}`,
            },
          },
          {
            title: "Test del controller",
            conceptId: "webmvctest",
            text: "Compruebas que un solape se traduce en 409 (gracias al handler global, que @WebMvcTest carga automáticamente).",
            file: "src/test/java/.../reservation/ReservationControllerTest.java",
            code: {
              lang: "java",
              content: `@WebMvcTest(ReservationController.class)
class ReservationControllerTest {

    @Autowired MockMvc mockMvc;
    @MockBean ReservationService reservationService;

    @Test
    void devuelve409_siSolapamiento() throws Exception {
        when(reservationService.create(any()))
            .thenThrow(new SlotUnavailableException("ocupado"));

        String body = """
            {"resourceId":1,
             "startsAt":"2999-01-01T10:00:00",
             "endsAt":"2999-01-01T11:00:00"}
            """;

        mockMvc.perform(post("/api/reservations")
                .contentType(MediaType.APPLICATION_JSON).content(body))
            .andExpect(status().isConflict());
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "./mvnw test en verde, con los caminos de 404 y 409 cubiertos en service y controller.",
        },
        goal: "Feature de reservas testeada en sus dos capas",
      },
      {
        id: 13,
        title: "Refactor + dejar el módulo reutilizable",
        build:
          "Revisas que AMBAS features aplican las reglas y dejas el módulo autocontenido para enchufarlo al marketplace del Módulo 4 sin reescribir nada.",
        steps: [
          {
            title: "Checklist de las dos features",
            text: "Recórrelo: ¿resource/ y reservation/ tienen DTOs y validación? ¿Mapper en ambas? ¿Las excepciones (404, 409, 400) están en el handler global, no sueltas? ¿La relación es LAZY? ¿El listado evita el N+1? ¿El create está en @Transactional? Si algo falla, arréglalo ahora.",
          },
          {
            title: "Estructura final",
            text: "Compara tu proyecto con el árbol de arquitectura de arriba: dos features hermanas + exception/ compartido. Si copiaras reservation/ + resource/ a otro proyecto, funcionarían.",
          },
        ],
        checkpoint: {
          text: "Arranca, los tests pasan y la estructura coincide con la arquitectura del módulo. Reservas reutilizable y conectado de punta a punta.",
        },
        goal: "Módulo de reservas limpio, coherente y reutilizable",
      },
    ],
    quiz: [
      {
        q: "Al exponer una reserva en la API, ¿qué devuelves del recurso asociado?",
        options: [
          "La entidad Resource completa",
          "Datos planos en el DTO (resourceId y resourceName)",
          "Solo el objeto sin id",
          "Nada, el recurso no se expone",
        ],
        answer: 1,
        explain:
          "El DTO aplana la relación: devuelves resourceId y resourceName, nunca la entidad, para no acoplar la API ni provocar bucles de JSON.",
      },
      {
        q: "En la relación, ¿en qué entidad vive la clave foránea (el lado dueño)?",
        options: [
          "En Resource (@OneToMany)",
          "En Reservation (@ManyToOne)",
          "En una tabla intermedia",
          "En ninguna, JPA no usa FK",
        ],
        answer: 1,
        explain:
          "El @ManyToOne (Reservation) es el dueño y tiene la columna resource_id. El @OneToMany de Resource es el inverso y usa mappedBy.",
      },
      {
        q: "Una reserva que falla por solapamiento, ¿dónde se traduce a un 409?",
        options: [
          "En el controller con un try/catch",
          "En el service",
          "En el GlobalExceptionHandler (@RestControllerAdvice), centralizado",
          "No se puede devolver 409",
        ],
        answer: 2,
        explain:
          "El service lanza SlotUnavailableException; el handler global la convierte en 409. Mismo patrón centralizado del Módulo 1.",
      },
      {
        q: "Listas reservas paginadas y ves 1 query + N queries de recurso. ¿Mejor solución?",
        options: [
          "JOIN FETCH (pagina en memoria con muchos datos)",
          "@EntityGraph o una proyección DTO en la query",
          "Poner la relación en EAGER",
          "No se puede evitar",
        ],
        answer: 1,
        explain:
          "Con paginación, JOIN FETCH pagina en memoria. @EntityGraph o una proyección DTO traen el recurso en la misma query respetando el Pageable.",
      },
      {
        q: "¿Por qué @Transactional al crear la reserva?",
        options: [
          "Para acelerar la query",
          "Para que comprobar disponibilidad y guardar sean atómicos (todo o nada)",
          "Para paginar",
          "Para validar el DTO",
        ],
        answer: 1,
        explain:
          "Agrupa las operaciones: si algo falla, rollback. Evita estados a medias y reduce condiciones de carrera entre peticiones simultáneas.",
      },
    ],
  },
  {
    module: 3,
    title: "Seguridad + e-commerce backend",
    guided: true,
    project: {
      name: "E-commerce backend",
      desc: "Tienda completa con login por JWT y roles: registro/login, catálogo de productos (solo ADMIN edita), carrito por usuario y pedidos con checkout atómico. Aplica TODAS las reglas del Módulo 1-2 (DTO, validación, mapper, errores globales, transacciones) y añade Spring Security de verdad.",
      stack: "+ Spring Security · JWT · Roles · BCrypt",
    },
    architecture: {
      label: "Arquitectura del backend · seguridad + features",
      tree: `com.tuempresa.shop/
├── ShopApplication.java
├── config/
│   └── SecurityConfig.java          # SecurityFilterChain, CORS, PasswordEncoder
├── auth/                            # registro + login + JWT
│   ├── AuthController.java          # /api/auth/register, /login (públicos)
│   ├── AuthService.java
│   ├── JwtService.java              # generar / validar token
│   ├── JwtAuthFilter.java           # valida el token en cada request
│   └── dto/ (RegisterRequest, LoginRequest, AuthResponse)
├── user/
│   ├── User.java                    # entidad (email, password hasheado, role)
│   ├── Role.java                    # enum USER / ADMIN
│   ├── UserRepository.java
│   └── AppUserDetailsService.java   # puente con Spring Security
├── product/                         # FEATURE: catálogo (mismo patrón de siempre)
│   └── ... Controller/Service/Repository/Mapper/dto
├── cart/                            # FEATURE: carrito del usuario actual
│   └── ... Cart, CartItem, Controller/Service/Repository/dto
├── order/                           # FEATURE: pedidos (checkout transaccional)
│   └── ... Order, OrderItem, OrderStatus, Controller/Service/Repository/dto
└── exception/                       # el handler global compartido`,
      notes: [
        { path: "config/SecurityConfig.java", desc: "El centro de la seguridad: qué rutas son públicas/privadas, CORS, el encoder de contraseñas y el enchufe del filtro JWT." },
        { path: "auth/ + user/", desc: "auth/ gestiona registro, login y el token; user/ es la entidad y el puente (UserDetailsService) con Spring Security." },
        { path: "product/ cart/ order/", desc: "Tres features con el MISMO patrón del Módulo 1-2. La seguridad las protege por rol o por usuario, no cambia su estructura." },
        { path: "exception/", desc: "Sigue siendo el único sitio de errores; aquí caen también los de negocio del e-commerce (sin stock, etc.)." },
      ],
      rationale:
        "La seguridad vive aislada en config/ + auth/ + user/, y las features de negocio (product, cart, order) siguen el patrón de siempre sin contaminarse de lógica de seguridad: solo se anotan los endpoints. Así puedes añadir features nuevas sin tocar la seguridad, y cambiar la seguridad sin tocar las features.",
    },
    lessons: [
      {
        id: 14,
        title: "Spring Security: usuarios, roles y rutas",
        build:
          "Montas la base de seguridad: entidad User con rol, contraseñas hasheadas, el puente con Security y un SecurityFilterChain que abre /api/auth y protege el resto. Aún sin JWT (lo añades en la siguiente).",
        steps: [
          {
            title: "Añadir Spring Security",
            conceptId: "spring-security",
            text: "Añade el starter al pom.xml. En cuanto lo añadas, TODA la app queda protegida por defecto: eso es lo que iremos abriendo.",
            dependency: {
              name: "Spring Security",
              xml: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>`,
            },
          },
          {
            title: "Entidad User + rol",
            conceptId: "entity",
            text: "La contraseña se guardará hasheada (siguiente paso). El rol es un enum.",
            file: "src/main/java/.../user/User.java",
            code: {
              lang: "java",
              content: `public enum Role { USER, ADMIN }   // Role.java

@Entity
@Table(name = "users")            // 'user' es palabra reservada en SQL
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String email;

    private String password;       // se guarda hasheado, nunca en claro

    @Enumerated(EnumType.STRING)
    private Role role = Role.USER;
}`,
            },
          },
          {
            title: "Repository del usuario",
            conceptId: "repository",
            file: "src/main/java/.../user/UserRepository.java",
            code: {
              lang: "java",
              content: `public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}`,
            },
          },
          {
            title: "El puente con Spring Security",
            conceptId: "user-details",
            text: "Security no conoce tu tabla. Este servicio busca tu User por email y lo adapta a un UserDetails con su rol (ROLE_USER / ROLE_ADMIN).",
            file: "src/main/java/.../user/AppUserDetailsService.java",
            code: {
              lang: "java",
              content: `@Service
@RequiredArgsConstructor
public class AppUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) {
        User u = userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException(email));
        return org.springframework.security.core.userdetails.User
            .withUsername(u.getEmail())
            .password(u.getPassword())
            .roles(u.getRole().name())   // ROLE_USER / ROLE_ADMIN
            .build();
    }
}`,
            },
          },
          {
            title: "El SecurityFilterChain + encoder",
            conceptId: "security-filter-chain",
            text: "Define qué es público y qué no, desactiva CSRF (API REST), pone sesión STATELESS y declara el encoder de contraseñas. El filtro JWT lo enchufamos en la lección 16 (de momento déjalo comentado o créalo vacío).",
            file: "src/main/java/.../config/SecurityConfig.java",
            code: {
              lang: "java",
              content: `@Configuration
@EnableWebSecurity
@EnableMethodSecurity              // habilita @PreAuthorize
@RequiredArgsConstructor
public class SecurityConfig {

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(c -> c.disable())
            .cors(Customizer.withDefaults())          // usa tu CorsConfig
            .sessionManagement(s -> s.sessionCreationPolicy(
                SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**",
                                 "/swagger-ui/**", "/v3/api-docs/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/products/**").permitAll()
                .anyRequest().authenticated());
        return http.build();
    }

    @Bean
    PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Bean
    AuthenticationManager authManager(AuthenticationConfiguration c) throws Exception {
        return c.getAuthenticationManager();
    }
}`,
            },
            why: "El CORS que configuraste en el Módulo 1 ahora lo gobierna Security (.cors(...)); por eso aquí lo activamos.",
          },
        ],
        checkpoint: {
          text: "Arranca. Cualquier endpoint protegido devuelve 401 sin autenticación; /api/auth/** y el GET de productos quedan abiertos. La tabla users existe. Aún no puedes loguearte: eso es la siguiente lección.",
        },
        goal: "Base de seguridad: usuarios, roles y reglas de acceso",
      },
      {
        id: 15,
        title: "JWT: registro y login que devuelven token",
        build:
          "El usuario se registra (contraseña hasheada) y hace login recibiendo un JWT. Montas el servicio de tokens, el de autenticación y el controller público /api/auth.",
        steps: [
          {
            title: "Añadir la librería de JWT",
            conceptId: "jwt",
            text: "Usamos jjwt. Añade las tres dependencias al pom.xml.",
            dependency: {
              name: "jjwt (JSON Web Token)",
              xml: `<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.12.6</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.12.6</version>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-jackson</artifactId>
    <version>0.12.6</version>
    <scope>runtime</scope>
</dependency>`,
            },
          },
          {
            title: "El servicio de tokens",
            conceptId: "stateless-auth",
            text: "Genera un token firmado con el email y el rol, y caducidad. (En producción la clave secreta va en una variable de entorno, no hardcodeada).",
            file: "src/main/java/.../auth/JwtService.java",
            code: {
              lang: "java",
              content: `@Service
public class JwtService {

    private final SecretKey key = Keys.hmacShaKeyFor(
        "cambia-esta-clave-secreta-de-al-menos-32-bytes!!".getBytes());

    public String generateToken(String email, String role) {
        return Jwts.builder()
            .subject(email)
            .claim("role", role)
            .issuedAt(new Date())
            .expiration(new Date(System.currentTimeMillis() + 86_400_000)) // 1 día
            .signWith(key)
            .compact();
    }

    public String extractEmail(String token) { return parse(token).getSubject(); }

    public boolean isValid(String token) {
        try { parse(token); return true; } catch (Exception e) { return false; }
    }

    private Claims parse(String token) {
        return Jwts.parser().verifyWith(key).build()
            .parseSignedClaims(token).getPayload();
    }
}`,
            },
          },
          {
            title: "DTOs de auth (validados)",
            conceptId: "dto",
            file: "src/main/java/.../auth/dto/",
            code: {
              lang: "java",
              content: `public record RegisterRequest(
    @Email @NotBlank String email,
    @Size(min = 8, message = "Mínimo 8 caracteres") String password) {}

public record LoginRequest(
    @NotBlank String email, @NotBlank String password) {}

public record AuthResponse(String token) {}`,
            },
          },
          {
            title: "El servicio de autenticación",
            conceptId: "password-encoder",
            text: "Registro: comprueba que el email no exista, hashea la contraseña y guarda. Login: delega en el AuthenticationManager (que usa tu UserDetailsService + el encoder) y, si va bien, devuelve el token.",
            file: "src/main/java/.../auth/AuthService.java",
            code: {
              lang: "java",
              content: `@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authManager;
    private final JwtService jwtService;

    public AuthResponse register(RegisterRequest req) {
        if (userRepository.findByEmail(req.email()).isPresent())
            throw new IllegalArgumentException("Email ya registrado");
        User u = new User();
        u.setEmail(req.email());
        u.setPassword(passwordEncoder.encode(req.password())); // hash
        u.setRole(Role.USER);
        userRepository.save(u);
        return new AuthResponse(
            jwtService.generateToken(u.getEmail(), u.getRole().name()));
    }

    public AuthResponse login(LoginRequest req) {
        authManager.authenticate(
            new UsernamePasswordAuthenticationToken(req.email(), req.password()));
        User u = userRepository.findByEmail(req.email()).orElseThrow();
        return new AuthResponse(
            jwtService.generateToken(u.getEmail(), u.getRole().name()));
    }
}`,
            },
          },
          {
            title: "El controller público",
            file: "src/main/java/.../auth/AuthController.java",
            code: {
              lang: "java",
              content: `@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest req) {
        return authService.register(req);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        return authService.login(req);
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "POST /api/auth/register con email y password -> recibes un token. POST /api/auth/login con esas credenciales -> otro token. Mira en la BD: la contraseña está hasheada (empieza por $2a$), no en claro.",
        },
        goal: "Registro y login funcionando, devolviendo JWT",
        recruiter: "Por qué JWT y qué guardas (y qué NO) en el token",
      },
      {
        id: 16,
        title: "Filtro JWT + proteger por rol",
        build:
          "Cierras el círculo: un filtro valida el token en cada petición y autentica al usuario, y proteges endpoints por rol con @PreAuthorize.",
        steps: [
          {
            title: "El filtro que valida el token",
            conceptId: "jwt-filter",
            text: "Lee la cabecera Authorization, valida el token, carga el usuario y lo deja autenticado para el resto de la petición.",
            file: "src/main/java/.../auth/JwtAuthFilter.java",
            code: {
              lang: "java",
              content: `@Component
@RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest req,
            HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {

        String header = req.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            if (jwtService.isValid(token)) {
                String email = jwtService.extractEmail(token);
                UserDetails user = userDetailsService.loadUserByUsername(email);
                var auth = new UsernamePasswordAuthenticationToken(
                    user, null, user.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }
        chain.doFilter(req, res);
    }
}`,
            },
          },
          {
            title: "Enchufar el filtro en el SecurityConfig",
            conceptId: "security-filter-chain",
            text: "Inyecta el filtro y añádelo antes del filtro estándar de usuario/contraseña.",
            file: "src/main/java/.../config/SecurityConfig.java",
            code: {
              lang: "java",
              content: `// inyecta el filtro:
private final JwtAuthFilter jwtAuthFilter;

// dentro del filterChain, al final de la cadena http:
    .addFilterBefore(jwtAuthFilter,
        UsernamePasswordAuthenticationFilter.class);`,
            },
            why: "Ahora cualquier petición con 'Authorization: Bearer <token>' válido queda autenticada automáticamente.",
          },
          {
            title: "Proteger endpoints por rol",
            conceptId: "method-security",
            text: "Con @EnableMethodSecurity ya activado, anota los endpoints sensibles. Esto lo usarás en el controller de productos (siguiente lección).",
            code: {
              lang: "java",
              content: `@PostMapping
@PreAuthorize("hasRole('ADMIN')")   // solo ADMIN
public ProductResponse create(@Valid @RequestBody CreateProductRequest req) {
    return productService.create(req);
}`,
            },
          },
        ],
        checkpoint: {
          text: "Llama a un endpoint protegido SIN token -> 401. Con el token del login en la cabecera 'Authorization: Bearer ...' -> 200. Un endpoint @PreAuthorize('hasRole(ADMIN)') con un token de USER -> 403.",
        },
        goal: "Autenticación por token y autorización por rol funcionando",
        recruiter: "Diferencia entre 401 (no autenticado) y 403 (sin permiso)",
        isNew: true,
      },
      {
        id: 17,
        title: "Feature Product (catálogo)",
        build:
          "El catálogo con el patrón de siempre: entidad, DTOs, validación, mapper, service, controller paginado. Lectura pública; crear/editar/borrar solo ADMIN.",
        steps: [
          {
            title: "Entidad + repository",
            conceptId: "entity",
            file: "src/main/java/.../product/Product.java",
            code: {
              lang: "java",
              content: `@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private BigDecimal price;
    private int stock;
}

// ProductRepository.java
public interface ProductRepository extends JpaRepository<Product, Long> {}`,
            },
          },
          {
            title: "DTOs validados + mapper",
            conceptId: "dto",
            file: "src/main/java/.../product/dto/ + ProductMapper.java",
            code: {
              lang: "java",
              content: `public record CreateProductRequest(
    @NotBlank String name,
    @NotNull @Positive BigDecimal price,
    @PositiveOrZero int stock) {}

public record ProductResponse(Long id, String name, BigDecimal price, int stock) {}

@Mapper(componentModel = "spring")
public interface ProductMapper {
    ProductResponse toResponse(Product product);
}`,
            },
          },
          {
            title: "Service",
            conceptId: "service",
            file: "src/main/java/.../product/ProductService.java",
            code: {
              lang: "java",
              content: `@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    public ProductResponse create(CreateProductRequest req) {
        Product p = new Product();
        p.setName(req.name());
        p.setPrice(req.price());
        p.setStock(req.stock());
        return productMapper.toResponse(productRepository.save(p));
    }

    public Page<ProductResponse> list(Pageable pageable) {
        return productRepository.findAll(pageable).map(productMapper::toResponse);
    }

    public ProductResponse getById(Long id) {
        return productMapper.toResponse(productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Producto no existe")));
    }
}`,
            },
          },
          {
            title: "Controller (lectura pública, escritura ADMIN)",
            conceptId: "method-security",
            file: "src/main/java/.../product/ProductController.java",
            code: {
              lang: "java",
              content: `@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;

    @GetMapping                         // público (lo abriste en SecurityConfig)
    public Page<ProductResponse> list(Pageable pageable) {
        return productService.list(pageable);
    }

    @GetMapping("/{id}")
    public ProductResponse getById(@PathVariable Long id) {
        return productService.getById(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")   // solo ADMIN
    public ProductResponse create(@Valid @RequestBody CreateProductRequest req) {
        return productService.create(req);
    }
}`,
            },
          },
        ],
        checkpoint: {
          text: "GET /api/products sin token -> 200 (público). POST /api/products con token de USER -> 403. Crea un usuario ADMIN a mano en la BD (o un endpoint de seed) y con su token el POST -> 200.",
        },
        goal: "Catálogo con lectura pública y escritura restringida a ADMIN",
      },
      {
        id: 18,
        title: "Feature Cart (carrito del usuario actual)",
        build:
          "Cada usuario tiene su carrito. Aquí aprendes a obtener el usuario autenticado para que nadie toque el carrito de otro, y validas stock al añadir.",
        steps: [
          {
            title: "Modelo del carrito",
            conceptId: "jpa-relations",
            text: "Un Cart por usuario con varias líneas (CartItem -> Product + cantidad). Relación @OneToMany/@ManyToOne como en el Módulo 2.",
            file: "src/main/java/.../cart/",
            code: {
              lang: "java",
              content: `@Entity @Getter @Setter @NoArgsConstructor
public class Cart {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String userEmail;          // dueño del carrito

    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CartItem> items = new ArrayList<>();
}

@Entity @Getter @Setter @NoArgsConstructor
public class CartItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY) private Cart cart;
    @ManyToOne(fetch = FetchType.LAZY) private Product product;
    private int quantity;
}`,
            },
          },
          {
            title: "Saber quién es el usuario actual",
            conceptId: "security-context",
            text: "El controller recibe @AuthenticationPrincipal: el usuario que el filtro JWT autenticó. El cliente NUNCA manda su id (sería inseguro); lo saca del token.",
            file: "src/main/java/.../cart/CartController.java",
            code: {
              lang: "java",
              content: `@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {
    private final CartService cartService;

    @GetMapping
    public CartResponse myCart(@AuthenticationPrincipal UserDetails user) {
        return cartService.getCart(user.getUsername());   // username = email
    }

    @PostMapping("/items")
    public CartResponse addItem(@AuthenticationPrincipal UserDetails user,
                                @Valid @RequestBody AddItemRequest req) {
        return cartService.addItem(user.getUsername(), req);
    }
}`,
            },
          },
          {
            title: "Service: validar stock al añadir",
            conceptId: "service",
            text: "Busca (o crea) el carrito del usuario, valida que haya stock y añade/actualiza la línea. Lógica de negocio real.",
            file: "src/main/java/.../cart/CartService.java",
            code: {
              lang: "java",
              content: `public CartResponse addItem(String userEmail, AddItemRequest req) {
    Cart cart = cartRepository.findByUserEmail(userEmail)
        .orElseGet(() -> createCartFor(userEmail));

    Product product = productRepository.findById(req.productId())
        .orElseThrow(() -> new ResourceNotFoundException("Producto no existe"));

    if (product.getStock() < req.quantity())
        throw new IllegalArgumentException("Stock insuficiente");

    // añadir o sumar a la línea existente...
    return cartMapper.toResponse(cartRepository.save(cart));
}`,
            },
          },
        ],
        checkpoint: {
          text: "Con un token de USER: POST /api/cart/items añade un producto a TU carrito. GET /api/cart muestra solo tu carrito. Otro usuario con su token ve el suyo, no el tuyo. Añadir más cantidad que el stock -> 400.",
        },
        goal: "Carrito por usuario, seguro y con validación de stock",
        recruiter: "Por qué el id del usuario sale del token y no del cliente",
        isNew: true,
      },
      {
        id: 19,
        title: "Feature Order + checkout transaccional",
        build:
          "El checkout: convertir el carrito en un pedido bajando stock y vaciando el carrito, todo de forma ATÓMICA. Aquí brilla @Transactional del Módulo 2.",
        steps: [
          {
            title: "Modelo del pedido",
            text: "Order con sus líneas (OrderItem, que congela precio y cantidad) y un estado (enum).",
            file: "src/main/java/.../order/",
            code: {
              lang: "java",
              content: `public enum OrderStatus { PENDING, PAID, SHIPPED }

@Entity @Table(name = "orders") @Getter @Setter @NoArgsConstructor
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String userEmail;
    @Enumerated(EnumType.STRING) private OrderStatus status = OrderStatus.PENDING;
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    private List<OrderItem> items = new ArrayList<>();
    private BigDecimal total;
}`,
            },
          },
          {
            title: "Checkout atómico",
            conceptId: "transactional",
            text: "Crear pedido + bajar stock de cada producto + vaciar el carrito DEBE ser todo o nada. Si un producto se quedó sin stock a mitad, rollback completo: no quieres un pedido a medias ni stock mal descontado.",
            file: "src/main/java/.../order/OrderService.java",
            code: {
              lang: "java",
              content: `@Transactional
public OrderResponse checkout(String userEmail) {
    Cart cart = cartRepository.findByUserEmail(userEmail)
        .orElseThrow(() -> new ResourceNotFoundException("Carrito vacío"));
    if (cart.getItems().isEmpty())
        throw new IllegalArgumentException("El carrito está vacío");

    Order order = new Order();
    order.setUserEmail(userEmail);

    for (CartItem item : cart.getItems()) {
        Product p = item.getProduct();
        if (p.getStock() < item.getQuantity())
            throw new IllegalArgumentException("Sin stock: " + p.getName());
        p.setStock(p.getStock() - item.getQuantity());   // baja stock
        order.getItems().add(toOrderItem(order, item));   // congela precio
    }
    order.setTotal(calcularTotal(order));
    Order saved = orderRepository.save(order);
    cart.getItems().clear();                              // vacía carrito
    cartRepository.save(cart);
    return orderMapper.toResponse(saved);
}`,
            },
            why: "Sin @Transactional, un fallo a mitad dejaría stock descontado pero sin pedido, o pedido sin vaciar el carrito. La transacción lo deshace todo si algo va mal.",
          },
          {
            title: "Controller",
            conceptId: "security-context",
            file: "src/main/java/.../order/OrderController.java",
            code: {
              lang: "java",
              content: `@PostMapping("/checkout")
public OrderResponse checkout(@AuthenticationPrincipal UserDetails user) {
    return orderService.checkout(user.getUsername());
}`,
            },
          },
        ],
        checkpoint: {
          text: "Con productos en el carrito, POST /api/orders/checkout crea el pedido, baja el stock de los productos y vacía el carrito. Si fuerzas un fallo (stock insuficiente en un item), NADA cambia: ni stock ni pedido. Eso es atomicidad.",
        },
        goal: "Checkout consistente y atómico",
      },
      {
        id: 20,
        title: "Tests de seguridad + refactor",
        build:
          "Testeas que la autorización funciona (USER vs ADMIN) y un flujo de compra, y dejas el proyecto limpio. Proyecto 3 cerrado.",
        steps: [
          {
            title: "Añadir spring-security-test",
            conceptId: "webmvctest",
            text: "Para simular usuarios con roles en los tests.",
            dependency: {
              name: "spring-security-test",
              xml: `<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-test</artifactId>
    <scope>test</scope>
</dependency>`,
            },
          },
          {
            title: "Test de autorización por rol",
            text: "@WithMockUser simula un usuario con un rol concreto. Compruebas que un USER no puede crear productos y un ADMIN sí.",
            file: "src/test/java/.../product/ProductSecurityTest.java",
            code: {
              lang: "java",
              content: `@WebMvcTest(ProductController.class)
class ProductSecurityTest {

    @Autowired MockMvc mockMvc;
    @MockBean ProductService productService;

    @Test
    @WithMockUser(roles = "USER")
    void usuarioNormal_noPuedeCrear() throws Exception {
        mockMvc.perform(post("/api/products")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"X\",\"price\":10,\"stock\":5}"))
            .andExpect(status().isForbidden());          // 403
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void admin_siPuedeCrear() throws Exception {
        when(productService.create(any()))
            .thenReturn(new ProductResponse(1L, "X", BigDecimal.TEN, 5));
        mockMvc.perform(post("/api/products")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"X\",\"price\":10,\"stock\":5}"))
            .andExpect(status().isOk());
    }
}`,
            },
          },
          {
            title: "Checklist + cierre",
            text: "¿Todas las features (product, cart, order) usan DTO, validación y mapper? ¿Las contraseñas se hashean? ¿El carrito/pedido sacan el usuario del token, no del cliente? ¿El checkout es @Transactional? ¿Los errores van al handler global? Sube el proyecto a GitHub.",
          },
        ],
        checkpoint: {
          text: "./mvnw test en verde, con los tests de rol (403/200) pasando. Flujo completo probado: registro -> login -> añadir al carrito -> checkout. Proyecto 3 listo para el portfolio.",
        },
        goal: "E-commerce backend seguro, testeado y cerrado",
        recruiter: "Cómo testeas endpoints protegidos por rol",
      },
    ],
    quiz: [
      {
        q: "¿Cómo se guardan las contraseñas?",
        options: [
          "En texto plano para poder compararlas",
          "Hasheadas con BCrypt (irreversible)",
          "Cifradas con la clave del JWT",
          "No se guardan",
        ],
        answer: 1,
        explain:
          "Se hashean con BCrypt antes de guardar. En login se compara el hash, nunca el texto. Guardarlas en claro es un fallo grave.",
      },
      {
        q: "¿Qué hace el filtro JWT en cada petición?",
        options: [
          "Genera un token nuevo",
          "Lee el token de la cabecera, lo valida y autentica al usuario en el contexto",
          "Cifra la respuesta",
          "Pagina los resultados",
        ],
        answer: 1,
        explain:
          "El OncePerRequestFilter lee 'Authorization: Bearer ...', valida la firma y deja al usuario autenticado para el resto de la petición.",
      },
      {
        q: "Un USER llama a un endpoint @PreAuthorize(\"hasRole('ADMIN')\"). Recibe:",
        options: ["200 OK", "401 No autenticado", "403 Prohibido", "404 No encontrado"],
        answer: 2,
        explain:
          "Está autenticado (no es 401) pero le falta el rol: 403 Forbidden. El 401 es para cuando ni siquiera hay autenticación.",
      },
      {
        q: "Para saber de quién es el carrito, el id del usuario:",
        options: [
          "Lo manda el cliente en el body",
          "Sale del token (usuario autenticado), nunca del cliente",
          "Se pide por query param",
          "Es siempre el id 1",
        ],
        answer: 1,
        explain:
          "Se obtiene del usuario autenticado (@AuthenticationPrincipal). Si lo mandara el cliente, cualquiera podría leer el carrito de otro.",
      },
      {
        q: "¿Por qué el checkout va en @Transactional?",
        options: [
          "Para que sea más rápido",
          "Para que crear pedido + bajar stock + vaciar carrito sea todo o nada",
          "Para validar el token",
          "Para paginar los pedidos",
        ],
        answer: 1,
        explain:
          "Son varias escrituras que deben ser atómicas: si una falla, rollback de todo. Nada de pedidos a medias o stock mal descontado.",
      },
    ],
  },
  {
    module: 4,
    title: "Marketplace WOW + entrevista",
    guided: false,
    project: {
      name: "Marketplace tipo Uber/Airbnb",
      desc: "El proyecto estrella: proveedores que publican servicios, clientes que reservan (reutilizando el Módulo 2), reseñas y rating. Acabas con Docker, CI y preparación de entrevista.",
      stack: "+ docker-compose · GitHub Actions · ownership",
    },
    lessons: [
      { id: 21, title: "Marketplace — diseño", build: "Proveedores, clientes y catálogo de servicios.", summary: ["Usuarios, proveedores y servicios", "Arquitectura del proyecto wow"], goal: "Arquitectura definida" },
      { id: 22, title: "Marketplace — lógica", build: "Publicación de servicios con reglas de negocio.", summary: ["Publicaciones de servicios", "Reglas de negocio"], goal: "Core funcionando" },
      { id: 23, title: "Reservas avanzadas", build: "Enchufas el módulo de reservas del Módulo 2.", summary: ["Reutilizar la lógica de reservas", "Disponibilidad y conflictos multi-proveedor"], goal: "Reservas integradas sin reescribir" },
      { id: 24, title: "Reseñas + rating", build: "Solo reseña quien reservó; media del proveedor.", summary: ["Lógica social real", "Validar que solo reseñe quien contrató"], goal: "Reseñas funcionando" },
      { id: 25, title: "Seguridad final", build: "Roles + ownership: un proveedor solo edita SUS servicios.", summary: ["Roles completos", "Ownership del recurso"], goal: "Marketplace seguro" },
      { id: 26, title: "Documentación", build: "Swagger pulido y paginación global.", summary: ["API documentada como empresa", "Paginación global"], goal: "Documentación profesional" },
      { id: 27, title: "docker-compose + CI", build: "Un comando levanta app + BD; cada push corre tests.", summary: ["docker-compose: backend + Postgres", "GitHub Actions con los tests"], goal: "Infra reproducible + CI verde", isNew: true },
      { id: 28, title: "Preparación entrevista", build: "Repasas preguntas clásicas y cómo contar tus proyectos.", summary: ["Preguntas reales de backend junior (España)", "Cómo explicar tus proyectos"], goal: "Discurso preparado" },
      { id: 29, title: "Simulación de entrevista", build: "Defiendes decisiones y respondes Q&A técnico.", summary: ["Revisión del proyecto", "Q&A técnico tipo recruiter"], goal: "Listo para entrevistar" },
    ],
  },
  {
    module: 5,
    title: "Docker + Git · empaqueta y versiona tu proyecto",
    guided: true,
    project: {
      name: "Task API dockerizada y en GitHub",
      desc: "Coges la Task API del Módulo 1 y la pones en condiciones de equipo: control de versiones con Git/GitHub y empaquetado con Docker, hasta levantar app + base de datos con un solo comando. Son las dos herramientas que se dan por sentadas en cualquier empresa.",
      stack: "Git · GitHub · Docker · docker-compose",
    },
    lessons: [
      {
        id: 30,
        title: "Git desde cero",
        build:
          "Conviertes la carpeta de la Task API en un repositorio Git, ignoras lo que no debe subir y haces tu primer commit.",
        steps: [
          {
            title: "Qué es y por qué",
            conceptId: "git",
          },
          {
            title: "Inicializar el repositorio",
            text: "Dentro de la carpeta del proyecto, arranca Git. Crea el repositorio local (.git).",
            code: {
              lang: "bash",
              content: `cd task-api
git init`,
            },
          },
          {
            title: "Ignorar lo que no debe subir",
            conceptId: "gitignore",
            text: "Antes del primer commit, crea el .gitignore. Si usas IntelliJ, suele generarte uno; revísalo.",
            file: ".gitignore",
            code: {
              lang: "text",
              content: `target/
*.class
.idea/
*.iml
.env`,
            },
            why: "Subir target/ o un .env con credenciales es un error clásico que se ve en entrevistas. Evítalo desde el commit 1.",
          },
          {
            title: "Tu primer commit",
            conceptId: "git-commit",
            text: "Pones los archivos en staging y creas la primera foto del proyecto.",
            code: {
              lang: "bash",
              content: `git add .
git commit -m "primer commit: Task API funcional"

git status   # ver el estado
git log      # ver el historial de commits`,
            },
          },
        ],
        checkpoint: {
          text: "git log debe mostrar tu commit. git status debe decir 'nothing to commit, working tree clean'. La carpeta target/ NO debe aparecer en git status (la ignora el .gitignore).",
        },
        goal: "Proyecto versionado con su primer commit",
      },
      {
        id: 31,
        title: "Ramas y subir a GitHub",
        build:
          "Trabajas una funcionalidad en una rama, la fusionas a main y subes el repo a GitHub: tu código respaldado y como portfolio.",
        steps: [
          {
            title: "Trabajar en una rama",
            conceptId: "git-branch",
            text: "Creas una rama para una funcionalidad, haces cambios y commits ahí, y luego la fusionas a main sin haber roto nada.",
            code: {
              lang: "bash",
              content: `git checkout -b feature/cors   # crea y cambia a la rama
# ...editas el CorsConfig...
git add . && git commit -m "add CORS config"

git checkout main              # vuelves a main
git merge feature/cors         # fusionas la rama`,
            },
          },
          {
            title: "Conectar con GitHub y subir",
            conceptId: "git-remote",
            text: "Crea un repositorio vacío en GitHub (sin README), copia su URL, enlázalo y sube. En equipos esto se hace vía Pull Request en vez de merge directo, pero el flujo de ramas es el mismo.",
            code: {
              lang: "bash",
              content: `git remote add origin https://github.com/tu-usuario/task-api.git
git push -u origin main

# a partir de aquí, cada vez:
git push`,
            },
            why: "Ya tienes tu proyecto público: es lo primero que mirará un recruiter.",
          },
        ],
        checkpoint: {
          text: "Refresca tu repo en GitHub: debe verse el código y, en el historial, tus commits (incl. el de la rama fusionada). git push no debe dar errores.",
        },
        goal: "Repo en GitHub con flujo de ramas",
      },
      {
        id: 32,
        title: "Docker: imagen vs contenedor",
        build:
          "Entiendes Docker levantando un Postgres en un contenedor con un solo comando, sin instalarlo en tu máquina.",
        steps: [
          {
            title: "Para qué sirve Docker",
            conceptId: "docker",
          },
          {
            title: "La distinción clave",
            conceptId: "docker-image-container",
          },
          {
            title: "Levantar Postgres en un contenedor",
            text: "Con Docker Desktop instalado y corriendo, arranca un Postgres. No instalas nada: Docker descarga la imagen y crea el contenedor.",
            code: {
              lang: "bash",
              content: `docker run --name pg \\
  -e POSTGRES_PASSWORD=postgres \\
  -e POSTGRES_DB=taskapi \\
  -p 5432:5432 -d postgres:16

docker ps          # contenedores en marcha
docker stop pg     # parar
docker start pg    # volver a arrancar`,
            },
            why: "postgres:16 es la IMAGEN; 'pg' es tu CONTENEDOR (la instancia en marcha).",
          },
        ],
        checkpoint: {
          text: "docker ps debe listar el contenedor 'pg'. Tu Task API debería poder conectarse a esa BD (mismo puerto 5432). Acabas de levantar una base de datos sin instalarla.",
        },
        goal: "Primer contenedor corriendo",
      },
      {
        id: 33,
        title: "Dockerfile de la app Spring",
        build:
          "Escribes la receta para empaquetar tu Task API en una imagen, usando multi-stage para que pese poco.",
        steps: [
          {
            title: "La receta de la imagen",
            conceptId: "dockerfile",
            text: "Crea un archivo llamado Dockerfile en la raíz del proyecto. La primera etapa compila con Maven; la segunda solo coge el .jar y el runtime de Java, así la imagen final es ligera.",
            file: "Dockerfile",
            code: {
              lang: "dockerfile",
              content: `# --- etapa 1: compilar ---
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# --- etapa 2: ejecutar (imagen ligera) ---
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`,
            },
          },
          {
            title: "Construir y arrancar la imagen",
            text: "Construyes la imagen (build) y arrancas un contenedor de tu app (run).",
            code: {
              lang: "bash",
              content: `docker build -t task-api .
docker run -p 8080:8080 task-api`,
            },
            why: "El '-t task-api' es el nombre de la imagen; el '.' indica que el Dockerfile está en la carpeta actual.",
          },
        ],
        checkpoint: {
          text: "docker build termina sin errores y docker run arranca la app. Ojo: aún necesita una BD accesible; eso lo resolvemos en la última lección juntando app + Postgres.",
        },
        goal: "Tu app empaquetada en una imagen Docker",
        isNew: true,
      },
      {
        id: 34,
        title: "docker-compose: app + base de datos",
        build:
          "El final: un solo comando levanta tu app Y Postgres conectados. Cualquiera clona el repo y lo arranca sin instalar nada.",
        steps: [
          {
            title: "Orquestar varios contenedores",
            conceptId: "docker-compose",
            text: "Crea compose.yml en la raíz. Define dos servicios (db y app) en la misma red interna: la app encuentra a Postgres por el nombre del servicio ('db'), no por localhost.",
            file: "compose.yml",
            code: {
              lang: "yaml",
              content: `services:
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: taskapi
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"

  app:
    build: .
    ports:
      - "8080:8080"
    depends_on:
      - db
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/taskapi
      SPRING_DATASOURCE_USERNAME: postgres
      SPRING_DATASOURCE_PASSWORD: postgres`,
            },
            why: "Fíjate en la URL: el host es 'db' (el nombre del servicio), no localhost. Esas variables SPRING_DATASOURCE_* sobreescriben tu application.yml: justo para esto servían los perfiles del Módulo 1.",
          },
          {
            title: "Levantar todo y pararlo",
            text: "Un comando construye la imagen de la app, arranca Postgres y conecta ambos.",
            code: {
              lang: "bash",
              content: `docker compose up --build   # levantar todo
docker compose down         # parar y limpiar`,
            },
          },
          {
            title: "Commit final",
            text: "Sube el Dockerfile y el compose.yml al repo. Así tu GitHub muestra un proyecto que cualquiera puede levantar en un comando.",
            code: {
              lang: "bash",
              content: `git add Dockerfile compose.yml
git commit -m "add Docker setup (app + postgres)"
git push`,
            },
          },
        ],
        checkpoint: {
          text: "Con todo parado, ejecuta docker compose up --build: deben arrancar db y app, y Swagger debe abrir en localhost:8080. Eso significa que tu proyecto entero corre desde cero con un comando. 🎉",
        },
        goal: "App + BD levantadas con un solo comando",
      },
    ],
    quiz: [
      {
        q: "¿Qué NO deberías subir nunca a un repositorio?",
        options: [
          "El código fuente (src/)",
          "Dependencias compiladas y credenciales (target/, .env)",
          "El README",
          "El pom.xml",
        ],
        answer: 1,
        explain:
          "target/ se regenera al compilar y un .env tiene secretos. Van en .gitignore. Subirlos es un error típico de junior.",
      },
      {
        q: "Diferencia entre imagen y contenedor:",
        options: [
          "Son sinónimos",
          "La imagen es la plantilla inmutable; el contenedor es la imagen en ejecución",
          "El contenedor es la plantilla; la imagen lo ejecuta",
          "La imagen solo sirve para bases de datos",
        ],
        answer: 1,
        explain:
          "Imagen = clase (plantilla); contenedor = instancia en marcha. De una imagen puedes arrancar varios contenedores.",
      },
      {
        q: "¿Qué problema resuelve docker-compose?",
        options: [
          "Compilar Java más rápido",
          "Levantar varios contenedores conectados (app + BD) con un solo comando",
          "Sustituir a Git",
          "Validar los DTOs",
        ],
        answer: 1,
        explain:
          "Compose orquesta varios servicios en una red interna; 'docker compose up' arranca app y base de datos juntas y conectadas.",
      },
      {
        q: "En el compose, ¿por qué la URL de la BD usa el host 'db' y no 'localhost'?",
        options: [
          "Es indiferente, ambos valen",
          "Porque dentro de la red de compose cada servicio se localiza por su nombre",
          "Porque localhost no existe en Linux",
          "Porque Postgres solo acepta 'db'",
        ],
        answer: 1,
        explain:
          "Los contenedores se comunican por el nombre del servicio dentro de la red interna de compose; 'localhost' apuntaría al propio contenedor de la app.",
      },
    ],
  },
  {
    module: 6,
    title: "Frontend · React + TypeScript que consume la API",
    guided: true,
    project: {
      name: "Task App (frontend)",
      desc: "Una interfaz en React + TypeScript que consume tu Task API del Módulo 1: lista, crea y borra tareas. Enfocado en afianzar lo que ya usas — componentes y props tipadas, estado y hooks — y en organizar el proyecto para que escale.",
      stack: "Vite · React · TypeScript · fetch",
    },
    architecture: {
      label: "Arquitectura del frontend · por responsabilidad y feature",
      tree: `src/
├── main.tsx              # punto de entrada
├── App.tsx               # layout / composición
├── types/                # tipos compartidos (el "contrato" con el backend)
│   └── task.ts
├── api/                  # capa de acceso a la API (fetch centralizado)
│   ├── client.ts         # base URL + helper fetch tipado
│   └── tasks.ts          # llamadas de tareas
├── hooks/                # custom hooks (lógica con estado reutilizable)
│   └── useTasks.ts
├── features/             # UI agrupada por funcionalidad
│   └── tasks/
│       ├── TaskList.tsx
│       ├── TaskItem.tsx
│       └── TaskForm.tsx
├── components/           # componentes UI genéricos y reutilizables
│   ├── Button.tsx
│   └── Spinner.tsx
└── lib/                  # utilidades varias (formato fechas, etc.)`,
      notes: [
        { path: "types/", desc: "Los tipos que comparten todos (Task, Page<T>). Son tu contrato con el backend: si la API cambia, lo tocas aquí." },
        { path: "api/", desc: "TODO el fetch vive aquí, nunca en los componentes. client.ts pone la URL base; tasks.ts expone getTasks/createTask/deleteTask." },
        { path: "hooks/", desc: "La lógica con estado (cargar, loading, error, mutaciones) encapsulada en custom hooks reutilizables." },
        { path: "features/", desc: "La UI de cada funcionalidad junta. Añadir una feature = añadir una carpeta, igual que en el backend." },
        { path: "components/", desc: "Piezas genéricas sin lógica de negocio (Button, Spinner) que se reutilizan en cualquier feature." },
      ],
      rationale:
        "La idea es la misma que en el backend: separar por responsabilidad (types/api/hooks/components) y agrupar la UI por feature. Lo clave: la capa api/ aislada evita esparcir fetch por los componentes, y types/ centraliza el contrato con el backend. Así el proyecto crece añadiendo carpetas, no ensuciando las que ya hay.",
    },
    lessons: [
      {
        id: 35,
        title: "Setup + estructura del proyecto",
        build:
          "Creas el proyecto React+TS con Vite, montas la estructura de carpetas de arriba y configuras la URL de la API por variable de entorno.",
        steps: [
          {
            title: "Crear el proyecto",
            text: "Vite te genera un proyecto React + TypeScript listo. Luego crea las carpetas de la arquitectura (types, api, hooks, features, components, lib).",
            code: {
              lang: "bash",
              content: `npm create vite@latest task-app -- --template react-ts
cd task-app
npm install
npm run dev   # arranca en http://localhost:5173`,
            },
          },
          {
            title: "Configurar la URL de la API",
            conceptId: "env-vars-vite",
            text: "Crea un .env en la raíz con la URL del backend. Añádelo al .gitignore.",
            file: ".env",
            code: { lang: "text", content: `VITE_API_URL=http://localhost:8080` },
            why: "Tu backend (Módulo 1) debe estar corriendo y con el CORS permitiendo http://localhost:5173, justo el que configuraste.",
          },
        ],
        checkpoint: {
          text: "npm run dev arranca el proyecto en localhost:5173 y ves la página por defecto de Vite. Las carpetas de la arquitectura están creadas (aún vacías).",
        },
        goal: "Proyecto React+TS con la estructura montada",
      },
      {
        id: 36,
        title: "Tipos + capa de API",
        build:
          "Defines los tipos que vienen del backend y centralizas TODO el fetch en la carpeta api/. Los componentes nunca llamarán a fetch directamente.",
        steps: [
          {
            title: "El contrato con el backend",
            conceptId: "fetch-typing",
            text: "Define los tipos que devuelve tu API. Ojo: los listados llegan como Page<T> (lo que devolvía tu endpoint paginado).",
            file: "src/types/task.ts",
            code: {
              lang: "typescript",
              content: `export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

export interface CreateTaskRequest {
  title: string;
}

// el backend devuelve Page<T> en los listados
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
}`,
            },
          },
          {
            title: "El cliente base",
            conceptId: "api-layer",
            text: "Un helper que pone la URL base, las cabeceras y tipa la respuesta. Todo el fetch pasará por aquí.",
            file: "src/api/client.ts",
            code: {
              lang: "typescript",
              content: `const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(\`\${BASE}\${path}\`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(\`API \${res.status}\`);
  // 204 No Content (ej. al borrar) no trae body
  return res.status === 204 ? (undefined as T) : res.json();
}`,
            },
          },
          {
            title: "Las llamadas de tareas",
            file: "src/api/tasks.ts",
            code: {
              lang: "typescript",
              content: `import { api } from "./client";
import type { Task, CreateTaskRequest, Page } from "../types/task";

export const getTasks = () =>
  api<Page<Task>>("/api/tasks?page=0&size=50");

export const createTask = (body: CreateTaskRequest) =>
  api<Task>("/api/tasks", { method: "POST", body: JSON.stringify(body) });

export const deleteTask = (id: number) =>
  api<void>(\`/api/tasks/\${id}\`, { method: "DELETE" });`,
            },
            why: "Si mañana cambia la URL o metes autenticación, lo tocas solo aquí; los componentes ni se enteran.",
          },
        ],
        checkpoint: {
          text: "El proyecto compila sin errores de TypeScript. Aún no se ve nada nuevo en pantalla, pero ya tienes el contrato con el backend y las funciones para llamarlo, todas tipadas.",
        },
        goal: "Tipos definidos y fetch centralizado",
        isNew: true,
      },
      {
        id: 37,
        title: "Componentes + props tipadas",
        build:
          "Creas los componentes de presentación (una tarea, la lista) recibiendo datos por props tipadas con TypeScript.",
        steps: [
          {
            title: "Qué es un componente",
            conceptId: "react-component",
          },
          {
            title: "Tipar las props",
            conceptId: "props-ts",
            text: "TaskItem recibe la tarea a mostrar y una función onDelete. El interface Props deja claro qué necesita y el editor te avisa si te equivocas.",
            file: "src/features/tasks/TaskItem.tsx",
            code: {
              lang: "tsx",
              content: `import type { Task } from "../../types/task";

interface Props {
  task: Task;
  onDelete: (id: number) => void;
}

export function TaskItem({ task, onDelete }: Props) {
  return (
    <li>
      <span>{task.title}</span>
      <span> · {task.status}</span>
      <button onClick={() => onDelete(task.id)}>Borrar</button>
    </li>
  );
}`,
            },
          },
          {
            title: "Componer la lista",
            text: "TaskList recibe las tareas y las pinta mapeando a TaskItem. Fíjate en la 'key': React la necesita para identificar cada elemento.",
            file: "src/features/tasks/TaskList.tsx",
            code: {
              lang: "tsx",
              content: `import type { Task } from "../../types/task";
import { TaskItem } from "./TaskItem";

interface Props {
  tasks: Task[];
  onDelete: (id: number) => void;
}

export function TaskList({ tasks, onDelete }: Props) {
  return (
    <ul>
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onDelete={onDelete} />
      ))}
    </ul>
  );
}`,
            },
            why: "Estos componentes son 'tontos': solo muestran lo que reciben. La lógica de dónde salen los datos la pondremos en un hook.",
          },
        ],
        checkpoint: {
          text: "Si pasas un array de tareas de prueba a <TaskList>, se pintan. Si intentas pasar una prop con el tipo equivocado, TypeScript te marca el error al instante.",
        },
        goal: "Componentes reutilizables con props tipadas",
      },
      {
        id: 38,
        title: "Estado y efectos (cargar datos)",
        build:
          "Cargas las tareas reales de tu API al montar el componente, usando useState para guardarlas y useEffect para pedirlas.",
        steps: [
          {
            title: "Guardar datos que cambian",
            conceptId: "react-state",
          },
          {
            title: "Pedir datos al montar",
            conceptId: "react-effect",
            text: "useEffect con [] corre una vez al montar: el momento ideal para llamar a tu API. Guardas el resultado en el estado y React repinta.",
            code: {
              lang: "tsx",
              content: `import { useState, useEffect } from "react";
import type { Task } from "../../types/task";
import { getTasks } from "../../api/tasks";
import { TaskList } from "./TaskList";

export function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    getTasks().then((page) => setTasks(page.content));
  }, []); // [] = solo al montar

  return <TaskList tasks={tasks} onDelete={() => {}} />;
}`,
            },
            why: "page.content porque tu API devuelve Page<T>, no un array pelado.",
          },
        ],
        checkpoint: {
          text: "Con el backend corriendo, al abrir la app ves las tareas reales de tu base de datos. Si no aparecen, abre la consola: un error de CORS significa revisar el CorsConfig del backend.",
        },
        goal: "Datos reales de la API pintados en pantalla",
      },
      {
        id: 39,
        title: "Custom hook: separar lógica de UI",
        build:
          "Sacas toda la lógica (cargar, loading, error, mutaciones) a un custom hook useTasks. Los componentes quedan limpios y la lógica es reutilizable.",
        steps: [
          {
            title: "Por qué un hook",
            conceptId: "custom-hook",
          },
          {
            title: "El hook useTasks",
            file: "src/hooks/useTasks.ts",
            code: {
              lang: "typescript",
              content: `import { useState, useEffect, useCallback } from "react";
import type { Task, CreateTaskRequest } from "../types/task";
import { getTasks, createTask, deleteTask } from "../api/tasks";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    getTasks()
      .then((page) => setTasks(page.content))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const add = async (body: CreateTaskRequest) => {
    await createTask(body);
    load(); // recargar para ver la nueva
  };

  const remove = async (id: number) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return { tasks, loading, error, add, remove };
}`,
            },
            why: "Ahora cualquier componente hace 'const { tasks, loading, add, remove } = useTasks()' sin saber nada de fetch ni de estado.",
          },
        ],
        checkpoint: {
          text: "Refactoriza TasksPage para usar el hook. Mismo resultado en pantalla, pero el componente ahora es de 5 líneas: la lógica vive en el hook.",
        },
        goal: "Lógica encapsulada y reutilizable",
        isNew: true,
      },
      {
        id: 40,
        title: "Formulario + mutaciones + cierre",
        build:
          "Añades el formulario para crear tareas y conectas crear/borrar con el hook. Estados de carga y error. Frontend completo consumiendo tu API.",
        steps: [
          {
            title: "Formulario controlado",
            text: "Un input cuyo valor vive en el estado (componente 'controlado'). Al enviar, llama a onAdd y limpia.",
            file: "src/features/tasks/TaskForm.tsx",
            code: {
              lang: "tsx",
              content: `import { useState } from "react";

interface Props {
  onAdd: (title: string) => void;
}

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");

  const submit = () => {
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={submit}>Añadir</button>
    </div>
  );
}`,
            },
          },
          {
            title: "Juntar todo",
            text: "La página final usa el hook y compone formulario + lista, con sus estados de carga y error.",
            file: "src/features/tasks/TasksPage.tsx",
            code: {
              lang: "tsx",
              content: `import { useTasks } from "../../hooks/useTasks";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

export function TasksPage() {
  const { tasks, loading, error, add, remove } = useTasks();

  if (loading) return <p>Cargando…</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Mis tareas</h1>
      <TaskForm onAdd={(title) => add({ title })} />
      <TaskList tasks={tasks} onDelete={remove} />
    </div>
  );
}`,
            },
            why: "Cierra el círculo: el frontend crea/lee/borra contra tu backend real. Súbelo a GitHub como otro proyecto del portfolio.",
          },
        ],
        checkpoint: {
          text: "Escribes una tarea, pulsas Añadir y aparece en la lista (se creó en tu BD vía API). La borras y desaparece. Tienes un fullstack funcionando: React+TS ↔ Spring Boot.",
        },
        goal: "Frontend completo conectado a tu API",
      },
    ],
    quiz: [
      {
        q: "¿Por qué centralizar el fetch en una carpeta api/ y no en los componentes?",
        options: [
          "Es más rápido",
          "Para tener las llamadas en un solo sitio: si cambia la URL o la auth, lo tocas una vez y los componentes quedan limpios",
          "React lo obliga",
          "Para que TypeScript funcione",
        ],
        answer: 1,
        explain:
          "La capa api/ aísla el detalle de red. Componentes y hooks llaman a funciones tipadas, no a fetch; el mantenimiento se concentra en un lugar.",
      },
      {
        q: "¿Qué hace useEffect(fn, []) con el array de dependencias vacío?",
        options: [
          "Corre en cada render",
          "Corre una sola vez, al montar el componente",
          "No corre nunca",
          "Corre al desmontar",
        ],
        answer: 1,
        explain:
          "Con [] el efecto se ejecuta una vez tras el primer render: el momento típico para cargar datos de la API.",
      },
      {
        q: "¿Para qué sirve tipar las props con un interface?",
        options: [
          "Para que el componente sea más rápido",
          "Para que el editor avise de errores (props mal pasadas o faltantes) antes de ejecutar",
          "Es obligatorio en React",
          "Para conectar con la base de datos",
        ],
        answer: 1,
        explain:
          "TypeScript convierte errores de runtime en errores que ves al escribir: sabes exactamente qué espera cada componente.",
      },
      {
        q: "¿Qué problema resuelve un custom hook como useTasks?",
        options: [
          "Acelera el fetch",
          "Saca la lógica con estado (cargar, loading, error, mutaciones) fuera del componente para reutilizarla",
          "Sustituye a la capa api/",
          "Reemplaza a useState",
        ],
        answer: 1,
        explain:
          "Encapsula la lógica repetida; los componentes solo consumen el resultado y quedan centrados en la presentación.",
      },
    ],
  },
  {
    module: 7,
    title: "Listo para producción · de 'funciona en mi máquina' a desplegable",
    guided: true,
    project: {
      name: "E-commerce endurecido para producción",
      desc: "Coges el backend del Módulo 3 y le pones lo que separa un proyecto de aprendizaje de uno desplegable de verdad: migraciones de BD versionadas (adiós a ddl-auto), configuración y secretos por entorno, observabilidad (health + métricas) y errores estándar con logs correlacionados. No añades negocio: endureces lo que ya funciona. Es el trabajo invisible que se da por sentado en cualquier empresa.",
      stack: "Flyway · Spring Boot Actuator · Micrometer · ProblemDetail (RFC 7807) · 12-factor",
    },
    architecture: {
      label: "Arquitectura · qué cambia para producción",
      tree: `com.tuempresa.shop/
├── config/
│   └── SecurityConfig.java
├── auth/
│   └── JwtService.java              # la clave secreta sale del código -> env var
├── exception/
│   └── GlobalExceptionHandler.java  # ahora devuelve ProblemDetail (RFC 7807)
├── observability/
│   └── CorrelationIdFilter.java     # un id por petición en cada log
├── ...features (product, cart, order)...   # SIN cambios de negocio
└── resources/
    ├── application.yml              # base, SIN secretos: usa variables
    ├── application-prod.yml         # perfil prod: ddl-auto=validate
    └── db/migration/                # FLYWAY: el esquema vive aquí
        ├── V1__init.sql
        └── V2__seed_admin.sql`,
      notes: [
        { path: "db/migration/", desc: "El esquema versionado en scripts SQL. Es la fuente de verdad de la BD, no Hibernate." },
        { path: "application.yml", desc: "Config base sin secretos: contraseñas y claves entran por variable de entorno." },
        { path: "application-prod.yml", desc: "El perfil de producción: ddl-auto=validate, métricas expuestas, logs sin SQL." },
        { path: "observability/ + exception/", desc: "Correlación de logs y el formato de error estándar de la industria." },
      ],
      rationale:
        "No tocas el negocio: cambias CÓMO se opera. El esquema pasa a migraciones (revisables en el Pull Request y reproducibles en cualquier entorno), los secretos salen del código, la app deja de ser una caja negra (health + métricas para que la plataforma la vigile) y los errores siguen un estándar. Casi ningún tutorial enseña esto, y es justo lo que distingue a alguien listo para un equipo real.",
    },
    lessons: [
      {
        id: 41,
        title: "Migraciones de BD con Flyway (adiós a ddl-auto)",
        build:
          "Sustituyes el ddl-auto: update de los módulos anteriores por migraciones versionadas: scripts SQL numerados que crean el esquema de forma reproducible y revisable. Es como se gestiona la BD en TODA empresa.",
        steps: [
          {
            title: "Por qué ddl-auto no llega a producción",
            conceptId: "flyway",
            text: "Hasta ahora Hibernate creaba las tablas solo (cómodo para aprender). En producción eso es impredecible y puede perder datos: el esquema se versiona en migraciones y Hibernate solo lo VALIDA.",
          },
          {
            title: "Añadir Flyway",
            text: "Añade la dependencia. Flyway se ejecuta solo al arrancar: busca scripts nuevos en db/migration y los aplica en orden.",
            dependency: {
              name: "Flyway",
              xml: `<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-database-postgresql</artifactId>
</dependency>`,
            },
          },
          {
            title: "La primera migración",
            text: "Crea el esquema del e-commerce a mano en SQL. La convención: V<versión>__<descripción>.sql. Fíjate que aquí también declaras índices, algo que con ddl-auto se olvida.",
            file: "src/main/resources/db/migration/V1__init.sql",
            code: {
              lang: "sql",
              content: `CREATE TABLE users (
    id       BIGSERIAL PRIMARY KEY,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role     VARCHAR(20)  NOT NULL
);

CREATE TABLE product (
    id    BIGSERIAL PRIMARY KEY,
    name  VARCHAR(255)  NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    stock INT           NOT NULL
);

-- un índice por el campo por el que más se busca
CREATE INDEX idx_product_name ON product(name);`,
            },
            why: "Cada cambio futuro del esquema es un script nuevo (V2__add_orders.sql...), nunca tocas el anterior. Flyway lleva el registro en la tabla flyway_schema_history.",
          },
          {
            title: "Cambiar el perfil de producción a validate",
            conceptId: "profiles",
            text: "En prod, Hibernate NO debe tocar el esquema: solo comprobar que tu modelo cuadra con las tablas que creó Flyway. Si no cuadra, la app no arranca (y mejor así).",
            file: "src/main/resources/application-prod.yml",
            code: {
              lang: "yaml",
              content: `spring:
  config:
    activate:
      on-profile: prod
  jpa:
    hibernate:
      ddl-auto: validate    # SOLO comprueba; nunca crea ni altera
    show-sql: false
  flyway:
    enabled: true           # aplica las migraciones al arrancar`,
            },
          },
        ],
        checkpoint: {
          text: "Borra la BD y arranca con el perfil prod: Flyway crea las tablas desde V1, y flyway_schema_history registra la migración aplicada. Cambia una entidad sin crear su migración -> la app NO arranca (validate detecta el desajuste). Eso es control real del esquema.",
        },
        goal: "Esquema versionado y reproducible con Flyway",
        recruiter: "Por qué ddl-auto: update no se usa en producción y qué se usa en su lugar",
        isNew: true,
      },
      {
        id: 42,
        title: "Configuración y secretos por entorno (12-factor)",
        build:
          "Sacas del código toda la configuración sensible (contraseña de la BD, clave del JWT) y la mueves a variables de entorno. La misma imagen corre en dev y en prod cambiando solo el entorno.",
        steps: [
          {
            title: "La regla: el código no contiene secretos",
            conceptId: "config-externalized",
            text: "Recuerda el JwtService del Módulo 3: la clave estaba hardcodeada (lo marcamos como deuda). Ahora lo arreglamos. Nada de contraseñas ni claves en el código ni en un yml versionado.",
          },
          {
            title: "Config base con variables (sin valores secretos)",
            text: "En application.yml referencias variables de entorno. Sintaxis: ${VARIABLE:valorPorDefecto}. Sin valor por defecto = obligatoria (la app no arranca sin ella, que es lo correcto para un secreto).",
            file: "src/main/resources/application.yml",
            code: {
              lang: "yaml",
              content: `spring:
  datasource:
    url: \${SPRING_DATASOURCE_URL:jdbc:postgresql://localhost:5432/shop}
    username: \${SPRING_DATASOURCE_USERNAME:postgres}
    password: \${SPRING_DATASOURCE_PASSWORD}   # sin default: obligatoria

app:
  jwt:
    secret: \${JWT_SECRET}                      # ya NO vive en el código
    expiration-ms: \${JWT_EXP_MS:86400000}`,
            },
          },
          {
            title: "Leer la config en el código (no más hardcode)",
            text: "El JwtService deja de tener la clave a fuego: la recibe de la configuración con @Value.",
            file: "src/main/java/.../auth/JwtService.java",
            code: {
              lang: "java",
              content: `@Service
public class JwtService {

    private final SecretKey key;

    public JwtService(@Value("\${app.jwt.secret}") String secret) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes());
    }
    // ...resto igual que en el Módulo 3
}`,
            },
            why: "La misma imagen corre en cualquier entorno: solo cambian las variables. Esa es la regla 12-factor.",
          },
          {
            title: "Secretos: en local vs en producción",
            conceptId: "gitignore",
            text: "En local, un archivo .env (en .gitignore, NUNCA en git) con esas variables. En producción los inyecta la plataforma: Docker secrets, Kubernetes Secrets o un gestor como Vault. Subir un secreto a git es un incidente de seguridad: si pasa, hay que rotar la clave, no basta con borrarla.",
            file: ".env  (local, en .gitignore)",
            code: {
              lang: "text",
              content: `SPRING_DATASOURCE_PASSWORD=postgres
JWT_SECRET=una-clave-larga-de-al-menos-32-bytes-solo-para-local`,
            },
          },
        ],
        checkpoint: {
          text: "Arranca SIN definir JWT_SECRET -> la app falla al arrancar (correcto: faltaba un secreto). Defínelo por variable de entorno y arranca bien. Busca en todo el repo (grep) 'cambia-esta-clave' y contraseñas: no debe quedar ningún secreto en el código.",
        },
        goal: "Cero secretos en el código; config por entorno",
        recruiter: "Dónde guardas la clave del JWT y la contraseña de la BD (y dónde NO)",
      },
      {
        id: 43,
        title: "Observabilidad: health checks + métricas",
        build:
          "Expones endpoints de salud y métricas con Actuator para que la plataforma (Docker/Kubernetes) sepa si tu app vive y está lista, y para poder medir latencia y errores en producción.",
        steps: [
          {
            title: "Qué es la observabilidad",
            conceptId: "actuator",
            text: "Una app en producción debe poder decir '¿estoy sana?' y '¿cómo voy de latencia/errores?'. Actuator da esos endpoints listos.",
            dependency: {
              name: "Actuator + métricas Prometheus",
              xml: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>`,
            },
          },
          {
            title: "Exponer health (liveness/readiness) y métricas",
            text: "Liveness = ¿el proceso vive? Readiness = ¿está listo para tráfico (BD conectada)? Kubernetes usa cada uno para algo distinto: reiniciar vs enrutar.",
            file: "src/main/resources/application.yml",
            code: {
              lang: "yaml",
              content: `management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      probes:
        enabled: true          # /actuator/health/liveness y /readiness
      show-details: when_authorized`,
            },
          },
          {
            title: "Que Docker espere a que esté SANA",
            text: "En el compose del Módulo 5, en vez de un depends_on a ciegas, la app declara un healthcheck contra Actuator. Así Docker (o Kubernetes) sabe cuándo está realmente lista, no solo 'arrancada'.",
            file: "compose.yml",
            code: {
              lang: "yaml",
              content: `  app:
    build: .
    environment:
      SPRING_PROFILES_ACTIVE: prod
      SPRING_DATASOURCE_PASSWORD: postgres
      JWT_SECRET: clave-solo-para-este-entorno
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/actuator/health"]
      interval: 10s
      timeout: 3s
      retries: 5`,
            },
            why: "Los secretos entran por environment (los lee tu application.yml del paso anterior). En prod real esos valores los pone Kubernetes, no el compose.",
          },
        ],
        checkpoint: {
          text: "GET /actuator/health -> {\"status\":\"UP\"}. Para la BD y vuelve a llamarlo: readiness pasa a DOWN (tu app sabe que no puede servir). GET /actuator/prometheus -> un montón de métricas (http_server_requests, jdbc...). Tu app ya no es una caja negra.",
        },
        goal: "App con health checks y métricas para producción",
        recruiter: "Diferencia entre liveness y readiness, y para qué las usa Kubernetes",
        isNew: true,
      },
      {
        id: 44,
        title: "Errores estándar (ProblemDetail) + logs correlacionados",
        build:
          "Migras el manejo global de errores al estándar RFC 7807 (ProblemDetail) y añades un id de correlación a cada petición, para poder seguir en los logs todo lo que pasó en una request. Cierras el módulo con un checklist de readiness.",
        steps: [
          {
            title: "El error estándar de la industria",
            conceptId: "problem-detail",
            text: "El GlobalExceptionHandler del Módulo 1 devolvía un ApiError casero. Spring soporta nativo el estándar RFC 7807 con la clase ProblemDetail: mismo patrón centralizado, contrato estándar.",
            file: "src/main/java/.../exception/GlobalExceptionHandler.java",
            code: {
              lang: "java",
              content: `@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ProblemDetail notFound(ResourceNotFoundException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
            HttpStatus.NOT_FOUND, ex.getMessage());
        pd.setTitle("Recurso no encontrado");
        return pd;   // Spring lo serializa como application/problem+json
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail validation(MethodArgumentNotValidException ex) {
        String detail = ex.getBindingResult().getFieldErrors().stream()
            .map(e -> e.getField() + ": " + e.getDefaultMessage())
            .collect(Collectors.joining(", "));
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
            HttpStatus.BAD_REQUEST, detail);
        pd.setTitle("Petición inválida");
        return pd;
    }
}`,
            },
            why: "Regla de oro: nunca expongas el stacktrace ni mensajes internos al cliente. El detalle técnico va a los logs, no a la respuesta.",
          },
          {
            title: "Un id por petición en cada log",
            conceptId: "structured-logging",
            text: "Un filtro asigna (o reutiliza) un id a cada petición y lo mete en el MDC, para que aparezca en TODAS las líneas de log de esa request. En producción esto es lo que te deja reconstruir qué pasó.",
            file: "src/main/java/.../observability/CorrelationIdFilter.java",
            code: {
              lang: "java",
              content: `@Component
public class CorrelationIdFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest req,
            HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {

        String id = Optional.ofNullable(req.getHeader("X-Correlation-Id"))
            .orElse(UUID.randomUUID().toString());
        MDC.put("correlationId", id);
        res.setHeader("X-Correlation-Id", id);
        try {
            chain.doFilter(req, res);
        } finally {
            MDC.clear();   // imprescindible: el hilo se reutiliza
        }
    }
}`,
            },
            why: "Incluye %X{correlationId} en el patrón de logback y, en prod, emite los logs en JSON: así una herramienta (Loki/ELK) los indexa y filtras por correlationId.",
          },
          {
            title: "Checklist de readiness (lo que revisa un lead)",
            text: "Antes de decir 'listo para desplegar': ¿el esquema va por Flyway (no ddl-auto)? ¿cero secretos en el código? ¿/actuator/health responde y distingue readiness? ¿los errores salen como problem+json sin filtrar internals? ¿cada log lleva correlationId? ¿la imagen Docker arranca con el perfil prod? Si todo es sí, esto se despliega.",
          },
        ],
        checkpoint: {
          text: "GET de un id inexistente -> 404 con cuerpo problem+json (type/title/status/detail) y cabecera X-Correlation-Id. Mira la consola: las líneas de esa petición llevan el mismo id. Recorre el checklist: todo en verde. Tu e-commerce ya es desplegable de verdad.",
        },
        goal: "Errores estándar, logs correlacionados y proyecto desplegable",
        recruiter: "Por qué nunca devuelves el stacktrace al cliente y cómo rastreas un fallo en producción",
      },
    ],
    quiz: [
      {
        q: "¿Cómo se gestiona el esquema de la BD en producción?",
        options: [
          "Con ddl-auto: update, que lo actualiza solo",
          "Con migraciones versionadas (Flyway/Liquibase) y ddl-auto: validate",
          "Borrando y recreando la BD en cada despliegue",
          "A mano por SSH cuando hace falta",
        ],
        answer: 1,
        explain:
          "El esquema vive en scripts SQL versionados que Flyway aplica en orden; Hibernate solo VALIDA que el modelo cuadra. ddl-auto: update no se usa en prod.",
      },
      {
        q: "¿Dónde debe estar la clave secreta del JWT?",
        options: [
          "Hardcodeada en el código, es más simple",
          "En application.yml subido a git",
          "En una variable de entorno que inyecta el entorno (nunca en git)",
          "En el propio token",
        ],
        answer: 2,
        explain:
          "Regla 12-factor: los secretos entran por variable de entorno. En local un .env (en .gitignore); en prod los inyecta la plataforma (Docker/K8s secrets, Vault).",
      },
      {
        q: "Diferencia entre liveness y readiness:",
        options: [
          "Son lo mismo",
          "Liveness = ¿el proceso vive? (si no, reiniciar); readiness = ¿está listo para tráfico? (si no, no enrutar)",
          "Readiness reinicia el pod y liveness enruta",
          "Solo existen en máquinas físicas",
        ],
        answer: 1,
        explain:
          "Kubernetes usa liveness para decidir si reinicia el contenedor y readiness para decidir si le manda tráfico (p.ej. si la BD aún no conecta).",
      },
      {
        q: "Ante un error, ¿qué devuelves al cliente?",
        options: [
          "El stacktrace completo para depurar",
          "Un cuerpo de error controlado (ProblemDetail), sin internals; el detalle va a los logs",
          "Un 200 con el error en el body",
          "Nada, solo el código de estado",
        ],
        answer: 1,
        explain:
          "Devuelves un error estándar (RFC 7807) con lo justo; el stacktrace y los mensajes internos van a los logs, nunca a la respuesta (filtran información).",
      },
      {
        q: "¿Para qué sirve el correlationId en los logs?",
        options: [
          "Para acelerar la app",
          "Para seguir en los logs todo lo que ocurrió en una misma petición",
          "Para cifrar los logs",
          "Para paginar resultados",
        ],
        answer: 1,
        explain:
          "Cada petición lleva un id en el MDC que aparece en todas sus líneas de log; así puedes reconstruir qué pasó en esa request concreta.",
      },
    ],
  },
  {
    module: 8,
    title: "Arquitectura de servicios · del monolito modular a microservicios",
    guided: true,
    project: {
      name: "E-commerce partido en servicios",
      desc: "El salto que querías aprender bien: coges el e-commerce (un monolito YA modular y endurecido) y ves CUÁNDO y CÓMO se parte en servicios como en una empresa real — empezando por la decisión más importante: cuándo NO hacerlo. Extraes catalog-service y order-service, los comunicas (síncrono y por eventos), los haces resilientes y los observas de punta a punta. Aquí no se trata de copiar código, sino de entender las fuerzas y los costes.",
      stack: "Spring Cloud Gateway · OpenFeign/RestClient · Resilience4j · Kafka · Outbox/Saga · OpenTelemetry",
    },
    architecture: {
      label: "Arquitectura · de un despliegue a varios servicios",
      tree: `[ ANTES ]  shop  (un solo despliegue, una sola BD)
              product · cart · order  -> todo junto

[ DESPUÉS ]
  api-gateway/              # única puerta de entrada (Spring Cloud Gateway)
        │
        ├──> catalog-service/        # dueño del catálogo
        │      ├── product/  (Controller/Service/Repo)
        │      └── BD propia: catalog_db
        │
        └──> order-service/          # dueño de pedidos y carrito
               ├── order/  cart/
               ├── BD propia: order_db
               └── CatalogClient (OpenFeign + Resilience4j) -> pregunta al catálogo

  kafka (broker)            # eventos: OrderPlaced, etc.
  config + discovery        # config centralizada y localización por nombre
  tracing/metrics/logs      # observabilidad distribuida (OpenTelemetry)`,
      notes: [
        { path: "api-gateway/", desc: "El cliente habla con UNA URL; el gateway enruta a cada servicio y centraliza CORS, JWT y rate limiting." },
        { path: "catalog-service / order-service", desc: "Cada uno es dueño de SU base de datos. order-service NO hace JOIN contra el catálogo: se lo pide por API." },
        { path: "kafka", desc: "Lo que no necesita respuesta inmediata (bajar inventario, facturar) viaja como eventos: desacopla en el tiempo." },
        { path: "tracing/metrics/logs", desc: "Una petición cruza varios servicios: necesitas trazas distribuidas para no quedarte ciego." },
      ],
      rationale:
        "Fíjate en el ANTES: el monolito modular del Módulo 1-7 ya tenía las fronteras dibujadas (product, cart, order). Por eso la extracción es barata: cada feature autocontenida se convierte en candidato a servicio. Partir bien (por bounded context, con BD propia) es el 80% del éxito; el resto (gateway, resiliencia, eventos, trazas) son las herramientas para que esos servicios convivan sin caerse entre ellos.",
    },
    lessons: [
      {
        id: 45,
        title: "¿Microservicios? Cuándo sí, cuándo no (y por qué monolito primero)",
        build:
          "La lección más importante del módulo, y la que más valoran en una entrevista: entender qué problema resuelven los microservicios, qué cuestan, y por qué casi siempre se empieza por un monolito modular. Sin escribir código: decidir bien.",
        steps: [
          {
            title: "El punto de partida correcto: monolito modular",
            conceptId: "modular-monolith",
            text: "Tu e-commerce es UN despliegue con módulos bien separados (product, cart, order). Eso es un monolito modular, y es lo que recomienda la mayoría de equipos para empezar: simple de operar, transacciones locales, sin red de por medio.",
          },
          {
            title: "Qué ganas y qué pagas con microservicios",
            conceptId: "microservices",
            text: "Ganas despliegue/escalado independiente, aislamiento de fallos y equipos autónomos. Pagas la red (latencia y fallos), las transacciones distribuidas, la consistencia eventual y muchísima complejidad operativa. No es una mejora 'gratis': es un intercambio.",
          },
          {
            title: "La regla de decisión",
            text: "Microservicios resuelven un problema ORGANIZATIVO y de escalado, no de código. Señales de que SÍ: varios equipos pisándose en el mismo repo, partes que necesitan escalar o desplegarse por separado, picos de carga muy distintos. Señales de que NO (lo habitual en un proyecto/equipo pequeño): lo haces 'porque mola', un solo equipo, producto aún cambiando rápido. La respuesta de senior: empieza monolito modular, extrae un servicio solo cuando el dolor sea real.",
            why: "En una entrevista, decir 'lo mantendría como monolito modular hasta tener una razón concreta para partir' demuestra criterio. Cantar microservicios para todo demuestra lo contrario.",
          },
        ],
        checkpoint: {
          text: "Sabrías responder en una entrevista: ¿qué problema resuelven los microservicios? ¿qué cuestan? ¿por qué empezar por un monolito? ¿qué señal concreta te haría partir el e-commerce? Si tienes respuestas claras, ya entiendes lo esencial.",
        },
        goal: "Criterio para decidir entre monolito y microservicios",
        recruiter: "Cuándo NO usar microservicios (la pregunta trampa que separa juniors de mids)",
        isNew: true,
      },
      {
        id: 46,
        title: "Extraer el primer servicio (bounded context + BD propia)",
        build:
          "Partes el e-commerce por su frontera de negocio natural: catalog-service (catálogo) y order-service (carrito + pedidos). Lo clave: cada servicio es dueño de su base de datos y nadie toca la del otro.",
        steps: [
          {
            title: "Por dónde se corta: bounded context",
            conceptId: "bounded-context",
            text: "No se parte por capa técnica, se parte por contexto de negocio. En tu e-commerce los contextos son claros: catálogo (product) y pedidos (cart + order, que van muy juntos). Buen corte = mucha cohesión dentro, poco acoplamiento fuera.",
          },
          {
            title: "Cada servicio, dueño de sus datos",
            conceptId: "database-per-service",
            text: "catalog-service tiene catalog_db; order-service tiene order_db. order-service ya NO puede hacer un JOIN contra la tabla product: esa tabla vive en otro servicio. Esto es lo que de verdad rompe el monolito.",
          },
          {
            title: "Qué se lleva cada uno (y qué se duplica a propósito)",
            text: "El OrderItem del Módulo 3 ya guardaba una COPIA del precio ('congela precio'). En servicios esto cobra sentido: order-service guarda el id y el precio del producto EN EL MOMENTO de la compra, no una FK al catálogo. Pequeñas duplicaciones controladas son normales y sanas entre servicios.",
            file: "order-service · order/OrderItem.java",
            code: {
              lang: "java",
              content: `@Entity @Getter @Setter @NoArgsConstructor
public class OrderItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long productId;        // referencia por ID, NO @ManyToOne a Product
    private String productName;    // copia del nombre en el momento
    private BigDecimal unitPrice;  // copia del precio en el momento
    private int quantity;

    @ManyToOne(fetch = FetchType.LAZY) private Order order;
}`,
            },
            why: "No hay @ManyToOne hacia Product porque Product vive en otra BD, en otro servicio. El acoplamiento entre servicios es por contrato (id), no por clave foránea.",
          },
        ],
        checkpoint: {
          text: "Tienes dos servicios, cada uno con su BD y su despliegue. order-service no tiene ni la entidad Product ni acceso a catalog_db. Si paras catalog_db, order-service sigue arrancando (aunque no podrá validar productos sin el catálogo: eso lo resolvemos ya).",
        },
        goal: "Servicios cortados por bounded context, con BD propia cada uno",
        recruiter: "Por qué cada microservicio tiene su propia BD y qué problema trae compartirla",
      },
      {
        id: 47,
        title: "Comunicación síncrona (OpenFeign) + resiliencia (Resilience4j)",
        build:
          "order-service necesita preguntar al catálogo si un producto existe y tiene stock. Lo haces con una llamada HTTP síncrona... y la blindas con timeout, retry y circuit breaker, porque en cuanto hay red, las cosas fallan.",
        steps: [
          {
            title: "Un servicio llamando a otro",
            conceptId: "openfeign",
            text: "Con OpenFeign declaras un interface y Spring genera el cliente HTTP. order-service llama a catalog-service como si fuera un método local (pero por debajo es una petición de red).",
            file: "order-service · catalog/CatalogClient.java",
            code: {
              lang: "java",
              content: `@FeignClient(name = "catalog-service")   // se resuelve por nombre (discovery)
public interface CatalogClient {

    @GetMapping("/api/products/{id}")
    ProductResponse getProduct(@PathVariable Long id);
}`,
            },
          },
          {
            title: "El problema del síncrono: acoplamiento temporal",
            conceptId: "resilience4j",
            text: "Si catalog-service está caído o lento, order-service también lo está. Por eso toda llamada entre servicios va con timeout, retry (para fallos transitorios) y circuit breaker (si el otro falla mucho, deja de llamarlo un rato y responde con un fallback).",
            file: "order-service · order/OrderService.java",
            code: {
              lang: "java",
              content: `@CircuitBreaker(name = "catalog", fallbackMethod = "catalogDown")
@Retry(name = "catalog")
public ProductResponse fetchProduct(Long id) {
    return catalogClient.getProduct(id);
}

// se ejecuta si el catálogo falla repetidamente o agota el timeout
private ProductResponse catalogDown(Long id, Throwable ex) {
    throw new ServiceUnavailableException(
        "Catálogo no disponible ahora mismo, inténtalo en unos segundos");
}`,
            },
          },
          {
            title: "Configurar los límites",
            text: "Timeouts cortos y un circuit breaker que abre cuando una proporción de llamadas falla. Estos números se ajustan; lo importante es que EXISTAN.",
            file: "order-service · application.yml",
            code: {
              lang: "yaml",
              content: `resilience4j:
  circuitbreaker:
    instances:
      catalog:
        sliding-window-size: 10
        failure-rate-threshold: 50      # abre si falla el 50%
        wait-duration-in-open-state: 10s
  retry:
    instances:
      catalog:
        max-attempts: 3
        wait-duration: 200ms`,
            },
            why: "Sin esto, un servicio lento provoca un fallo en cascada que tumba todo el sistema. Es de lo primero que pregunta un entrevistador de arquitectura de servicios.",
          },
        ],
        checkpoint: {
          text: "Con catalog-service arriba, crear un pedido valida el producto vía API. Apaga catalog-service: tras unos fallos, el circuit breaker abre y order-service responde rápido con un error controlado (503), en vez de colgarse esperando. Eso es resiliencia.",
        },
        goal: "Servicios que se comunican y no se derrumban entre sí",
        recruiter: "Qué es un circuit breaker y por qué toda llamada entre servicios lo necesita",
        isNew: true,
      },
      {
        id: 48,
        title: "API Gateway + configuración y descubrimiento centralizados",
        build:
          "Pones una única puerta de entrada delante de los servicios (el cliente no debe conocer cada uno) y centralizas cómo se localizan entre sí y de dónde sacan su configuración.",
        steps: [
          {
            title: "Una sola URL para el frontend",
            conceptId: "api-gateway",
            text: "Tu React no debe saber que hay un catalog-service y un order-service. El API Gateway es el único punto de entrada: enruta por path y centraliza CORS, validación del JWT y rate limiting.",
            file: "api-gateway · application.yml",
            code: {
              lang: "yaml",
              content: `spring:
  cloud:
    gateway:
      routes:
        - id: catalog
          uri: lb://catalog-service        # 'lb' = balanceado por nombre
          predicates:
            - Path=/api/products/**
        - id: orders
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**,/api/cart/**`,
            },
            why: "El frontend del Módulo 6 ahora apunta SOLO al gateway. La topología interna puede cambiar (más servicios, otros nombres) sin que el cliente se entere.",
          },
          {
            title: "Encontrarse por nombre y compartir config",
            conceptId: "service-discovery",
            text: "Los servicios no se localizan por IP fija (cambian al escalar): se registran y se buscan por NOMBRE (catalog-service). La config de todos vive centralizada, no copiada en cada uno.",
          },
          {
            title: "Dos enfoques (conócelos los dos)",
            text: "ENFOQUE SPRING CLOUD: Eureka/Consul para discovery + Spring Cloud Config para la configuración. ENFOQUE CLOUD-NATIVE (cada vez más común): lo delega todo en Kubernetes — Services con su DNS interno para el discovery, ConfigMaps/Secrets para la config. No memorices uno: entiende que el problema (localizar servicios y compartir config sin hardcodear) es el mismo, y que hoy muchos equipos lo resuelven con la plataforma, no con librerías.",
            why: "Saber que existen ambos enfoques y por qué, en una entrevista, vale más que dominar la config de Eureka de memoria.",
          },
        ],
        checkpoint: {
          text: "Llamas SIEMPRE al gateway (una URL): /api/products va al catálogo y /api/orders al de pedidos, sin que tú sepas dónde están. Levantas otra instancia de un servicio y el tráfico se reparte solo. El frontend solo conoce la URL del gateway.",
        },
        goal: "Entrada única + servicios que se localizan por nombre",
        recruiter: "Para qué sirve un API Gateway y qué centralizas en él",
      },
      {
        id: 49,
        title: "Eventos asíncronos (Kafka) + consistencia eventual + Outbox/Saga",
        build:
          "El checkout que en el Módulo 3 era una transacción atómica ya no puede serlo: toca varios servicios. Aprendes a coordinarlos con eventos, asumiendo consistencia eventual y garantizando que ningún evento se pierda (patrón Outbox).",
        steps: [
          {
            title: "De llamar a publicar",
            conceptId: "async-messaging",
            text: "Lo que no necesita respuesta inmediata (bajar inventario, emitir factura, enviar email) no se hace con llamadas síncronas: order-service PUBLICA un evento 'OrderPlaced' en Kafka y quien le interese lo consume cuando pueda.",
            file: "order-service · order/OrderService.java",
            code: {
              lang: "java",
              content: `@Transactional
public OrderResponse checkout(String userEmail) {
    Order order = buildOrderFromCart(userEmail);   // transacción LOCAL
    orderRepository.save(order);

    // en el MISMO commit: guarda el evento en la tabla outbox
    outboxRepository.save(OutboxEvent.of("OrderPlaced", toJson(order)));

    return orderMapper.toResponse(order);
}`,
            },
          },
          {
            title: "Quién lo consume",
            text: "inventory-service escucha el topic y baja el stock. Debe ser idempotente: si recibe el mismo evento dos veces (pasa en sistemas distribuidos), el resultado no cambia.",
            file: "inventory-service · OrderEventsListener.java",
            code: {
              lang: "java",
              content: `@KafkaListener(topics = "orders")
public void onOrderPlaced(OrderPlaced event) {
    inventoryService.decreaseStock(event.orderId(), event.items());
    // idempotente: si ya procesó este orderId, no vuelve a descontar
}`,
            },
          },
          {
            title: "Por qué Outbox y qué es una Saga",
            conceptId: "saga-outbox",
            text: "OUTBOX: guardar el pedido y publicar el evento no pueden ser dos pasos separados (si guardas el pedido y luego se cae antes de publicar, pierdes el evento). Por eso el evento se guarda en una tabla 'outbox' dentro de la MISMA transacción local, y un proceso aparte (un relay) lo publica a Kafka. SAGA: como ya no hay @Transactional que cruce servicios, una operación grande se parte en pasos locales coordinados por eventos; si un paso falla, se lanzan acciones compensatorias que deshacen lo anterior.",
            why: "Asumes consistencia eventual: el pedido existe ya, pero el stock se actualiza unos instantes después. La UI muestra 'pedido en proceso'. Es el cambio mental más grande respecto al monolito.",
          },
        ],
        checkpoint: {
          text: "Haces checkout: el pedido se crea al instante y, poco después, inventory-service ha bajado el stock al consumir el evento. Apaga inventory-service, haz un pedido y vuelve a encenderlo: procesa el evento pendiente (no se perdió). Eso es desacoplar en el tiempo con garantías.",
        },
        goal: "Coordinación entre servicios por eventos, sin perder consistencia",
        recruiter: "Cómo haces atómico un checkout repartido en varios servicios (Saga + Outbox)",
        isNew: true,
      },
      {
        id: 50,
        title: "Observabilidad distribuida (trazas)",
        build:
          "Una petición ahora cruza gateway -> order-service -> catalog-service. Extiendes la observabilidad del Módulo 7 a trazas distribuidas: un único traceId que sigue la petición por todos los servicios.",
        steps: [
          {
            title: "Del correlationId a la traza distribuida",
            conceptId: "distributed-tracing",
            text: "En el monolito (Módulo 7) bastaba un correlationId por petición. Repartido en servicios necesitas que ese id VIAJE de un servicio a otro automáticamente, en llamadas HTTP y en mensajes Kafka. Eso es el tracing distribuido.",
            dependency: {
              name: "Micrometer Tracing + OpenTelemetry",
              xml: `<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-tracing-bridge-otel</artifactId>
</dependency>
<dependency>
    <groupId>io.opentelemetry</groupId>
    <artifactId>opentelemetry-exporter-otlp</artifactId>
</dependency>`,
            },
          },
          {
            title: "El traceId en cada log",
            text: "Con el bridge anterior, Spring propaga el traceId solo. Solo tienes que incluirlo en el patrón de logs de cada servicio para correlacionarlos.",
            file: "cada servicio · application.yml",
            code: {
              lang: "yaml",
              content: `logging:
  pattern:
    level: "%5p [\${spring.application.name:},%X{traceId:-},%X{spanId:-}]"`,
            },
            why: "Las trazas se exportan a una herramienta (Jaeger, Tempo, Zipkin) donde ves la cascada completa de la petición entre servicios y dónde se fue el tiempo. Las métricas de Actuator (Módulo 7) se agregan en Prometheus/Grafana por servicio.",
          },
        ],
        checkpoint: {
          text: "Haces una petición que cruza varios servicios y, filtrando por su traceId, ves en los logs (y en el visor de trazas) TODO su recorrido, servicio a servicio. Ya no estás ciego cuando algo falla en mitad de la cadena.",
        },
        goal: "Seguir una petición de punta a punta entre servicios",
        recruiter: "Cómo depuras un fallo que cruza tres servicios en producción",
      },
      {
        id: 51,
        title: "Cierre + entrevista: defender la arquitectura",
        build:
          "Recoges todo el módulo en un discurso sólido: qué partiste, por qué, y los costes que asumiste. Practicas las preguntas de arquitectura que de verdad caen en entrevistas de backend.",
        steps: [
          {
            title: "Tu historia, en una frase",
            text: "Lo que cuentas: 'Construí el e-commerce como monolito modular (features bien acotadas), lo endurecí para producción (migraciones, config externa, observabilidad) y, para practicar arquitectura de servicios, extraje catalog y order por bounded context, cada uno con su BD, comunicados síncrono con resiliencia y por eventos con Kafka, y observados con trazas distribuidas. Para un equipo pequeño lo habría dejado como monolito modular: las fronteras ya estaban listas por si hiciera falta partir.'",
          },
          {
            title: "Preguntas que vas a saber responder",
            text: "¿Cuándo microservicios y cuándo no? ¿Por qué BD por servicio? ¿Síncrono o asíncrono y cuándo cada uno? ¿Qué es un circuit breaker? ¿Cómo haces atómico algo que cruza servicios (Saga/Outbox)? ¿Qué es la consistencia eventual? ¿Cómo depuras entre servicios? Si las del Módulo 7 (Flyway, secretos, readiness, ProblemDetail) también las tienes, cubres el backend junior/mid completo.",
            why: "Hablar con criterio de los COSTES y de cuándo NO partir impresiona más que recitar tecnologías. Demuestra que has entendido, no memorizado.",
          },
          {
            title: "Checklist final del módulo",
            text: "¿Sabes explicar por qué empezaste con un monolito modular? ¿Por qué cada servicio tiene su BD? ¿Toda llamada entre servicios tiene timeout + circuit breaker? ¿El checkout distribuido usa eventos + outbox? ¿Hay trazas distribuidas? ¿Y, sobre todo, sabes argumentar cuándo NO harías nada de esto? Si sí: dominas el tema a nivel de entrevista.",
          },
        ],
        checkpoint: {
          text: "Eres capaz de defender, sin leer, cada decisión de arquitectura y sus alternativas, incluyendo cuándo te quedarías en monolito. Ese discurso, más tus proyectos en GitHub, es exactamente lo que busca un recruiter de backend.",
        },
        goal: "Discurso de arquitectura de servicios listo para entrevistar",
      },
    ],
    quiz: [
      {
        q: "¿Cuál es el punto de partida recomendado para un proyecto/equipo pequeño?",
        options: [
          "Microservicios desde el día 1",
          "Un monolito modular (un despliegue, módulos bien acotados)",
          "Funciones serverless sueltas",
          "Da igual, todo escala igual",
        ],
        answer: 1,
        explain:
          "Monolito modular: simple de operar y con las fronteras ya dibujadas, así extraer un servicio más adelante es barato. Microservicios resuelven un problema organizativo/de escalado, no de código.",
      },
      {
        q: "¿Por qué cada microservicio tiene su propia base de datos?",
        options: [
          "Para ahorrar memoria",
          "Para que cada servicio sea autónomo; compartir BD reacopla los despliegues",
          "Porque JPA lo exige",
          "Para hacer JOINs más rápidos entre servicios",
        ],
        answer: 1,
        explain:
          "Compartir BD (shared database) acopla servicios y rompe su autonomía: vuelves a tener un monolito, pero con la complejidad de la red. Cada uno es dueño de sus datos.",
      },
      {
        q: "Una llamada síncrona de un servicio a otro debe ir SIEMPRE con:",
        options: [
          "Una transacción distribuida",
          "Timeout y circuit breaker (resiliencia)",
          "Un JOIN entre las dos BDs",
          "Nada especial, es como un método local",
        ],
        answer: 1,
        explain:
          "En cuanto hay red, las llamadas fallan o se cuelgan. Timeout + retry + circuit breaker evitan que un servicio lento provoque un fallo en cascada.",
      },
      {
        q: "El checkout cruza varios servicios. ¿Cómo se mantiene consistente sin @Transactional global?",
        options: [
          "No se puede, se acepta que quede a medias",
          "Con una Saga (pasos locales + compensaciones) y el patrón Outbox para no perder eventos",
          "Bloqueando todas las BDs a la vez",
          "Haciendo el checkout en el frontend",
        ],
        answer: 1,
        explain:
          "Una Saga parte la operación en transacciones locales coordinadas por eventos, con compensaciones si algo falla; Outbox garantiza que el evento se publique aunque el servicio se caiga.",
      },
      {
        q: "¿Qué es la consistencia eventual?",
        options: [
          "Que los datos nunca cuadran",
          "Que el sistema converge a un estado correcto, pero no de forma instantánea",
          "Un tipo de índice de BD",
          "Que solo hay una réplica de los datos",
        ],
        answer: 1,
        explain:
          "Sin una BD única, tras una operación los datos cuadran 'dentro de un rato' (al procesarse los eventos), no al instante. La UI refleja estados intermedios.",
      },
    ],
  },
];

export const TOTAL_LESSONS = plan.reduce((acc, m) => acc + m.lessons.length, 0);

// Examen final acumulativo (mezcla de todo lo aprendido)
export const finalExam: QuizItem[] = [
  {
    q: "¿Cuál es el orden correcto de las capas?",
    options: [
      "Repository → Service → Controller",
      "Controller → Service → Repository",
      "Service → Controller → Repository",
      "Controller → Repository → Service",
    ],
    answer: 1,
    explain: "La petición entra por el Controller, pasa al Service (lógica) y este usa el Repository (BD).",
  },
  {
    q: "Quieres devolver una lista grande de elementos sin saturar. Usas:",
    options: ["@Transactional", "Pageable / Page<T>", "@Valid", "@Entity"],
    answer: 1,
    explain: "Pageable pagina automáticamente y Page<T> incluye los metadatos (total, páginas).",
  },
  {
    q: "Ves en la consola 1 SELECT de la lista y 50 SELECTs idénticos detrás. Es:",
    options: ["Un deadlock", "El problema N+1", "Un error de validación", "Paginación normal"],
    answer: 1,
    explain: "Clásico N+1 por recorrer una relación LAZY en bucle. Se arregla con JOIN FETCH.",
  },
  {
    q: "Para que crear-pedido + bajar-stock no queden a medias si algo falla:",
    options: ["@WebMvcTest", "@RestControllerAdvice", "@Transactional", "@OneToMany"],
    answer: 2,
    explain: "@Transactional hace la operación atómica: o se completa todo o se deshace (rollback).",
  },
  {
    q: "Para testear un controller rápido sin levantar toda la app:",
    options: ["@SpringBootTest", "@WebMvcTest + MockMvc", "@DataJpaTest", "@Transactional"],
    answer: 1,
    explain: "@WebMvcTest carga solo la capa web y MockMvc simula las peticiones HTTP.",
  },
  {
    q: "El manejo de errores en un solo sitio para toda la API se hace con:",
    options: ["@Service", "@RestControllerAdvice", "@Mapper", "@Id"],
    answer: 1,
    explain: "@RestControllerAdvice centraliza los @ExceptionHandler de todos los controllers.",
  },
  {
    q: "En producción, ¿cómo gestionas el esquema de la base de datos?",
    options: [
      "ddl-auto: update, que lo crea solo",
      "Migraciones versionadas (Flyway) + ddl-auto: validate",
      "Lo recreas en cada despliegue",
      "No hace falta gestionarlo",
    ],
    answer: 1,
    explain: "El esquema vive en scripts SQL versionados que Flyway aplica; Hibernate solo VALIDA. ddl-auto: update no se usa en prod.",
  },
  {
    q: "Empiezas un proyecto nuevo con un equipo pequeño. ¿Qué arquitectura eliges?",
    options: [
      "Microservicios desde el día 1",
      "Un monolito modular, y extraes servicios solo cuando haya una razón real",
      "Una función serverless por endpoint",
      "Da igual",
    ],
    answer: 1,
    explain: "Monolito modular primero: simple de operar y con fronteras claras. Microservicios resuelven un problema organizativo/de escalado, y traen mucha complejidad.",
  },
  {
    q: "Un checkout que cruza varios servicios, sin @Transactional global, se hace consistente con:",
    options: [
      "Bloqueando todas las BDs",
      "Una Saga (pasos locales + compensaciones) y el patrón Outbox",
      "Un JOIN entre las BDs",
      "Ignorando los fallos",
    ],
    answer: 1,
    explain: "Saga coordina transacciones locales por eventos con compensaciones; Outbox garantiza que el evento se publique aunque el servicio se caiga (consistencia eventual).",
  },
];

export const finalProjects = [
  { emoji: "🟢", name: "Task API", desc: "Simple pero limpio y testeado" },
  { emoji: "🟡", name: "Sistema de reservas", desc: "Lógica real, reutilizable" },
  { emoji: "🔵", name: "E-commerce backend", desc: "Fuerte, con transacciones" },
  { emoji: "🏆", name: "Marketplace tipo Uber/Airbnb", desc: "WOW project" },
  { emoji: "🚀", name: "E-commerce desplegable", desc: "Flyway, observabilidad, 12-factor" },
  { emoji: "🧩", name: "E-commerce en servicios", desc: "Bounded contexts, eventos, resiliencia" },
];
