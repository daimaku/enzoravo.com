// footer-lines.ts — frases narrativas del footer.
// 30 frases por idioma sobre el oficio del desarrollo (con énfasis en gamedev).
// Cada carga de página muestra una al azar, animada con type-on.
//
// Tono: editorial + gamedev. Autoría sobre el oficio. Algunas serias, algunas
// con humor seco. Ninguna meme. Mantienen el espíritu del headline grande del cover.
//
// Para sumar/quitar: editás los arrays. No hace falta tocar nada más.

export const footerLines = {
  en: [
    'On the patience of debugging a frame-perfect input.',
    'Code that has to render before the player blinks.',
    'Sixteen milliseconds is a generous budget.',
    'On reading a stack trace like a love letter.',
    'The collision is fine. The expectation was wrong.',
    'On entities, components, and the systems that move them.',
    "Twenty years and the bug is still off-by-one.",
    'On the dignity of the unspectacular pull request.',
    'Build a level. Then build the editor for it.',
    'Determinism is a feature you have to fight for.',
    'On loading screens as moments of authorship.',
    'Profile first. Optimize the part that matters.',
    'On the quiet work of fixing a memory leak at midnight.',
    'A good system is one that survives its second feature.',
    'On naming things, and the war never being won.',
    'The replication graph remembers everything you forgot.',
    'On commit messages addressed to your future self.',
    'Save early. Save often. Save the previous one too.',
    'On the small joy of a green test that used to be red.',
    "Architecture is what's left when the deadline passes.",
    'On porting from prototype to production at 2am.',
    'The shader compiles. The math, however, lies.',
    'On reading legacy code with the lights on.',
    "Twenty years of green builds and a few red wednesdays.",
    'On the slow craft of writing a tool you will use once.',
    'Most of the work is making it look like nothing happened.',
    'On the editor as the most important part of the engine.',
    'Garbage collection happens. Frame rate notices.',
    'On the difference between done and shipped.',
    'A senior developer is mostly a careful reader.',
  ],
  es: [
    'Sobre la paciencia de debuggear un input frame-perfect.',
    'Código que tiene que renderizar antes de que el jugador parpadee.',
    'Dieciséis milisegundos es un presupuesto generoso.',
    'Sobre leer un stack trace como una carta de amor.',
    'La colisión está bien. La expectativa era la equivocada.',
    'Sobre entidades, componentes, y los sistemas que los mueven.',
    'Veinte años y el bug sigue siendo off-by-one.',
    'Sobre la dignidad del pull request poco espectacular.',
    'Construí un nivel. Después construí el editor para hacerlo.',
    'El determinismo es una feature por la que hay que pelear.',
    'Sobre las pantallas de carga como momentos de autoría.',
    'Profileá primero. Optimizá la parte que importa.',
    'Sobre el trabajo silencioso de arreglar un memory leak a medianoche.',
    'Un buen sistema es el que sobrevive a su segunda feature.',
    'Sobre nombrar cosas, y la guerra que nunca se gana.',
    'El replication graph se acuerda de todo lo que vos olvidaste.',
    'Sobre los commits dirigidos a tu yo del futuro.',
    'Guardá temprano. Guardá seguido. Guardá también el anterior.',
    'Sobre la pequeña alegría de un test verde que antes era rojo.',
    'La arquitectura es lo que queda cuando pasa el deadline.',
    'Sobre portar de prototipo a producción a las 2am.',
    'El shader compila. La matemática, sin embargo, miente.',
    'Sobre leer código legacy con las luces prendidas.',
    'Veinte años de builds verdes y unos cuantos miércoles rojos.',
    'Sobre el oficio lento de escribir una herramienta que vas a usar una vez.',
    'La mayoría del trabajo es hacer que parezca que no pasó nada.',
    'Sobre el editor como la parte más importante del motor.',
    'El garbage collector sucede. El framerate se entera.',
    'Sobre la diferencia entre terminado y entregado.',
    'Un developer senior es, en su mayoría, un lector cuidadoso.',
  ],
};

export type FooterLineLang = keyof typeof footerLines;
