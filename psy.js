// El psicólogo de IQMe: lee tus números y te los cuenta con cariño y guasa
const pick = a => a[Math.random() * a.length | 0];
const mmss = s => { s = Math.round(s); const m = Math.floor(s / 60); return m ? `${m} min ${s % 60} s` : `${s} s`; };

export const DOC_SVG = `<svg class="doc" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="40" fill="var(--bg2)"/><path d="M18 78c2-14 11-21 24-21s22 7 24 21" fill="var(--acc4)"/><path d="M36 57l6 9 6-9" fill="#fff"/><ellipse cx="42" cy="38" rx="17" ry="19" fill="#f2c9a5"/><path d="M25 33c0-12 8-18 17-18s17 6 17 18c-3-6-8-8-17-8s-14 2-17 8z" fill="#8a8f99"/><circle cx="35" cy="37" r="5.5" fill="#fff" stroke="#3a2340" stroke-width="2"/><circle cx="49" cy="37" r="5.5" fill="#fff" stroke="#3a2340" stroke-width="2"/><path d="M40.5 37h3" stroke="#3a2340" stroke-width="2"/><circle cx="35.5" cy="37.5" r="1.8" fill="#3a2340"/><circle cx="49.5" cy="37.5" r="1.8" fill="#3a2340"/><path d="M34 47c3-3 13-3 16 0-3 1-5 .5-8 .5s-5 .5-8-.5z" fill="#8a8f99"/><path d="M37 50c3 2.5 7 2.5 10 0" stroke="#3a2340" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="56" y="58" width="15" height="19" rx="2" fill="#fff" stroke="#3a2340" stroke-width="1.5" transform="rotate(10 63 67)"/><path d="M59 63h8M59 67h8M59 71h5" stroke="var(--acc)" stroke-width="1.5" transform="rotate(10 63 67)"/></svg>`;

function park(r, name) {
  const ratio = r.moves / r.optimal, chips = [`Nivel ${r.level}`, `${r.moves} movimientos`, `Récord posible: ${r.optimal}`, `Tiempo: ${mmss(r.secs)}`, '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars)];
  if (r.hints) chips.push(`${r.hints} pista${r.hints > 1 ? 's' : ''}`);
  if (r.undos) chips.push(`${r.undos} deshacer`);
  const fast = r.secs < r.optimal * 6, slow = r.secs > r.optimal * 25;
  let verdict, text, smile;
  if (ratio <= 1) {
    verdict = pick(['Mente de ajedrecista', 'Planificación de manual', 'Cerebro GPS']);
    text = `${name}, has resuelto el nivel ${r.level} con el mínimo exacto de movimientos: ${r.moves}. Eso, en mi consulta, se llama planificación anticipada: ves la jugada antes de tocar nada. ${r.hints ? `Vale, usaste ${r.hints} pista${r.hints > 1 ? 's' : ''}… pero luego la jugada la ejecutaste tú sin un solo paso de más. ` : fast ? 'Y encima rápido, lo cual ya roza lo sospechoso. ' : 'Te tomaste tu tiempo para pensar, y se nota. '}` +
      pick(['Lo que no te va a gustar oír: probablemente también reorganizas el lavavajillas cuando lo carga otra persona.', 'Lo incómodo: alguien así suele tener poca paciencia con quien aparca en tres maniobras.', 'Lo incómodo: tu familia ya sabe que nunca te dejarás ganar a nada.']);
    smile = pick(['Pero tranquila: el mundo necesita gente que sepa sacar coches de los atascos. Eres un servicio público. 🚗✨', 'Lo bueno: con esta cabeza, ningún parking del centro te da miedo. Ni el de la suegra. 😄', 'Lo bueno: si un día se colapsa la ciudad, te llamaremos a ti antes que a la grúa. 🏆']);
  } else if (ratio <= 1.5) {
    verdict = pick(['Buena estrategia, algún rodeo', 'Lista y flexible', 'Casi perfecta']);
    text = `Te sobraron ${r.moves - r.optimal} movimiento${r.moves - r.optimal === 1 ? '' : 's'} respecto al mínimo (${r.optimal}). Esto indica que piensas por delante, pero a veces das un pasito de prueba "a ver qué pasa". ${r.hints ? 'Pediste pista: saber pedir ayuda es inteligencia, no debilidad. ' : ''}` +
      pick(['Lo que no gusta oír: ese "a ver qué pasa" también te ha llevado alguna vez a dar dos vueltas a la rotonda.', 'Lo que no gusta oír: a veces mueves antes de mirar el tablero entero. Como cuando contestas un WhatsApp sin leerlo entero.']);
    smile = pick(['Lo bueno: tu cerebro es flexible y corrige sobre la marcha. Eso es exactamente lo que miden los test de función ejecutiva. 💪', 'Lo bueno: has salido del atasco. Hay gente que todavía sigue dentro. 😉', 'La buena noticia: la diferencia entre tú y la perfección cabe en un aparcamiento de moto. 🛵']);
  } else {
    verdict = pick(['Exploradora incansable', 'Método prueba-error', 'Persistencia nivel experto']);
    text = `Lo has conseguido en ${r.moves} movimientos cuando el mínimo era ${r.optimal}. Tu estilo es explorar: mueves, observas y aprendes del tablero. ${slow ? 'Además le has dedicado tiempo, que es la señal de alguien que no abandona. ' : ''}${r.resets ? `Reiniciaste ${r.resets} vez${r.resets > 1 ? 'es' : ''}: valentía para empezar de cero. ` : ''}` +
      pick(['Lo que no gusta oír: un poquito más de pensar antes de mover te ahorraría paseos. El coche rojo empezaba a marearse.', 'Lo que no gusta oír: si esto fuera un parking de verdad, el vigilante ya te habría cobrado dos horas.']);
    smile = pick(['Pero ojo: la persistencia predice el éxito mejor que el CI. Y tú no te has rendido. Eso vale más que tres estrellas. ⭐', 'Lo bueno: has sacado el coche. Y lo importante en la vida, como en el parking, es salir. 🎉', 'Lo bueno: los grandes inventos salen de probar mil veces. Edison estaría orgulloso (y algo mareado). 💡']);
  }
  return { title: 'Atasco · nivel ' + r.level, verdict, text, smile, chips };
}

function c4(r, name) {
  const who = r.mode === 'ai' ? `la máquina (${({ easy: 'fácil', medium: 'media', hard: 'difícil' })[r.level]})` : r.mode === 'online' ? (r.opponent || 'tu rival online') : (r.opponent || 'tu rival');
  const chips = [r.outcome === 'win' ? 'Victoria' : r.outcome === 'lose' ? 'Derrota' : 'Empate', `Contra ${who}`, `${r.moves} fichas`, `Centro: ${r.centerPct}%`, `Tiempo: ${mmss(r.secs)}`];
  if (r.missedBlocks) chips.push(`${r.missedBlocks} bloqueo${r.missedBlocks > 1 ? 's' : ''} olvidado${r.missedBlocks > 1 ? 's' : ''}`);
  if (r.missedWins) chips.push(`${r.missedWins} victoria${r.missedWins > 1 ? 's' : ''} no vista${r.missedWins > 1 ? 's' : ''}`);
  if (r.blocks) chips.push(`${r.blocks} bloqueo${r.blocks > 1 ? 's' : ''} a tiempo`);
  const centro = r.centerPct >= 40 ? 'Juegas por el centro, que es donde se ganan las partidas: sabes dónde está el poder.' : 'Juegas bastante por los lados; el centro da más opciones de hacer cuatro.';
  let verdict, text, smile;
  if (r.outcome === 'win') {
    verdict = r.missedWins || r.missedBlocks ? 'Victoria con suspense' : pick(['Estratega de salón', 'Visión de conjunto', 'Cabeza fría']);
    text = `${name}, has ganado a ${who}. ${centro} ${r.blocks ? `Además cortaste ${r.blocks} amenaza${r.blocks > 1 ? 's' : ''} a tiempo: atención dividida de primera. ` : ''}` +
      (r.missedWins ? `Lo que no gusta oír: tuviste la victoria delante ${r.missedWins} vez${r.missedWins > 1 ? 'es' : ''} y no la viste. Ganaste, sí, pero con el corazón del público en un puño.` : pick(['Lo que no gusta oír: ganar así te puede volver un poquito insoportable en las cenas familiares.', 'Lo incómodo: tu rival ahora mismo está buscando excusas. Y tú lo estás disfrutando, admítelo.']));
    smile = pick(['Lo bueno: la memoria de trabajo y la anticipación están en plena forma. Hoy te invitas a algo rico. 🍰', 'Lo bueno: has demostrado que pensar dos jugadas por delante no es solo cosa de los ordenadores. 🧠🎉', 'Diagnóstico final: sana, lista y peligrosa con fichas de colores. 😎']);
  } else if (r.outcome === 'lose') {
    verdict = r.missedBlocks ? 'Te pillaron por la espalda' : pick(['Derrota digna', 'Batalla bien peleada']);
    text = `Esta vez ha ganado ${who}. ${centro} ` + (r.missedBlocks ? `Lo que no gusta oír: hubo ${r.missedBlocks} momento${r.missedBlocks > 1 ? 's' : ''} en que tu rival tenía tres en raya y no lo tapaste. Es un despiste de atención típico: miramos nuestro plan y nos olvidamos del plan del otro. ` : 'Lo que no gusta oír: tu rival vio una jugada antes que tú. Pasa hasta en las mejores familias. ') + (r.missedWins ? `Y tuviste ${r.missedWins} ocasión${r.missedWins > 1 ? 'es' : ''} de ganar que se escapó.` : '');
    smile = pick(['Lo bueno: perder enseña más que ganar, y ahora tu cerebro ya sabe por dónde vienen. La revancha es tuya. 🔁', 'Lo bueno: los estudios dicen que quien sabe perder con humor vive más feliz. Tú ya vas sonriendo, ¿a que sí? 😄', 'Lo bueno: hasta los campeones del mundo pierden. Lo que no hacen es dejar de jugar. ¡Otra! 🏁']);
  } else {
    verdict = 'Empate de titanes';
    text = `Tablero lleno y nadie ganó. ${centro} Eso habla de una defensa sólida: no dejaste pasar casi nada. Lo que no gusta oír: tampoco arriesgaste mucho para ganar. Tu lema podría ser "mejor no perder que ganar"…`;
    smile = '…lo cual, bien pensado, es justo lo que hace la gente sensata con el dinero. Prudencia de oro. 🤝';
  }
  return { title: '4 en raya', verdict, text, smile, chips };
}

function stroop(r, name) {
  const chips = [`${r.acc}% aciertos`, `${r.mean} ms por palabra`, `Efecto «engaño»: ${Math.max(0, r.interf)} ms`, `${r.errors} fallo${r.errors === 1 ? '' : 's'}`];
  if (r.readErr) chips.push(`${r.readErr} vez${r.readErr > 1 ? 'es' : ''} leíste en vez de mirar`);
  const lento = r.mean > 1100, rapido = r.mean < 750, engaño = r.interf > 180;
  let verdict, text, smile;
  if (r.acc >= 95) {
    verdict = rapido ? 'Atención de francotiradora' : pick(['Cerebro con freno de mano', 'Autocontrol de monje']);
    text = `${name}, has acertado el ${r.acc}% de las palabras${rapido ? ' y además a toda velocidad' : ''}. Esto mide la «inhibición»: la capacidad de frenar lo automático (leer) para hacer lo que toca (mirar el color). ${engaño ? `Aun así, tu cerebro tardó ${r.interf} ms más cuando la palabra te intentaba engañar: se nota que la lectura te tira, como a cualquier persona que lee mucho.` : 'Y casi no se te nota el engaño, cosa rara.'} ` + pick(['Lo que no gusta oír: esta capacidad de no dejarte llevar también hace que a veces te cueste soltarte en las fiestas.', 'Lo incómodo: quien frena así de bien suele frenar también los caprichos… y luego se arrepiente de no haberse comido el postre.']);
    smile = pick(['Lo bueno: el autocontrol es de las habilidades que mejor predicen una vida tranquila. Tú vas sobrada. 🧘‍♀️', 'Lo bueno: ningún anuncio, ninguna oferta del súper y ningún cartel te va a engañar hoy. 🛒😎']);
  } else if (r.acc >= 80) {
    verdict = pick(['Despierta, con algún tropiezo', 'Buena atención, lectora empedernida']);
    text = `Has acertado el ${r.acc}%. Lo normal en este test es fallar alguna, porque leer es tan automático que el cerebro lo hace sin pedir permiso. ${r.readErr ? `En ${r.readErr} ocasión${r.readErr > 1 ? 'es' : ''} tocaste lo que ponía en vez del color: ahí ganó la lectura. ` : ''}${lento ? 'Fuiste con calma, que también es una estrategia. ' : ''}` + 'Lo que no gusta oír: cuando hay prisa, tu piloto automático toma el volante un segundo antes que tú.';
    smile = pick(['Lo bueno: eso pasa por saber leer muy bien. Tu cerebro es tan lector que no puede evitarlo. ¡Es casi un piropo! 📚', 'Lo bueno: con dos o tres partidas más, el piloto automático aprende a esperar. El cerebro entrena rápido. 💪']);
  } else {
    verdict = pick(['Hoy la palabra ganó al color', 'Modo lunes por la mañana']);
    text = `Has acertado el ${r.acc}%. Este test es tramposo a propósito y hoy te ha pillado: ${r.readErr ? `${r.readErr} veces tu dedo fue a lo que estaba escrito. ` : ''}${rapido ? 'Ibas muy rápido, y con prisa se falla más: es el famoso equilibrio velocidad-precisión. ' : ''}Lo que no gusta oír: puede que hoy estés cansada o con la cabeza en otra cosa, y eso se nota en la atención.`;
    smile = pick(['Lo bueno: un café, un vaso de agua o dormir bien mejoran mucho este test. Mañana la revancha. ☕', 'Lo bueno: si fallas aquí es que lees de maravilla. Hay gente a la que este juego le sale fácil… porque casi no lee. 😉']);
  }
  return { title: 'Colores locos', verdict, text, smile, chips };
}

function reflex(r, name) {
  const chips = [`Media: ${r.avg} ms`, `Mejor toque: ${r.best} ms`, `Más lento: ${r.worst} ms`, `Regularidad: ±${r.sd} ms`];
  if (r.early) chips.push(`${r.early} salida${r.early > 1 ? 's' : ''} nula${r.early > 1 ? 's' : ''}`);
  if (r.record && r.prevBest) chips.push('¡Nuevo récord!');
  const cmp = r.prevBest ? (r.avg < r.prevBest ? `Has mejorado ${r.prevBest - r.avg} ms tu mejor marca. ` : r.avg > r.prevBest + 40 ? `Hoy vas ${r.avg - r.prevBest} ms más lenta que tu mejor día. ` : 'Estás en tu nivel de siempre. ') : '';
  let verdict, text, smile;
  if (r.avg < 250) {
    verdict = pick(['Reflejos de gata', 'Rayo con piernas']);
    text = `${name}, ${r.avg} ms de media: estás por encima de lo habitual en adultos, que ronda los 250-300 ms en el móvil. ${cmp}${r.early ? `Eso sí, tuviste ${r.early} salida${r.early > 1 ? 's' : ''} nula${r.early > 1 ? 's' : ''}: tanta prisa que tocaste antes de ver el verde. ` : ''}Lo que no gusta oír: este cerebro tan rápido a veces contesta antes de que el otro termine la frase.`;
    smile = pick(['Lo bueno: si alguna vez se cae un vaso en la cocina, lo cazas al vuelo. ¡Heroína doméstica! 🥛⚡', 'Lo bueno: con estos reflejos, en el «pilla-pilla» con los peques no tienes rival. 🏃‍♀️']);
  } else if (r.avg < 330) {
    verdict = pick(['Bien despierta', 'Reflejos en forma']);
    text = `${r.avg} ms de media: estás justo en la franja normal de un adulto despierto. ${cmp}${r.sd > 70 ? `Tus tiempos bailan bastante (±${r.sd} ms): unos toques muy rápidos y otros más despistados, señal de que la atención va y viene. ` : 'Y bastante regular, que dice mucho de tu concentración. '}${r.early ? 'Alguna salida nula por impaciencia, ¡que te vemos! ' : ''}Lo que no gusta oír: no eres un rayo… pero los rayos tampoco saben hacer una buena tortilla de patatas. 😉`;
    smile = pick(['Lo bueno: lo importante no es ser la más rápida, sino ser constante. Y tú lo eres. 🎯', 'Lo bueno: ni dormida ni acelerada. Equilibrio perfecto para un día de trabajo. ☀️']);
  } else {
    verdict = pick(['Modo zen activado', 'Hoy sin prisa']);
    text = `${r.avg} ms de media: hoy vas más tranquila que la media. ${cmp}El tiempo de reacción sube con el cansancio, el sueño, el estrés o simplemente con estar pensando en otra cosa, así que es un buen termómetro del día. Lo que no gusta oír: si fuera un semáforo, el de detrás ya te habría pitado.`;
    smile = pick(['Lo bueno: tu cerebro no está lento, está ahorrando energía para lo importante. Muy sabio. 🐢✨', 'Lo bueno: vuelve a jugar después de un paseo o un café y verás cómo bajan los milisegundos. Es casi magia. ☕']);
  }
  return { title: 'Reflejos', verdict, text, smile, chips };
}

function oca(r, name) {
  const rival = r.mode === 'bot' ? 'IQMe' : 'tus amigos';
  const chips = [r.outcome === 'win' ? '¡Victoria!' : `Puesto ${r.place} de ${r.players}`, `Contra ${rival}`, `${r.rolls} tiradas`, `Media del dado: ${r.avg}`, `${r.ocas} oca${r.ocas === 1 ? '' : 's'}`];
  if (r.jumps) chips.push(`${r.jumps} salto${r.jumps > 1 ? 's' : ''} de puente o dado`);
  if (r.lost) chips.push(`${r.lost} turno${r.lost > 1 ? 's' : ''} perdido${r.lost > 1 ? 's' : ''}`);
  if (r.backs) chips.push(`${r.backs} vuelta${r.backs > 1 ? 's' : ''} atrás`);
  const suerte = r.avg >= 4 ? 'buena' : r.avg <= 3 ? 'flojita' : 'normal';
  let verdict, text, smile;
  if (r.outcome === 'win') {
    verdict = suerte === 'flojita' ? 'Victoria contra viento y marea' : pick(['Reina de la fiesta', 'Suerte con estilo']);
    text = `${name}, has ganado la Oca${r.mode === 'bot' ? ' a IQMe (que ahora está revisando sus circuitos)' : ''}. La Oca es un juego de azar: no se gana pensando, se gana sabiendo esperar. Tu dado ha tenido una media de ${r.avg} (la normal es 3,5), así que tu suerte hoy ha sido ${suerte}. ${r.ocas ? `Cazaste ${r.ocas} oca${r.ocas > 1 ? 's' : ''} por el camino. ` : ''}` + pick(['Lo que no gusta oír: esta victoria no demuestra que seas más lista… solo que hoy el universo te quiere más.', 'Lo incómodo: si alguien te pregunta tu estrategia, la respuesta honesta es «tocar el dado».']);
    smile = pick(['Lo bueno: la gente que gana con alegría y sin presumir es la que más invitan a las fiestas. 🎈', 'Lo bueno: dicen que la suerte se busca. Tú la has encontrado en la casilla 63. 🎂✨']);
  } else {
    verdict = r.backs ? 'Resiliencia de goma' : pick(['Paciencia de santa', 'Hoy el dado no era tu amigo']);
    text = `Esta vez ha ganado ${r.winner}${r.winner === 'IQMe' ? ' (y no deja de presumir en binario)' : ''}. Tu dado ha tenido una media de ${r.avg}: suerte ${suerte}. ${r.lost ? `Pasaste ${r.lost} turno${r.lost > 1 ? 's' : ''} entre hamacas, piscinas o karaokes. ` : ''}${r.backs ? `Y te tocó volver atrás ${r.backs} vez${r.backs > 1 ? 'es' : ''}, que duele. ` : ''}Lo que no gusta oír: en este juego no hay nada que mejorar… y precisamente por eso fastidia tanto perder.`;
    smile = pick(['Lo bueno: aceptar lo que no depende de nosotros es una de las bases de la felicidad. Hoy has hecho un máster. 🧘‍♀️', 'Lo bueno: has demostrado que sabes perder con una sonrisa, y eso es más difícil que ganar. ¡Revancha! 🎲', 'Lo bueno: estadísticamente, la próxima te toca a ti. Bueno, eso no es verdad, pero suena bonito. 😄']);
  }
  return { title: 'La Oca de fiesta', verdict, text, smile, chips };
}

function parejas(r, name) {
  const ideal = r.pairs, extra = r.tries - ideal;
  const chips = [`${r.pairs} parejas`, `${r.tries} intentos`, `Olvidos: ${r.missed}`, `Golpes de suerte: ${r.lucky}`, `Tiempo: ${Math.round(r.secs)} s`];
  if (r.mode !== 'solo') chips.unshift(r.outcome === 'win' ? '¡Victoria!' : r.outcome === 'draw' ? 'Empate' : 'Derrota', `Tus parejas: ${r.myPairs}`);
  const mem = r.missed <= 1 ? 'excelente' : r.missed <= 4 ? 'buena' : 'distraída';
  let verdict, text, smile;
  if (mem === 'excelente') {
    verdict = pick(['Memoria de elefanta', 'Disco duro de lujo', 'Cámara de fotos en la cabeza']);
    text = `${name}, ${r.missed ? 'solo una vez' : 'ni una sola vez'} se te escapó una carta que ya habías visto. Eso es memoria de trabajo de primera: guardas la posición de las imágenes y las recuperas justo cuando hace falta. ${r.mode === 'bot' ? (r.outcome === 'win' ? 'IQMe está pensando en ampliar su RAM por envidia. ' : 'Aun así, IQMe tuvo la suerte de cara. ') : ''}` + pick(['Lo que no gusta oír: con esta memoria, también te acuerdas de todo lo que te dijeron hace diez años. Y lo sacas.', 'Lo incómodo: nadie en casa puede esconderte nada. Ni el chocolate.']);
    smile = pick(['Lo bueno: la memoria es como un músculo, y la tuya está para presentarse a un concurso. 🏆', 'Lo bueno: cuando alguien pierda las llaves, ya sabe a quién preguntar. 🔑😄']);
  } else if (mem === 'buena') {
    verdict = pick(['Buena memoria, algún despiste', 'Memoria en forma']);
    text = `Se te escaparon ${r.missed} cartas que ya habías visto: es lo normal en una memoria sana, porque solo podemos sostener unas 5-7 cosas a la vez. ${r.lucky ? `Además tuviste ${r.lucky} golpe${r.lucky > 1 ? 's' : ''} de suerte, que también cuentan. ` : ''}Lo que no gusta oír: cuando hay muchas cartas, tu cerebro empieza a mezclar el gato con el zorro.`;
    smile = pick(['Lo bueno: una técnica sencilla es ponerle un nombre o una historia a cada carta («la abuela pierde las gafas junto al erizo»). Prueba y verás. 😉', 'Lo bueno: estás en la media… y la media de la gente que juega a esto ya es más lista que la media. 🧠']);
  } else {
    verdict = pick(['Memoria de pez… de fiesta', 'Hoy la cabeza estaba de vacaciones']);
    text = `Hoy se te escaparon ${r.missed} cartas que ya habías visto. Esto no habla de tu inteligencia, sino de la atención del momento: el cansancio, las prisas o pensar en otra cosa la bajan muchísimo. Lo que no gusta oír: has dado unas cuantas vueltas a la misma carta como quien abre la nevera tres veces sin coger nada.`;
    smile = pick(['Lo bueno: repetir este juego un par de días seguidos mejora mucho el resultado. El cerebro aprende rápido cuando se divierte. 🌱', 'Lo bueno: dicen que quien olvida rápido es más feliz. Hoy has sido muy, muy feliz. 😄']);
  }
  return { title: 'Parejas', verdict, text, smile, chips };
}

function sudoku(r, name) {
  const m = Math.floor(r.secs / 60), chips = [r.level, `Tiempo: ${mmss(r.secs)}`, `${r.errs} error${r.errs === 1 ? '' : 'es'}`];
  if (r.hints) chips.push(`${r.hints} pista${r.hints > 1 ? 's' : ''}`); if (r.notes) chips.push(`${r.notes} notas`);
  const ref = { facil: 12, medio: 20, dificil: 30 }[r.lv] || 20, rapido = m < ref * .7, lento = m > ref * 1.6;
  let verdict, text, smile;
  if (r.errs === 0 && !r.hints) {
    verdict = pick(['Lógica de relojero', 'Cabeza ordenada', 'Ni un número fuera de sitio']);
    text = `${name}, has completado un sudoku ${r.level.toLowerCase()} sin un solo error${rapido ? ' y además rápido' : ''}. Eso es razonamiento lógico y memoria de trabajo funcionando a la vez: mantener en la cabeza fila, columna y cuadro sin perderte. ${r.notes ? 'Y usaste las notas como una profesional: apuntar libera la memoria para pensar. ' : ''}` + pick(['Lo que no gusta oír: las personas así suelen colocar los cubiertos del lavavajillas por categorías. Y lo sabes.', 'Lo incómodo: cuando alguien deja algo desordenado, a ti te pica un poquito por dentro.']);
    smile = pick(['Lo bueno: tu cerebro hoy está como un armario recién ordenado. Da gusto mirarlo. 🧩✨', 'Lo bueno: los sudokus mantienen la mente ágil y tú acabas de hacer gimnasio de primera. 💪']);
  } else if (r.errs <= 3) {
    verdict = pick(['Buena lógica, algún despiste', 'Pensadora con prisa']);
    text = `Sudoku ${r.level.toLowerCase()} resuelto en ${mmss(r.secs)} con ${r.errs} error${r.errs === 1 ? '' : 'es'}. Tu razonamiento es bueno; los fallos suelen venir de ir con prisa y no comprobar el cuadro entero antes de escribir. ${r.hints ? 'Pediste ayuda cuando te atascaste, que es de sabias. ' : ''}Lo que no gusta oír: a veces tu cabeza da por hecho cosas que no ha comprobado.`;
    smile = pick(['Lo bueno: equivocarse y corregir es exactamente como aprende el cerebro. Cada error de hoy es un acierto de mañana. 🌱', 'Lo bueno: has llegado al final, y en el sudoku eso ya es de campeonas. 🏁']);
  } else {
    verdict = pick(['Exploradora de números', 'Persistencia por encima de todo']);
    text = `Lo has terminado, ${r.errs} errores mediante. Este estilo es más de probar que de deducir: pones un número «a ver si cuela». ${lento ? 'Le dedicaste bastante tiempo, señal de que no abandonas. ' : ''}Lo que no gusta oír: un poco más de paciencia antes de escribir te ahorraría tachones${r.notes ? '' : ' (las ✏️ notas son tus amigas)'}.`;
    smile = pick(['Lo bueno: no te rendiste, y la constancia entrena el cerebro mejor que acertar a la primera. 🧠', 'Lo bueno: hasta los grandes del sudoku empezaron así. La próxima, más fácil. 😉']);
  }
  return { title: 'Sudoku · ' + r.level, verdict, text, smile, chips };
}

function pelotas(r, name) {
  const chips = [`Nivel ${r.level}`, `${r.kinds} deportes`, `${r.moves} movimientos`, `Tiempo: ${mmss(r.secs)}`];
  if (r.undos) chips.push(`${r.undos} deshacer`); if (r.bad) chips.push(`${r.bad} intentos no válidos`);
  const ideal = r.kinds * 3.2, eff = r.moves / ideal;
  let verdict, text, smile;
  if (eff < 1.3 && r.undos < 2) {
    verdict = pick(['Estratega del vestuario', 'Planificación de entrenadora']);
    text = `${name}, has ordenado ${r.kinds} deportes en ${r.moves} movimientos. Eso indica planificación: antes de mover, ya sabías dónde iba a quedar libre el siguiente tubo. ${r.bad ? '' : 'Y sin ningún intento fallido, que es mucho decir. '}` + pick(['Lo que no gusta oír: seguramente también ordenas la compra por pasillos del súper. Y te molesta cuando la cambian de sitio.', 'Lo incómodo: si alguien te desordena el cajón de los calcetines, lo notas en tres segundos.']);
    smile = pick(['Lo bueno: este tipo de pensamiento por pasos es el que se usa para resolver problemas de la vida real. Vas sobrada. 🏆', 'Lo bueno: cualquier entrenador te ficharía para organizar el material. ⚽🏀']);
  } else {
    verdict = pick(['Ordenar a base de probar', 'Paciencia deportiva']);
    text = `Lo has conseguido en ${r.moves} movimientos${r.undos ? ` y ${r.undos} vueltas atrás` : ''}. Tu estrategia es ir moviendo y ver qué pasa, lo cual funciona… pero da más vueltas. Lo que no gusta oír: llenar los tubos vacíos demasiado pronto es lo que más atasca este juego.`;
    smile = pick(['Lo bueno: ordenar cosas, aunque sean pelotas, baja el estrés de verdad. Hoy has hecho terapia gratis. 😌', 'Lo bueno: ya tienes el truco a la vista. En el próximo nivel, guarda un tubo vacío como comodín y verás. 😉']);
  }
  return { title: 'Pelotas · nivel ' + r.level, verdict, text, smile, chips };
}

function solitario(r, name) {
  const chips = [`Robar ${r.draw}`, `${r.moves} movimientos`]; if (r.timer) chips.push(`Tiempo: ${mmss(r.secs)}`); if (r.undos) chips.push(`${r.undos} deshacer`); if (r.hints) chips.push(`${r.hints} pista${r.hints > 1 ? 's' : ''}`);
  let verdict, text, smile;
  if (!r.won) {
    verdict = pick(['Saber retirarse también es de sabias', 'Rendición estratégica']);
    text = `${name}, has subido ${r.up} de 52 cartas antes de plantarte. El solitario tiene repartos sin salida, así que rendirse a veces es simple realismo. ${r.recycles > 2 ? 'Eso sí: diste muchas vueltas al mazo antes de decidirlo, señal de que te cuesta soltar las cosas. ' : ''}Lo que no gusta oír: la mayoría de partidas se pierden por destapar tarde las columnas largas.`;
    smile = pick(['Lo bueno: cada carta que subiste fue un pequeño acierto, y el cerebro los cuenta todos. 🃏', 'Lo bueno: el próximo reparto no sabe nada de este. Borrón y cuenta nueva. 😉']);
  } else if (r.undos <= 2 && !r.hints) {
    verdict = pick(['Paciencia de relojero', 'Mano firme, cabeza fría']);
    text = `Solitario ganado ${r.timer ? `en ${mmss(r.secs)} ` : ''}con ${r.moves} movimientos y casi sin volver atrás. Eso es planificación: miras qué carta destapa cada jugada antes de hacerla. ${r.draw === 3 ? 'Y con robar 3, que exige recordar el orden del mazo. ' : ''}Lo que no gusta oír: tanta seguridad a veces hace que no pruebes caminos mejores.`;
    smile = pick(['Lo bueno: este juego entrena la atención sostenida, y hoy la tenías a tope. 🧠✨', 'Lo bueno: hay quien tarda años en ganar uno así. Tú ya lo tienes en el bolsillo. 🏆']);
  } else {
    verdict = pick(['Ganadora a base de probar', 'Exploradora de cartas']);
    text = `Ganado, con ${r.undos} vueltas atrás${r.hints ? ` y ${r.hints} pista${r.hints > 1 ? 's' : ''}` : ''}. Tu estilo es probar y corregir, que funciona, pero cansa más. Lo que no gusta oír: si antes de mover te preguntas «¿qué carta destapo con esto?», te ahorrarías muchos deshacer.`;
    smile = pick(['Lo bueno: equivocarse, volver atrás y acertar es exactamente cómo aprende el cerebro. 🌱', 'Lo bueno: has terminado, y eso es lo que cuenta. El método ya llegará. 😄']);
  }
  return { title: 'Solitario · robar ' + r.draw, verdict, text, smile, chips };
}

function parchis(r, name) {
  const chips = [r.mode === 'bot' ? 'Contra IQMe' : r.mode === 'local' ? 'En el mismo móvil' : 'Online', `${r.players} jugadores`, `${r.rolls} tiradas`];
  if (r.eaten) chips.push(`${r.eaten} comida${r.eaten > 1 ? 's' : ''}`); if (r.lost) chips.push(`Te comieron ${r.lost}`); if (r.home) chips.push(`${r.home} en casa`);
  let verdict, text, smile;
  if (r.outcome === 'win') {
    verdict = r.eaten >= 3 ? pick(['Depredadora del tablero', 'Sin piedad y con estilo']) : pick(['Estratega paciente', 'Ganar sin hacer ruido']);
    text = r.eaten >= 3 ? `${name}, has ganado comiéndote ${r.eaten} fichas. Eso habla de una mente que detecta oportunidades al vuelo… y que disfruta un poquito demasiado fastidiando a los demás. Lo que no gusta oír: en la vida real, ir a por todos también tiene su precio.`
      : `Has ganado con ${r.eaten ? 'pocas' : 'ninguna'} comida${r.eaten === 1 ? '' : 's'}, usando los seguros y avanzando con cabeza. Esa prudencia es una virtud. Lo que no gusta oír: a veces tanta cautela hace que dejes pasar oportunidades claras.`;
    smile = pick(['Lo bueno: el parchís mezcla suerte y decisiones, y hoy las tuyas han sido mejores. 🎲🏆', 'Lo bueno: has ganado, y eso nadie te lo quita. Ni el dado. 😄']);
  } else {
    verdict = r.lost >= 3 ? pick(['Ficha perseguida', 'Imán de problemas']) : pick(['La suerte es caprichosa', 'Derrota digna']);
    text = `Esta vez ha ganado ${r.winner}. ${r.lost >= 3 ? `Te comieron ${r.lost} veces: tus fichas pasaban mucho rato fuera de los seguros, al alcance de todos. ` : ''}${r.home ? `Aun así metiste ${r.home} en casa. ` : ''}Lo que no gusta oír: en el parchís conviene adelantar una ficha y proteger las demás, en lugar de repartir el esfuerzo.`;
    smile = pick(['Lo bueno: perder al parchís entrena la tolerancia a la frustración, que vale oro. 💪', 'Lo bueno: el dado no tiene memoria. La próxima, la casa es tuya. 🎲']);
  }
  return { title: 'Parchís', verdict, text, smile, chips };
}

function tetris(r, name) {
  const chips = [r.level, `Aguantas ${mmss(r.secs)}`, `${r.lines} filas`, `${r.score} puntos`]; if (r.tetris) chips.push(`${r.tetris} de cuatro filas`);
  const rate = r.pieces ? r.lines / r.pieces : 0; let verdict, text, smile;
  if (r.record) {
    verdict = pick(['Cabeza fría bajo presión', 'Encajar es lo tuyo']);
    text = `${name}, has aguantado ${mmss(r.secs)}${r.prev ? `, más que tu récord anterior (${mmss(r.prev)})` : ''}. Eso pide decidir rápido dónde va cada pieza mientras ya estás mirando la siguiente: memoria de trabajo y visión espacial a la vez. ${r.tetris ? 'Y te has atrevido a guardar hueco para cuatro filas de golpe, que es arriesgar con cabeza. ' : ''}Lo que no gusta oír: cuando va rápido, tiendes a soltar las piezas antes de pensar dónde encajan mejor.`;
    smile = pick(['Lo bueno: este juego se ha usado en estudios para entrenar la atención y hasta para calmar la mente. Hoy la tenías en forma. 🧩', 'Lo bueno: cada partida así hace a tu cerebro un poquito más ágil con las formas. 🧠✨']);
  } else {
    verdict = rate > .35 ? pick(['Ordenada, pero con prisa', 'Buena base, falta paciencia']) : pick(['Las piezas mandaban hoy', 'Torre demasiado alta']);
    text = `Has aguantado ${mmss(r.secs)} y has completado ${r.lines} filas${r.prev ? `; tu récord sigue en ${mmss(r.prev)}` : ''}. ${rate > .35 ? 'Colocas bien, pero cuando acelera te cuesta mantener el tablero plano.' : 'Se te han ido quedando huecos debajo, y eso hace crecer la torre sin darte cuenta.'} Lo que no gusta oír: mirar la pieza «Siguiente» antes de colocar la actual te salvaría muchas partidas.`;
    smile = pick(['Lo bueno: perder al Tetris es parte del juego; hasta los campeones acaban perdiendo siempre. 😄', 'Lo bueno: tu récord sigue ahí esperándote. La próxima, un poquito más. 💪']);
  }
  return { title: 'Tetris · ' + r.level, verdict, text, smile, chips };
}

function candy(r, name) {
  const chips = [r.level, `${r.mins} min`, `${r.pts} puntos`, `${r.moves} jugadas`]; if (r.chain > 1) chips.push(`Cadena x${r.chain}`); if (r.four) chips.push(`${r.four} de cuatro`); if (r.five) chips.push(`${r.five} de cinco`);
  const ppm = r.pts / Math.max(1, r.mins); let verdict, text, smile;
  if (r.four + r.five >= 3 || r.chain >= 3) {
    verdict = pick(['Ojo de lince para los dulces', 'Estratega del caramelo']);
    text = `${name}, has hecho ${r.pts} puntos en ${r.mins} minuto${r.mins > 1 ? 's' : ''}, con ${r.four + r.five} jugadas de cuatro o más${r.chain > 1 ? ` y cadenas de hasta x${r.chain}` : ''}. Eso no es suerte: buscas la jugada grande en lugar de la primera que ves. Lo que no gusta oír: a veces, buscando la jugada perfecta, dejas pasar segundos valiosos.`;
    smile = pick(['Lo bueno: detectar patrones rápido es una de las habilidades que mejor se entrenan jugando. Hoy, sobresaliente. 🍬✨', 'Lo bueno: el cerebro libera un poquito de alegría con cada tilín. Hoy has tenido muchos. 😄']);
  } else {
    verdict = r.moves / Math.max(1, r.mins) > 12 ? pick(['Rápida como una gominola', 'Dedos veloces']) : pick(['Golosa tranquila', 'Sin prisa pero sin pausa']);
    text = `Has sumado ${r.pts} puntos con ${r.moves} jugadas${r.bad ? ` y ${r.bad} intentos que no hacían raya` : ''}. ${r.moves / Math.max(1, r.mins) > 12 ? 'Juegas rápido, que da muchos puntos pequeños.' : 'Te tomas tu tiempo para cada jugada.'} Lo que no gusta oír: mirar la parte de abajo del tablero da más cadenas, porque lo que cae de arriba hace raya solo.`;
    smile = pick(['Lo bueno: es una forma muy dulce de entrenar la atención. Y sin calorías. 😉', 'Lo bueno: la próxima vez ya sabes el truco de jugar abajo. ¡A por el récord! 🏆']);
  }
  return { title: 'Candy Crash · ' + r.level, verdict, text, smile, chips };
}

function ingenio(r, name) {
  if (r.modo === 'evaluacion') {
    const B = { patron: 'Patrones', logica: 'Deducción', giro: 'Giros' };
    const chips = [`Versión ${r.version}`, ...Object.entries(r.bloques).map(([t, b]) => `${B[t]}: ${b.aciertos} de ${b.total}`)];
    return { title: 'Reto de ingenio · evaluación piloto', verdict: 'Evaluación piloto completada',
      text: `${name}, has terminado la evaluación piloto. Estos son tus aciertos por bloque: ${Object.entries(r.bloques).map(([t, b]) => `${B[t]} ${b.aciertos} de ${b.total}`).join(', ')}. Es una versión de prueba: sirve para estudiar las preguntas, no es un CI ni te compara con otras personas.${r.intento > 1 ? ' Como ya la habías hecho antes, las preguntas te sonaban: este intento no es comparable con el primero.' : ''}`,
      smile: 'Gracias por ayudar a probarla. Si quieres entrenar, en Practicar verás la solución de cada reto. 🧩', chips };
  }
  const chips = [`${r.aciertos} de ${r.hechas} aciertos`, ...r.porTipo.map(x => `${({ patron: 'Patrones', logica: 'Deducción', giro: 'Giros' })[x.t]}: nivel ${x.nivel}`)];
  return { title: 'Reto de ingenio · práctica', verdict: 'Rato de entrenamiento',
    text: `${name}, has practicado ${r.hechas} retos y has acertado ${r.aciertos}. La dificultad se ajusta sola: sube cuando aciertas dos seguidas y baja si fallas dos. Leer la explicación cuando fallas es lo que más ayuda a mejorar.`,
    smile: pick(['Lo bueno: buscar reglas y ordenar pistas es un ejercicio estupendo para la cabeza. 🧠', 'Lo bueno: la próxima vez empiezas en el nivel al que has llegado hoy. 🚀']), chips };
}

function crucigrama(r, name) {
  const chips = [r.level, `Tiempo: ${mmss(r.secs)}`, `${r.words} palabras`, `${r.errs} fallos`]; if (r.hints) chips.push(`${r.hints} pista${r.hints > 1 ? 's' : ''}`);
  let verdict, text, smile;
  if (r.errs <= 2 && !r.hints) {
    verdict = pick(['Diccionario con patas', 'Vocabulario de lujo']);
    text = `${name}, has completado el crucigrama en ${mmss(r.secs)} casi sin fallar. Eso es memoria semántica en forma: encuentras la palabra a partir de la definición sin dar rodeos. Lo que no gusta oír: tanta seguridad a veces hace que no leas la pista entera.`;
    smile = pick(['Lo bueno: los crucigramas son de los mejores entrenamientos para la memoria. Hoy, matrícula. 📚', 'Lo bueno: buscar palabras mantiene ágil el acceso al vocabulario. Vas sobrada. ✏️']);
  } else {
    verdict = pick(['Lo tenía en la punta de la lengua', 'Exploradora de palabras']);
    text = `Crucigrama terminado en ${mmss(r.secs)}, con ${r.errs} letra${r.errs === 1 ? '' : 's'} que no encajaban${r.hints ? ` y ${r.hints} pista${r.hints > 1 ? 's' : ''}` : ''}. Pruebas letras para ver si encajan, que funciona, pero cuesta más. Lo que no gusta oír: empezar por las palabras que se cruzan con otras ya hechas te ahorraría intentos.`;
    smile = pick(['Lo bueno: la sensación de «punta de la lengua» es normal y entrenarla ayuda a recordar mejor. 😄', 'Lo bueno: has llegado al final, y eso es lo que cuenta. ✏️']);
  }
  return { title: 'Crucigrama · ' + r.level, verdict, text, smile, chips };
}

export function makeReport(r, name) { return ({ park, c4, stroop, reflex, oca, parejas, sudoku, pelotas, solitario, parchis, tetris, candy, ingenio, crucigrama })[r.game](r, name); }
