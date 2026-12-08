// El psicólogo de IQMe: lee tus números y te los cuenta con cariño y guasa
const pick = a => pickFresh(a); // no repite frases (ver más abajo)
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

function damas(r, name) {
  const who = r.mode === 'ai' ? `la máquina (${({ easy: 'fácil', medium: 'media', hard: 'difícil' })[r.level] || 'IQMe'})` : r.mode === 'online' ? (r.opponent || 'tu rival online') : (r.opponent || 'tu rival');
  const chips = [r.outcome === 'win' ? 'Victoria' : r.outcome === 'lose' ? 'Derrota' : 'Tablas', `Contra ${who}`, `${r.moves} jugadas`, `${r.caps} fichas comidas`, `Tiempo: ${mmss(r.secs)}`];
  if (r.crowns) chips.push(`${r.crowns} dama${r.crowns > 1 ? 's' : ''} coronada${r.crowns > 1 ? 's' : ''}`);
  let verdict, text, smile;
  if (r.outcome === 'win') {
    verdict = pick(['Estratega de madera', 'Táctica de salón', 'Cabeza fría']);
    text = `${name}, has ganado a ${who}. Comiste ${r.caps} ficha${r.caps === 1 ? '' : 's'}${r.crowns ? ` y coronaste ${r.crowns} dama${r.crowns > 1 ? 's' : ''}` : ''}: planificar saltos encadenados exige memoria de trabajo y mirar varias jugadas por delante. Lo que no gusta oír: ganar así te va a convertir en la persona que nadie quiere tener enfrente en las sobremesas.`;
    smile = pick(['Lo bueno: tu cerebro ha hecho gimnasia de la buena. Hoy te mereces algo dulce. 🍰', 'Lo bueno: has demostrado que pensar con antelación no es solo cosa de ordenadores. 🧠']);
  } else if (r.outcome === 'lose') {
    verdict = pick(['Derrota digna', 'Batalla bien peleada']);
    text = `Esta vez ha ganado ${who}. Comiste ${r.caps} ficha${r.caps === 1 ? '' : 's'}, así que algo hiciste bien. Lo que no gusta oír: en las damas se pierde casi siempre por un salto que no se vio venir. Antes de soltar la ficha, mira qué casilla queda libre detrás de ella.`;
    smile = pick(['Lo bueno: perder enseña más que ganar. La revancha es tuya. 🔁', 'Lo bueno: hasta los campeones pierden; lo que no hacen es dejar de jugar. 🏁']);
  } else {
    verdict = 'Tablas de titanes';
    text = `Nadie ha podido ganar. Eso dice que defendiste muy bien: no regalaste fichas. Lo que no gusta oír: tampoco te lanzaste a arriesgar. A veces una dama bien colocada vale más que mucha prudencia.`;
    smile = '…lo cual, bien pensado, es lo que hace la gente sensata con el dinero. 🤝';
  }
  return { title: 'Damas', verdict, text, smile, chips };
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

function puzle(r, name) {
  const chips = [`${r.level} · ${r.n}×${r.n}`, `Tiempo: ${mmss(r.secs)}`, `${r.moves} movimientos`]; if (r.opponent) chips.push(`Contra ${r.opponent}`);
  const per = r.moves / (r.n * r.n); let verdict, text, smile;
  if (r.mode !== 'solo') {
    if (r.outcome === 'win') {
      verdict = pick(['Más rápida que su sombra', 'Vista de águila', 'Cabeza fría con prisa']);
      text = `${name}, has terminado el puzle antes que ${r.opponent} en ${mmss(r.secs)}. Con alguien al lado moviendo piezas, lo fácil es ponerse nerviosa; tú has seguido un orden. Eso es atención sostenida y planificación bajo presión. Lo que no gusta oír: cuando ganas así, te cuesta no recordárselo al otro durante un buen rato.`;
      smile = pick(['Lo bueno: ganar con elegancia también se entrena. Tú ya vas por buen camino. 🏆', 'Lo bueno: tu cerebro ha montado la foto antes que el de tu rival. Medalla de oro en recomponer. 🧩']);
    } else {
      verdict = pick(['Te han pisado los talones', 'Faltaba un empujoncito']);
      text = `Esta vez ${r.opponent} ha sido más rápido. Llevabas ${r.moves} movimientos. En el puzle deslizante, ir colocando primero la fila de arriba y luego la columna de la izquierda ahorra mucho lío. Lo que no gusta oír: mirar el puzle del rival te roba segundos.`;
      smile = pick(['Lo bueno: perder un puzle no deshace lo que has aprendido moviendo piezas. 💪', 'Lo bueno: la revancha está a un botón. 😄']);
    }
  } else if (per < 8) {
    verdict = pick(['Mente ordenada', 'Planificación de libro', 'Ojo de restauradora']);
    text = `${name}, has resuelto el puzle ${r.level.toLowerCase()} en ${mmss(r.secs)} con ${r.moves} movimientos. Mueves con intención, no a ver qué pasa: eso es razonamiento espacial y memoria de trabajo bien coordinados. ${r.record ? `Y además es tu récord${r.prev ? ` (antes ${mmss(r.prev)})` : ''}. ` : ''}Lo que no gusta oír: tanto orden a veces te hace ir más lenta de lo que podrías.`;
    smile = pick(['Lo bueno: recomponer una imagen pieza a pieza es gimnasia pura para la visión espacial. 🧩✨', 'Lo bueno: hoy tu cabeza ha hecho de restauradora de museo. 🖼️']);
  } else {
    verdict = pick(['Paciencia de santa', 'Muchas vueltas, pero llegaste']);
    text = `Has terminado el puzle ${r.level.toLowerCase()} en ${mmss(r.secs)} y ${r.moves} movimientos. Has dado bastantes vueltas, que es normal: el puzle deslizante engaña porque mover una pieza descoloca otras. ${r.record ? 'Aun así, ¡es tu récord! ' : ''}Lo que no gusta oír: si colocas primero la fila de arriba y no la vuelves a tocar, te ahorras la mitad de los movimientos.`;
    smile = pick(['Lo bueno: no rendirse cuando las piezas no colaboran es una habilidad de vida. 💪', 'Lo bueno: la próxima vez la foto te saldrá antes. El cerebro aprende moviendo. 🧠']);
  }
  return { title: 'Puzle · ' + r.level, verdict, text, smile, chips };
}

function marcianos(r, name) {
  const chips = [r.target === 'sin fin' ? 'Partida sin fin' : `Meta ${r.target}`, `${r.score} puntos`, `Oleada ${r.wave}`, `Puntería ${r.acc}%`, `Tiempo: ${mmss(r.secs)}`]; if (r.opponent) chips.push(`${r.opponent}: ${r.score2}`);
  let verdict, text, smile;
  if (r.mode === 'duo') {
    if (r.outcome === 'win') { verdict = pick(['Pistolera galáctica', 'Defensora de la Tierra']); text = `${name}, has ganado a ${r.opponent} por ${r.score} a ${r.score2}. Disparar, esquivar y vigilar el marcador del otro a la vez pide atención dividida, y hoy la tenías afinada. Lo que no gusta oír: a veces disparas por disparar y te quedas sin balas en el momento clave.`; smile = pick(['Lo bueno: los marcianos ya han puesto tu foto en su lista de más buscadas. 👾', 'Lo bueno: reflejos y risas a la vez: la mejor combinación. 😄']); }
    else if (r.outcome === 'draw') { verdict = 'Empate interplanetario'; text = `${r.score} a ${r.score2}: empate. Los dos habéis defendido la Tierra igual de bien.`; smile = 'Lo bueno: con un empate no se enfada nadie. 🤝'; }
    else { verdict = pick(['Te ha faltado munición', 'Hoy ganaban los marcianos']); text = `Esta vez ${r.opponent} ha ganado por ${r.score2} a ${r.score}. ${r.acc < 30 ? 'Has disparado mucho y acertado poco: mejor esperar a tener el marciano encima. ' : ''}Lo que no gusta oír: mirar la nave del otro te despista de la tuya.`; smile = pick(['Lo bueno: la revancha está a un botón y los marcianos no tienen prisa. 💪', 'Lo bueno: perder a los marcianitos es de lo más sano que hay. 😄']); }
  } else if (r.outcome === 'win') {
    verdict = pick(['Salvadora de la Tierra', 'Reflejos de recreativa']);
    text = `${name}, has llegado a ${r.target} puntos en ${mmss(r.secs)} con un ${r.acc}% de puntería. Mover la nave, esquivar y elegir cuándo disparar es coordinación ojo-mano y atención a la vez. ${r.record ? `¡Y es tu récord${r.prev ? ` (antes ${r.prev})` : ''}! ` : ''}Lo que no gusta oír: cuando vas ganando te confías y te comes balas tontas.`;
    smile = pick(['Lo bueno: la Tierra te debe una. Y IQMe también. 🌍', 'Lo bueno: este tipo de juegos entrena la velocidad de reacción. Hoy, sobresaliente. ⚡']);
  } else {
    verdict = r.why === 'invasion' ? pick(['Los marcianos han aterrizado', 'Demasiados a la vez']) : pick(['Sin vidas, pero con ganas', 'Valiente, pero expuesta']);
    text = `Has hecho ${r.score} puntos${r.target === 'sin fin' ? '' : ` de ${r.target}`} y has llegado a la oleada ${r.wave}. ${r.why === 'invasion' ? 'Los marcianos han bajado hasta abajo: conviene limpiar primero las columnas de los lados para que tarden más en bajar.' : 'Te han dado demasiadas veces: los escudos verdes están para esconderse detrás.'} Lo que no gusta oír: disparar sin parar no siempre es la mejor estrategia.`;
    smile = pick(['Lo bueno: perder en los marcianitos es una tradición desde los años 80. Estás en buena compañía. 👾', 'Lo bueno: cada partida tus reflejos van un poquito más finos. 💪']);
  }
  return { title: 'Marcianitos', verdict, text, smile, chips };
}

function sopa(r, name) {
  const chips = [`${r.tema} · ${r.level}`, `${r.found} de ${r.words} palabras`, `Tiempo: ${mmss(r.secs)}`]; if (r.hints) chips.push(`${r.hints} pista${r.hints > 1 ? 's' : ''}`); if (r.mys) chips.push('Modo misterio'); if (r.players > 1) chips.push(`${r.players} jugadores`);
  let verdict, text, smile;
  if (r.mode === 'online' && r.outcome === 'lose') {
    verdict = pick(['Te faltó un sprint', 'Muy cerca de la meta']);
    text = `Esta vez ${r.winner} ha terminado antes. Tú llevabas ${r.found} de ${r.words} palabras. Buscar palabras con alguien al lado mete prisa, y con prisa los ojos saltan sin orden. Lo que no gusta oír: recorrer la sopa fila a fila es más lento al principio, pero se te escapan menos palabras.`;
    smile = pick(['Lo bueno: cada palabra encontrada es un cajón de la memoria bien engrasado. 📚', 'Lo bueno: la revancha está a un botón. 💪']);
  } else {
    const rapida = r.secs / r.words < (r.lv === 'facil' ? 12 : r.lv === 'medio' ? 18 : 25);
    verdict = rapida ? pick(['Ojo de lince', 'Escáner humano', 'Vista de águila']) : pick(['Paciencia de detective', 'Sin prisa pero sin pausa']);
    text = `${name}, ${r.mode === 'online' ? 'has ganado la partida: ' : ''}has encontrado las ${r.words} palabras de ${r.tema.toLowerCase()} en ${mmss(r.secs)}${r.hints ? ` con ${r.hints} pista${r.hints > 1 ? 's' : ''}` : ' sin pedir ninguna pista'}. Las sopas de letras entrenan la atención visual y la búsqueda ordenada: reconocer una palabra entre letras al azar es más difícil de lo que parece. ${r.mys ? 'Y en modo misterio, sin ver la lista: eso es memoria y vocabulario a la vez. ' : ''}${r.record ? '¡Es tu récord! ' : ''}Lo que no gusta oír: ${rapida ? 'cuando vas tan rápido, las palabras en diagonal y al revés son las que más se te resisten.' : 'te cuesta arrancar: buscar primero las letras raras (Z, X, J, Ñ) ayuda mucho.'}`;
    smile = pick(['Lo bueno: tu buscador interior funciona mejor que el del móvil. 🔍', 'Lo bueno: las sopas de letras son gimnasia suave para el cerebro. Hoy, sesión completa. 🧠']);
  }
  return { title: 'Sopa de letras · ' + r.tema, verdict, text, smile, chips };
}

function caras(r, name) {
  const ideal = Math.max(1, Math.ceil(Math.log2(r.faces || 20)));
  const chips = [r.level, `${r.qs} pregunta${r.qs === 1 ? '' : 's'}`, `${r.faces} caras`]; if (r.wrong) chips.push(`${r.wrong} fallo${r.wrong > 1 ? 's' : ''}`); if (r.pts) chips.push(`${r.pts} puntos`); if (r.opponent) chips.push(`${r.opponent}: ${r.rqs} preguntas`); if (r.hints) chips.push(`${r.hints} pista${r.hints > 1 ? 's' : ''}`);
  let verdict, text, smile;
  if (r.outcome === 'giveup') {
    verdict = pick(['Bandera blanca', 'Hoy se escondió bien']);
    text = `${name}, te has rendido después de ${r.qs} pregunta${r.qs === 1 ? '' : 's'}${r.wrong ? ` y ${r.wrong} fallo${r.wrong > 1 ? 's' : ''}` : ''}. Mirar cuál era también enseña: compara esa cara con las que dejaste sin tachar y verás qué detalle se te escapó. Lo que no gusta oír: muchas veces nos rendimos justo cuando quedaban dos o tres caras.`;
    smile = pick(['Lo bueno: saber parar y aprender de la solución es de personas listas. 🧠', 'Lo bueno: ahora ya conoces una cara más de memoria. 😉']);
  } else if (r.outcome === 'win' && r.rgu) {
    verdict = pick(['Victoria por abandono', 'Tu rival levantó la bandera']);
    text = `${name}, ${r.opponent} se ha rendido y has ganado. Llevabas ${r.qs} pregunta${r.qs === 1 ? '' : 's'}. Este juego entrena la observación de detalles y el razonamiento por hipótesis.`;
    smile = pick(['Lo bueno: una victoria es una victoria. 🏆', 'Lo bueno: tu cara secreta resistió hasta el final. 🤫']);
  } else if (r.outcome === 'win') {
    const top = r.qs <= ideal + 1 && !r.wrong;
    verdict = top ? pick(['Ojo de detective', 'Preguntas de experta', 'Mente de investigadora']) : pick(['La encontraste', 'Caso resuelto']);
    text = `${name}, ${r.opponent ? `has adivinado la cara de ${r.opponent} antes que nadie` : 'has encontrado la cara escondida'} con ${r.qs} pregunta${r.qs === 1 ? '' : 's'}${r.wrong ? ` y ${r.wrong} fallo${r.wrong > 1 ? 's' : ''}` : ' y sin fallar'}. Con ${r.faces} caras, una mente perfectamente lógica lo lograría en unas ${ideal} preguntas: las mejores son las que parten el grupo por la mitad. Este juego entrena la observación de detalles, la categorización y el razonamiento por hipótesis. ${r.record ? '¡Y es tu récord! ' : ''}Lo que no gusta oír: ${top ? 'hoy has preguntado con mucha cabeza; el reto ahora es hacerlo igual de bien en Difícil.' : 'algunas preguntas descartaban muy pocas caras. Antes de preguntar, cuenta a ojo cuántas dirían «sí»: si son la mitad, ¡pregunta ganadora!'}`;
    smile = pick(['Lo bueno: reconocer caras es una de las cosas más complejas que hace el cerebro, y hoy lo has puesto a tope. 🧠', 'Lo bueno: ni Sherlock Holmes con su lupa lo habría hecho mejor. 🔎']);
  } else {
    verdict = pick(['Te ganaron por poco', 'Casi la tenías']);
    text = `${r.opponent || 'Tu rival'} ha adivinado tu cara antes (${r.rqs} preguntas). Tú llevabas ${r.qs}. Truco de psicóloga: no preguntes por rasgos muy raros (casi siempre salen «no» y tachas poquitas caras); empieza por cosas que tengan la mitad, como hombre/mujer o el color del pelo.`;
    smile = pick(['Lo bueno: has estado mirando caras con atención, y eso entrena la memoria visual. 👀', 'Lo bueno: la revancha está a un botón. 🔁']);
  }
  return { title: 'IQCaras · ' + r.level, verdict, text, smile, chips };
}

function mastermind(r, name) {
  const chips = [r.level, `${r.tries} intentos (objetivo ${r.max})`, `Tiempo: ${mmss(r.secs)}`]; if (r.opponent) chips.push(`${r.opponent}: ${r.rtries} intentos`);
  let verdict, text, smile;
  if (r.outcome === 'win') {
    const top = r.tries <= (r.max <= 10 ? 5 : 7);
    verdict = top ? pick(['Mente de detective', 'Deducción de manual', 'Descifradora de códigos']) : pick(['Paciencia y lógica', 'Llegaste a la verdad']);
    text = `${name}, ${r.opponent ? `has descubierto el código antes que ${r.opponent}: ` : 'has descubierto el código '}en ${r.tries} intentos y ${mmss(r.secs)}. IQMint es lógica pura: cada pista descarta posibilidades y hay que recordar lo que ya sabes de los intentos anteriores (memoria de trabajo) para no repetir errores. ${r.record ? '¡Y es tu récord! ' : ''}Lo que no gusta oír: ${top ? 'cuando lo ves claro, a veces te lanzas sin comprobar que tu intento encaja con todas las pistas anteriores.' : 'algún intento no aprovechaba lo que ya sabías: antes de probar, comprueba que encaja con todas las pistas.'}`;
    smile = pick(['Lo bueno: hoy has pensado como una espía descifrando mensajes secretos. 🕵️‍♀️', 'Lo bueno: este juego entrena el razonamiento deductivo. Sherlock estaría orgulloso. 🔎']);
  } else if (r.outcome === 'draw') { verdict = 'Código blindado'; text = `Ni tú ni ${r.opponent} lo habéis descubierto. Pasa: algunos códigos son muy traicioneros.`; smile = 'Lo bueno: un empate no le duele a nadie. 🤝'; }
  else {
    verdict = r.opponent ? pick(['Te ganó por la mano', 'Un pelín más lenta']) : pick(['El código se resistió', 'Casi lo tenías']);
    text = r.opponent ? `${r.opponent} ha descubierto el código antes (${r.rtries} intentos). Tú llevabas ${r.tries}. Truco: cambia pocos colores de un intento a otro; así sabes qué ha provocado cada cambio en las pistas.` : `Se acabaron los ${r.max} intentos. IQMint premia cambiar poco cada vez: si cambias un solo color y la pista cambia, ya sabes algo seguro. Lo que no gusta oír: probar a lo loco gasta intentos.`;
    smile = pick(['Lo bueno: el código de hoy era duro, y tu cerebro ha hecho gimnasia igualmente. 💪', 'Lo bueno: la próxima vez sabrás qué no hacer. Eso también es aprender. 🧠']);
  }
  return { title: 'IQMint · ' + r.level, verdict, text, smile, chips };
}

function comepanes(r, name) {
  const chips = [`${r.score} puntos`, `Nivel ${r.level}`, `Tiempo: ${mmss(r.secs)}`, `${r.cats} gusanos comidos`]; if (r.opponent) chips.push(`${r.opponent}: ${r.score2}`);
  let verdict, text, smile;
  if (r.opponent) {
    if (r.outcome === 'win') { verdict = pick(['Reina del laberinto', 'Pajarito veloz']); text = `${name}, has ganado a ${r.opponent} por ${r.score} a ${r.score2}. En IQbirds hay que planificar la ruta, vigilar a las urracas y decidir rápido en cada cruce: atención dividida y orientación espacial a la vez. Lo que no gusta oír: por ir a por las migas de la otra, a veces te metes en pasillos sin salida.`; smile = pick(['Lo bueno: hoy las urracas se han quedado con hambre. 🐦', 'Lo bueno: reflejos, risas y victoria. Combinación perfecta. 🏆']); }
    else if (r.outcome === 'draw') { verdict = 'Empate de altura'; text = `${r.score} a ${r.score2}: empate en el laberinto.`; smile = 'Lo bueno: nadie se va a casa enfadado. 🤝'; }
    else { verdict = pick(['Te faltaron migas', 'Hoy ganaban las urracas']); text = `Esta vez ${r.opponent} ha hecho más puntos (${r.score2} a ${r.score}). Truco: las migas grandotas valen mucho más si te comes a los gusanos justo después.`; smile = pick(['Lo bueno: la revancha está a un botón. 💪', 'Lo bueno: perder en IQbirds es de lo más sano que hay. 😄']); }
  } else {
    const bien = r.level >= 3 || r.score >= 3000;
    verdict = bien ? pick(['Navegante experta', 'Mapa mental de lujo', 'Escapista profesional']) : pick(['Aprendiz de laberintos', 'Las urracas iban rápidas']);
    text = `${name}, has hecho ${r.score} puntos y has llegado al nivel ${r.level}${r.cats ? `, comiendo ${r.cats} gusano${r.cats > 1 ? 's' : ''}` : ''}. Moverte por un laberinto mientras te persiguen entrena la orientación espacial, la planificación y la velocidad de decisión. ${r.record ? '¡Y es tu récord! ' : ''}Lo que no gusta oír: ${bien ? 'cuando vas bien, te confías y entras en pasillos sin salida.' : 'conviene guardar las migas grandotas para cuando las urracas estén cerca.'}`;
    smile = pick(['Lo bueno: el pajarito ha comido bien hoy. 🐦', 'Lo bueno: este juego es un clásico de los 80 reinventado. Estás en buena compañía. 👾']);
  }
  return { title: 'IQbirds', verdict, text, smile, chips };
}

function cartas(r, name) {
  const chips = [`${r.players} jugadores`, r.outcome === 'win' ? '¡Ganada!' : `Ganó ${r.winner}`, `${r.turns} jugadas`]; if (r.calls) chips.push(`${r.calls} «¡IQMe!» a tiempo`); if (r.pens) chips.push(`${r.pens} castigo${r.pens > 1 ? 's' : ''}`);
  let verdict, text, smile;
  if (r.outcome === 'win') {
    verdict = pick(['Estratega de cartas', 'Mano de hierro', 'Reina de la baraja']);
    text = `${name}, te has quedado sin cartas antes que nadie. En este juego hay que vigilar el color y el número de arriba, recordar quién tiene pocas cartas y guardar los comodines para el momento justo: atención, memoria de trabajo y un poco de picardía. ${r.pens ? 'Eso sí, se te olvidó decir «¡IQMe!» alguna vez. ' : ''}Lo que no gusta oír: tirar los +2 y +4 en cuanto puedes no siempre es lo más listo; a veces conviene guardarlos.`;
    smile = pick(['Lo bueno: hoy la suerte y la cabeza han ido de la mano. 🃏', 'Lo bueno: ganar a las cartas siempre alegra el día. 🏆']);
  } else {
    verdict = pick(['La baraja no ayudó', 'Otra mano será']);
    text = `Esta vez ha ganado ${r.winner} y a ti te quedaban ${r.left} carta${r.left === 1 ? '' : 's'}. ${r.pens ? `Ojo: ${r.pens} vez${r.pens > 1 ? 'es' : ''} se te olvidó decir «¡IQMe!» y robaste 2. ` : ''}Truco: cuando alguien tenga una o dos cartas, cámbiale el color o hazle robar.`;
    smile = pick(['Lo bueno: en las cartas también cuenta la suerte, así que no todo es culpa tuya. 😄', 'Lo bueno: la revancha está a un botón. 💪']);
  }
  return { title: 'IQMe · cartas', verdict, text, smile, chips };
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
    smile = pick(['Lo bueno: perder en IQPlace es parte del juego; hasta los campeones acaban perdiendo siempre. 😄', 'Lo bueno: tu récord sigue ahí esperándote. La próxima, un poquito más. 💪']);
  }
  return { title: 'IQPlace · ' + r.level, verdict, text, smile, chips };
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
  return { title: 'Desestresante · ' + r.level, verdict, text, smile, chips };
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

/* ================= VARIEDAD: el psicólogo no se repite =================
   1) pick() recuerda las frases que ya ha dicho y elige primero las que no ha usado.
   2) Cada informe añade comentarios sobre LO QUE HAS HECHO: comparación con tu última partida de ese juego,
      rachas, cuántas partidas llevas hoy, la hora a la que juegas y lo que has tardado. Todo con guasa. */
const _lsg = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const _lss = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const _h = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h.toString(36); };
function pickFresh(a) {
  if (!Array.isArray(a)) return a; if (a.length < 2) return a[0];
  const used = _lsg('iqme.psy.used', []), pos = new Map(used.map((h, i) => [h, i]));
  const fresh = a.filter(s => !pos.has(_h(String(s))));
  const s = fresh.length ? fresh[Math.random() * fresh.length | 0] : a.slice().sort((x, y) => pos.get(_h(String(x))) - pos.get(_h(String(y))))[0];
  const h = _h(String(s)); _lss('iqme.psy.used', [...used.filter(x => x !== h), h].slice(-400)); return s;
}
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');

// qué número mira el psicólogo en cada juego para compararte contigo misma
const MET = {
  busca3: [{ f: r => r.fails, low: 1, n: 'fallos', same: (a, b) => a.level === b.level }, { f: r => r.secs, low: 1, t: 1, same: (a, b) => a.level === b.level }],
  park: [{ f: r => r.moves - r.optimal, low: 1, n: 'movimientos de más', same: (a, b) => a.level === b.level }, { f: r => r.secs, low: 1, t: 1, same: (a, b) => a.level === b.level }],
  c4: [{ f: r => r.centerPct, low: 0, pc: 1, lbl: 'Fichas en el centro' }, { f: r => r.secs, low: 1, t: 1 }],
  stroop: [{ f: r => r.mean, low: 1, n: 'milisegundos por palabra' }, { f: r => r.acc, low: 0, pc: 1, lbl: 'Aciertos' }],
  reflex: [{ f: r => r.avg, low: 1, n: 'milisegundos de media' }],
  oca: [{ f: r => r.secs, low: 1, t: 1 }],
  parejas: [{ f: r => r.tries, low: 1, n: 'intentos', same: (a, b) => a.pairs === b.pairs }, { f: r => r.secs, low: 1, t: 1, same: (a, b) => a.pairs === b.pairs }],
  sudoku: [{ f: r => r.secs, low: 1, t: 1, same: (a, b) => a.lv === b.lv }, { f: r => r.errs, low: 1, n: 'fallos', same: (a, b) => a.lv === b.lv }],
  pelotas: [{ f: r => r.moves, low: 1, n: 'movimientos', same: (a, b) => a.level === b.level }, { f: r => r.secs, low: 1, t: 1, same: (a, b) => a.level === b.level }],
  solitario: [{ f: r => r.moves, low: 1, n: 'movimientos', same: (a, b) => a.won && b.won }, { f: r => r.secs, low: 1, t: 1, same: (a, b) => a.won && b.won }],
  parchis: [{ f: r => r.eaten, low: 0, n: 'fichas comidas' }],
  tetris: [{ f: r => r.lines, low: 0, n: 'líneas' }, { f: r => r.score, low: 0, n: 'puntos' }],
  candy: [{ f: r => r.pts, low: 0, n: 'puntos', same: (a, b) => a.level === b.level }],
  crucigrama: [{ f: r => r.secs, low: 1, t: 1, same: (a, b) => a.level === b.level }, { f: r => r.errs, low: 1, n: 'fallos', same: (a, b) => a.level === b.level }],
  puzle: [{ f: r => r.secs, low: 1, t: 1, same: (a, b) => a.lv === b.lv && a.mode === 'solo' && b.mode === 'solo' }, { f: r => r.moves, low: 1, n: 'movimientos', same: (a, b) => a.lv === b.lv && a.mode === 'solo' && b.mode === 'solo' }],
  comepanes: [{ f: r => r.score, low: 0, n: 'puntos', same: (a, b) => a.mode === b.mode }],
  caras: [{ f: r => r.pts, low: 0, n: 'puntos', same: (a, b) => a.lv === b.lv && a.mode === 'solo' && b.mode === 'solo' }],
  mastermind: [{ f: r => r.tries, low: 1, n: 'intentos', same: (a, b) => a.lv === b.lv && a.mode === 'solo' && b.mode === 'solo' }],
  sopa: [{ f: r => r.secs, low: 1, t: 1, same: (a, b) => a.lv === b.lv && a.mode === 'solo' && b.mode === 'solo' }],
  marcianos: [{ f: r => r.score, low: 0, n: 'puntos', same: (a, b) => a.mode === b.mode }, { f: r => r.acc, low: 0, pc: 1, lbl: 'Puntería', same: (a, b) => a.mode === b.mode }],
};
const tt = s => { s = Math.round(s); const m = Math.floor(s / 60); return m ? `${m} min ${s % 60} s` : `${s} s`; };
const CMP = {
  better: ['La última vez fueron {a} y hoy {b}. Esto ya no es suerte: es tu cerebro haciendo horas extra.', 'De {a} a {b}. Si sigues mejorando a este ritmo, tendré que subirte la tarifa de la consulta.', 'Hoy {b}, la otra vez {a}. Tu yo de la partida anterior está ahora mismo un poco celosa.', 'Has pasado de {a} a {b}. Esto en psicología se llama aprendizaje; en la calle, «estar on fire».', 'Comparado con tu última partida ({a}), hoy {b}. Mejorar sin que nadie te lo pida: muy tuyo.', 'Antes {a}, ahora {b}. Apuntado en tu ficha con letras doradas (bueno, con boli, pero con mucha ilusión).', 'De {a} a {b}: progreso medible. Me encantan los datos que me dan alegrías.', 'La versión de ti de la última partida hizo {a}. La de hoy, {b}. Esta me cae mejor.'],
  worse: ['La última vez fueron {a} y hoy {b}. Nada grave: hasta Nadal tiene días de «hoy no».', 'Hoy {b}, la otra vez {a}. Diagnóstico: o había distracciones, o el juego se ha puesto chulo. Yo apuesto por lo segundo.', 'De {a} a {b}. Un pasito atrás para coger carrerilla, como en los saltos de longitud.', 'Antes {a}, ahora {b}. Tu cerebro hoy ha venido en zapatillas de estar por casa.', 'Comparado con tu última partida ({a}), hoy {b}. Lo dejamos en «día de entrenamiento suave».', 'Hoy {b} frente a {a} de la otra vez. Los altibajos son normales; lo raro sería ser un robot.', 'De {a} a {b}. No te preocupes: yo tampoco rindo igual antes del café.'],
  same: ['Exactamente lo mismo que la última vez: {b}. Constancia de reloj suizo.', 'Hoy {b}, igual que la otra vez. O eres muy regular o me estás tomando el pelo.', 'Has repetido marca: {b}. Tu cerebro tiene el piloto automático muy bien calibrado.'],
};
const STREAK = {
  win: ['Y van {n} victorias seguidas. A este paso tus rivales van a pedir cita conmigo.', '{n} partidas ganadas seguidas: empiezo a sospechar que tienes un truco.', 'Racha de {n} victorias. Cuidado, que la humildad también se entrena.'],
  lose: ['Llevas {n} derrotas seguidas: el juego te está cogiendo cariño, no quiere que te vayas.', '{n} derrotas seguidas. Estadísticamente, la próxima está más cerca de ser tuya. Eso dicen los números (y yo).', 'Van {n} seguidas perdidas. Las grandes remontadas siempre empiezan así.'],
};
const MILE = {
  1: ['Es tu primera partida a este juego. Bienvenida a mi consulta: aquí todo se apunta, hasta lo bueno.', 'Primera vez que juegas a esto. Me encantan los estrenos: todo es aprendizaje.'],
  5: ['Ya llevas 5 partidas a este juego: oficialmente ha dejado de ser un capricho.'],
  10: ['¡Partida número 10 a este juego! Esto ya es una afición declarada.'],
  25: ['25 partidas a este juego. Yo a esto le llamo compromiso; tu sofá le llama abandono.'],
  50: ['¡50 partidas a este juego! Si diera diplomas, te daría uno enmarcado.'],
  100: ['¡Partida número 100! Que alguien traiga una tarta, por favor. 🎂'],
};
const TODAY = ['Es tu {n}ª partida de hoy. Que conste que no te juzgo… solo lo anoto. 📝', '{n} partidas hoy. Tu cerebro está en modo maratón y yo con el bolígrafo echando humo.', 'Llevas {n} partidas hoy: entrenamiento serio. ¿Has bebido agua?', '{n}ª partida del día. A estas alturas el juego ya te saluda por tu nombre.'];
const HOUR = [
  [0, 6, ['¿Jugando de madrugada? Los búhos también tienen derecho a entrenar la mente, pero mañana no me pongas excusas de sueño. 🦉', 'A estas horas solo estamos despiertos tú, yo y los panaderos.', 'Partida de madrugada: o insomnio o pasión. Yo apunto «pasión».']],
  [6, 10, ['Partida mañanera: el cerebro recién estrenado, como el café.', 'Jugar antes de las diez: hay quien hace yoga y hay quien hace esto. Los dos valen.', 'Buenos días también a tus neuronas, que hoy han madrugado.']],
  [10, 13, ['Media mañana, la hora punta del cerebro. Se nota.', 'Jugando a media mañana… ¿esto cuenta como pausa del café? Yo no se lo digo a nadie.', 'Las once y pico es cuando la atención está más despierta. Has elegido bien la hora.']],
  [13, 16, ['Partida de sobremesa: luchando contra la siesta con todas tus fuerzas.', 'Jugar justo después de comer tiene mérito: la sangre está en el estómago y no en la cabeza.', 'Hora de la siesta y tú aquí, entrenando. Admirable (y un poco sospechoso).']],
  [16, 20, ['Partida de media tarde, la de merienda y neuronas. Buena combinación.', 'Por la tarde el cerebro ya ha calentado motores. Se ha notado.', 'Tarde de juegos: más sano que la tele y con mejores informes.']],
  [20, 24, ['Partida nocturna: el último esfuerzo del día. Luego, a dormir, que el cerebro ordena la memoria mientras duermes.', 'Jugando de noche: esto ya es vicio sano. 🌙', 'A estas horas la mayoría ya está en el sofá. Tú, entrenando. Te lo apunto.']],
];
const DUR = [
  [25, ['Has tardado {t}: menos que un anuncio de la tele.', '{t}. Ni me ha dado tiempo a afilar el lápiz.', '{t}: más rápida que un microondas calentando la leche.']],
  [60, ['{t}: lo que dura una canción del verano. Bailable y todo.', 'En {t} has hecho esto. Hay gente que en ese tiempo aún está buscando las gafas.', '{t}: el tiempo justo de que se enfríe un café, pero no tanto.']],
  [180, ['{t}: lo que tarda un huevo pasado por agua. Y te ha quedado en su punto.', 'En {t}: ni corto ni largo, como debe ser.', '{t}: el tiempo de una buena charla en el ascensor (si el edificio es alto).']],
  [600, ['{t} de concentración: tu atención ha aguantado como una campeona.', 'Le has dedicado {t}. Eso es paciencia de las de antes.', '{t}: lo que dura un episodio de una serie corta. Pero esto entrena más.']],
  [1800, ['{t} jugando: dedicación de opositora.', 'Has estado {t} aquí. Las neuronas han hecho una sesión completa de gimnasio.', '{t}: más que una clase de pilates. Y sin agujetas.']],
  [1e9, ['Más de media hora ({t}). O estabas muy concentrada… o te fuiste a hacer la cena y volviste. 😏', '{t}: esto ya no es una partida, es una tesis doctoral.']],
];
// cierres extra por juego (se mezclan con los de siempre)
const GS = {
  caras: ['Lo bueno: el cerebro tiene una zona dedicada solo a reconocer caras. Hoy le has dado trabajo del bueno. 🙂', 'Lo bueno: después de esto, ya nadie se te escapa en una foto de grupo. 📸'],
  park: ['Lo bueno: si algún día aparcas en el centro a la primera, ya sabes a quién dar las gracias. 🚗', 'Lo bueno: el coche rojo te manda saludos desde la libertad. 🟥', 'Lo bueno: cada atasco resuelto es un gramo menos de estrés en la vida real. Bueno, casi. 😄', 'Lo bueno: tu planificación espacial está en forma. Los guardias urbanos te quieren fichar. 👮', 'Lo bueno: hoy has desatascado más que el fontanero del barrio. 🔧'],
  c4: ['Lo bueno: cuatro en raya entrena justo lo que usamos para no meter la pata en la vida: mirar lo que hace el otro. 👀', 'Lo bueno: las fichas ya te tienen respeto. Se nota cómo caen. 🔴🟡', 'Lo bueno: anticipar jugadas es gimnasia pura para el lóbulo frontal. Hoy has sudado. 💪', 'Lo bueno: la próxima partida empieza con el marcador a cero y tu experiencia a tope. 🎯'],
  stroop: ['Lo bueno: este juego engaña al cerebro a propósito. Que lo sigas intentando ya es de nota. 🎨', 'Lo bueno: la atención selectiva se entrena así, con colores tramposos. 🌈', 'Lo bueno: si un día un semáforo te pone «ROJO» en verde, tú ni te inmutas. 🚦'],
  reflex: ['Lo bueno: los reflejos se afinan con práctica, como los buenos guitarristas. ⚡', 'Lo bueno: si se te cae el móvil, hoy lo coges al vuelo. 📱', 'Lo bueno: tus neuronas han corrido los cien metros lisos. 🏃‍♀️'],
  oca: ['Lo bueno: de oca a oca y tiro porque me toca… y tú tirando con alegría. 🪿', 'Lo bueno: la Oca enseña a tomarse la suerte con humor. Y de eso vas sobrada. 🎲', 'Lo bueno: hasta la calavera se ha reído contigo hoy. 💀😄'],
  parejas: ['Lo bueno: tu memoria visual guarda las cartas como un álbum de fotos. 🃏', 'Lo bueno: los perritos de las cartas ya te reconocen. 🐶', 'Lo bueno: recordar dónde estaba cada carta es justo lo que te ayuda a encontrar las llaves. 🔑'],
  sudoku: ['Lo bueno: el sudoku pone orden en la cabeza. Hoy la tienes como un armario recién ordenado. 🧺', 'Lo bueno: nueve números y ni uno se te ha escapado del todo. 🔢', 'Lo bueno: la lógica pura es el mejor masaje para las neuronas. 🧠'],
  pelotas: ['Lo bueno: ordenar colores entrena la planificación… y relaja más que ordenar el cajón de los calcetines. 🧦', 'Lo bueno: cada tubo ordenado es una pequeña victoria sobre el caos. 🧪', 'Lo bueno: tienes el don de poner orden. Tu casa lo agradece. 🏠'],
  solitario: ['Lo bueno: el solitario es la paciencia hecha cartas. Y tú tienes de sobra. ♠️', 'Lo bueno: los reyes ya te hacen reverencias. 👑', 'Lo bueno: jugar sola y pasarlo bien es una habilidad de vida muy infravalorada. 🃏'],
  parchis: ['Lo bueno: el parchís entrena la paciencia, la estrategia… y el arte de comer sin remordimientos. 🎲', 'Lo bueno: tus fichas conocen el camino a casa mejor que un GPS. 🏠', 'Lo bueno: aquí se come, se cuenta veinte y se ríe. Medicina pura. 😄'],
  tetris: ['Lo bueno: encajar piezas entrena la visión espacial. La próxima maleta la haces en un minuto. 🧳', 'Lo bueno: las piezas caen y tú no pierdes la calma. Eso es de nota. 🧱', 'Lo bueno: hacer líneas es lo más parecido a vaciar la bandeja de entrada. Satisfacción pura. ✅'],
  candy: ['Lo bueno: tanto caramelo y cero calorías. Esto sí que es un buen plan. 🍬', 'Lo bueno: ver combinaciones rápido es atención visual de primera. 👀', 'Lo bueno: tu dentista estaría orgulloso: dulces solo en pantalla. 🦷'],
  crucigrama: ['Lo bueno: cada palabra encontrada es un cajón de la memoria bien engrasado. 📚', 'Lo bueno: tu diccionario interior está más actualizado que el de la RAE. ✏️', 'Lo bueno: los crucigramas son el café de las neuronas. ☕'],
  puzle: ['Lo bueno: el puzle deslizante es de los juegos más antiguos de ingenio: ya volvía locos a los abuelos en 1880. 🧩', 'Lo bueno: cada pieza en su sitio es un pequeño subidón de satisfacción. ✅'],
  marcianos: ['Lo bueno: los marcianitos son el gimnasio de los reflejos desde 1978. 👾', 'Lo bueno: hoy has defendido el planeta sin salir del sofá. 🌍'],
  ingenio: ['Lo bueno: buscar la pieza que falta es justo lo que hacemos cada día con los problemas. 🧩', 'Lo bueno: tu cabeza ha hecho flexiones de lógica. 💪'],
};
const RES = { caras: r => r.outcome, cartas: r => r.outcome, comepanes: r => r.opponent ? r.outcome : null, mastermind: r => r.outcome, sopa: r => r.mode === 'solo' ? null : r.outcome, puzle: r => r.mode === 'solo' ? null : r.outcome, marcianos: r => r.outcome, c4: r => r.outcome, oca: r => r.outcome, parejas: r => r.outcome, parchis: r => r.outcome, solitario: r => (r.won ? 'win' : 'lose') };

// guarda la partida para la próxima comparación y calcula el contexto
function contexto(r, me) {
  const K = 'iqme.psy.ctx.' + (me || 'x'), C = _lsg(K, {}), g = r.game, day = new Date().toDateString();
  const G = C[g] || { n: 0 }, prev = G.last || null;
  const o = RES[g]?.(r), streak = o && (o === 'win' || o === 'lose') ? (G.o === o ? (G.s || 1) + 1 : 1) : 0;
  const todayN = C._day === day ? (C._n || 0) + 1 : 1;
  const strip = Object.fromEntries(Object.entries(r).filter(([, v]) => typeof v !== 'object'));
  C[g] = { n: G.n + 1, last: strip, o: o || G.o, s: streak || 0 }; C._day = day; C._n = todayN; _lss(K, C);
  return { prev, n: G.n + 1, streak, o, todayN };
}

function spice(r, ctx) {
  const opts = [];
  // 1) comparación con tu última partida de este juego
  const m = (MET[r.game] || []).filter(x => ctx.prev && (!x.same || x.same(r, ctx.prev)));
  if (m.length) {
    const x = m[Math.random() * m.length | 0], a = x.f(ctx.prev), b = x.f(r);
    if (isFinite(a) && isFinite(b)) {
      const fmt = v => x.t ? tt(v) : x.pc ? `${Math.round(v)}%` : `${Math.round(v)} ${x.n}`;
      const k = Math.round(a) === Math.round(b) ? 'same' : ((b < a) === !!x.low ? 'better' : 'worse');
      opts.push({ w: 5, s: (t => x.lbl ? x.lbl + ': ' + t[0].toLowerCase() + t.slice(1) : t)(fill(pickFresh(CMP[k]), { a: fmt(a), b: fmt(b) })) });
    }
  }
  if (ctx.streak >= 2) opts.push({ w: 4, s: fill(pickFresh(STREAK[ctx.o]), { n: ctx.streak }) });
  if (MILE[ctx.n]) opts.push({ w: 6, s: pickFresh(MILE[ctx.n]) });
  if (ctx.todayN >= 3) opts.push({ w: 2, s: fill(pickFresh(TODAY), { n: ctx.todayN }) });
  const h = new Date().getHours(), band = HOUR.find(([a, b]) => h >= a && h < b);
  opts.push({ w: 1.5, s: pickFresh(band[2]) });
  if (r.secs > 0) opts.push({ w: 1.5, s: fill(pickFresh(DUR.find(([lim]) => r.secs < lim)[1]), { t: tt(r.secs) }) });
  // elige 1 o 2, con más probabilidad las que hablan de lo que has hecho
  const out = [];
  for (let i = 0; i < 2 && opts.length; i++) {
    const tot = opts.reduce((s, o) => s + o.w, 0); let z = Math.random() * tot, j = 0;
    while (j < opts.length - 1 && (z -= opts[j].w) > 0) j++;
    out.push(opts.splice(j, 1)[0].s); if (Math.random() < .35) break;
  }
  return out;
}


/* ===================== MÁS VARIEDAD: observaciones a partir de lo que ha pasado en la partida ===================== */
const P = a => pickFresh(a.filter(Boolean));
const n0 = v => Math.round(+v || 0);
const pl = (n, a, b) => `${n} ${n === 1 ? a : (b || a + 's')}`;
// en qué franja ha ido la partida: top (muy bien) · mid (normal) · low (regular)
const BAND = {
  busca3: r => { if (r.opponent) return r.outcome === 'win' ? 'top' : r.outcome === 'lose' ? 'low' : 'mid'; const e = r.trios / Math.max(1, r.trios + r.fails); return e >= .5 ? 'top' : e < .25 ? 'low' : 'mid'; },
  pelotas: r => { const m = r.moves / Math.max(1, r.kinds); return m <= 6 && r.bad <= 2 ? 'top' : m > 10 || r.bad > 8 ? 'low' : 'mid'; },
  park: r => r.stars >= 3 ? 'top' : r.stars <= 1 ? 'low' : 'mid',
  c4: r => r.outcome === 'win' ? (r.missedBlocks ? 'mid' : 'top') : r.outcome === 'draw' ? 'mid' : 'low',
  stroop: r => r.acc >= 95 && r.mean < 950 ? 'top' : r.acc < 80 ? 'low' : 'mid',
  reflex: r => r.avg < 300 ? 'top' : r.avg > 420 ? 'low' : 'mid',
  oca: r => r.outcome === 'win' ? 'top' : 'mid',
  parejas: r => { const e = r.pairs / Math.max(1, r.tries); return r.outcome === 'win' || e >= .5 ? 'top' : e < .3 ? 'low' : 'mid'; },
  sudoku: r => !r.errs && !r.hints ? 'top' : r.errs + r.hints > 5 ? 'low' : 'mid',
  solitario: r => r.won ? (r.undos + r.hints <= 3 ? 'top' : 'mid') : 'low',
  parchis: r => r.outcome === 'win' ? 'top' : 'mid',
  puzle: r => r.outcome === 'lose' ? 'low' : r.outcome === 'win' ? 'top' : 'mid',
  marcianos: r => r.outcome === 'win' || r.acc >= 60 ? 'top' : r.acc < 30 ? 'low' : 'mid',
  sopa: r => r.outcome === 'lose' ? 'low' : !r.hints && !r.misses ? 'top' : 'mid',
  caras: r => r.outcome !== 'win' ? 'low' : r.qs <= Math.ceil(Math.log2(r.faces || 20)) + 1 && !r.wrong ? 'top' : 'mid',
  mastermind: r => r.outcome === 'win' ? (r.tries <= r.max / 2 ? 'top' : 'mid') : 'low',
  comepanes: r => r.outcome === 'win' || r.level >= 3 ? 'top' : r.score < 300 ? 'low' : 'mid',
  cartas: r => r.outcome === 'win' ? 'top' : r.left <= 2 ? 'mid' : 'low',
  tetris: r => r.lines >= 30 || r.tetris >= 2 ? 'top' : r.lines < 8 ? 'low' : 'mid',
  candy: r => r.five || r.chain >= 4 ? 'top' : r.bad > r.moves / 3 ? 'low' : 'mid',
  ingenio: r => { const p = r.aciertos / Math.max(1, r.hechas); return p >= .8 ? 'top' : p < .5 ? 'low' : 'mid'; },
  crucigrama: r => !r.errs && !r.hints ? 'top' : r.errs + r.hints > 6 ? 'low' : 'mid',
};

// frases que hablan de LO QUE HA PASADO (números reales de la partida)
const OBS = {
  pelotas: r => { const o = [], mN = r.moves / Math.max(1, r.kinds), mpk = mN.toFixed(1).replace('.', ','), sec = r.secs / Math.max(1, r.moves);
    o.push(P([`${r.moves} movimientos para ${r.kinds} deportes: sale a ${mpk} por deporte. ${mN <= 6 ? 'Eso es eficiencia de las que no se enseñan en la universidad.' : mN <= 9 ? 'Correcto, sin despilfarro.' : 'Algún paseíllo de pelota de más, nada grave.'}`,
      `He contado ${r.moves} movimientos. ${mN <= 6 ? 'Pocos. Muy pocos. Sospechosamente pocos. 🕵️' : 'Ni uno de ellos ha sido aburrido, eso sí.'}`,
      `Has movido pelotas ${r.moves} veces, unas ${mpk} por cada deporte.`]));
    if (r.bad > 5) o.push(P([`${r.bad} veces has intentado meter una pelota donde no cabía. Tu cerebro tiene prisa y las manos van detrás. 🏃‍♀️`, `Ojo: ${r.bad} intentos fallidos. Eso es pensar con los dedos en vez de con la cabeza; normal cuando el nivel aprieta.`, `${r.bad} pelotas rebotadas. Las pelotas no muerden: mira dos segundos antes de soltar.`]));
    else if (r.bad === 0) o.push(P(['Ni un solo intento fallido. Ni uno. Eso es planificar antes de mover. 👏', 'Cero pelotas rebotadas: has jugado como quien mueve fichas de ajedrez, con todo pensado.']));
    if (r.undos > 3) o.push(P([`Has usado «deshacer» ${r.undos} veces. No es trampa: es lo que hacen los buenos estrategas, probar y rectificar.`, `${r.undos} vueltas atrás. En la vida no se puede, aquí sí… y lo has aprovechado. 😉`]));
    if (sec < 2.5) o.push(P(['Ibas a menos de tres segundos por movimiento: ritmo de pianista. 🎹', 'Velocidad de crucero alta: tu cabeza decidía rápido.']));
    else if (sec > 7) o.push(P(['Te has tomado tu tiempo en cada movimiento. Eso es reflexionar, no ser lenta.', 'Ritmo pausado, de quien piensa tres jugadas por delante.']));
    return o; },
  park: r => { const o = [], extra = r.moves - (r.optimal || r.moves);
    o.push(extra <= 0 ? P(['Has sacado el coche con el número mínimo de movimientos. Eso no lo hace ni el aparcacoches del hotel. 🚗', `Solución perfecta: ${r.moves} movimientos, justo los necesarios.`]) : P([`Lo mínimo eran ${r.optimal} movimientos y has hecho ${r.moves}: te han sobrado ${extra}.`, `${extra} movimientos de más respecto a la solución ideal. Como dar una vuelta a la manzana antes de aparcar.`]));
    if (r.hints) o.push(P([`Has pedido ${pl(r.hints, 'pista')}. Pedir ayuda es de listas, pero la próxima intenta aguantar un poco más.`, `${pl(r.hints, 'pista')} usada${r.hints > 1 ? 's' : ''}. Tu orgullo y yo lo hemos visto. 👀`]));
    if (r.resets) o.push(P([`${pl(r.resets, 'reinicio')}: a veces empezar de cero es la jugada más inteligente.`, `Has vuelto a empezar ${r.resets === 1 ? 'una vez' : r.resets + ' veces'}. Eso se llama flexibilidad mental.`]));
    return o; },
  c4: r => { const o = [];
    if (r.missedWins) o.push(P([`Ojo: has tenido ${pl(r.missedWins, 'jugada ganadora')} delante y no la has visto. Estaba ahí, guiñándote. 😅`, `Se te ha${r.missedWins > 1 ? 'n' : ''} escapado ${pl(r.missedWins, 'ocasión')} de ganar al momento.`]));
    if (r.missedBlocks) o.push(P([`${pl(r.missedBlocks, 'vez', 'veces')} no has tapado el cuatro en raya del rival. Mira siempre lo que amenaza el otro antes de atacar.`, `El rival te ha colado ${pl(r.missedBlocks, 'amenaza')} sin bloquear. Defensa, defensa. 🛡️`]));
    if (r.blocks) o.push(P([`Has bloqueado ${pl(r.blocks, 'jugada')} del rival. Eso es leer la mente del contrario.`, `${pl(r.blocks, 'bloqueo')} a tiempo: tienes radar. 📡`]));
    if (r.centerPct >= 50) o.push(P([`El ${r.centerPct}% de tus fichas fueron al centro. Eso es saber dónde está el poder en este juego.`, 'Juegas por el centro, como los buenos. Las columnas del medio dan más caminos para ganar.']));
    else if (r.centerPct < 25) o.push('Has jugado mucho por los lados. Truco: las columnas del centro dan más maneras de hacer cuatro.');
    return o; },
  stroop: r => { const o = [];
    o.push(P([`Acierto del ${n0(r.acc)}% con un tiempo medio de ${n0(r.mean)} milisegundos por respuesta.`, `Has acertado el ${n0(r.acc)}% de los colores y has tardado unos ${n0(r.mean)} ms cada vez.`]));
    if (r.readErr) o.push(P([`${pl(r.readErr, 'vez', 'veces')} has leído la palabra en lugar de mirar el color. Es la trampa del juego, y caer de vez en cuando es humano.`, `El cerebro lector te ha traicionado ${r.readErr === 1 ? 'una vez' : r.readErr + ' veces'}. Leer es tan automático que cuesta frenarlo.`]));
    if (r.interf > 0) o.push(P([`Cuando la palabra y el color no coincidían tardabas ${n0(r.interf)} ms más. Ese retraso es justo lo que miden los psicólogos desde 1935.`, `Tu «frenazo» ante los colores tramposos ha sido de ${n0(r.interf)} ms. ${r.interf < 150 ? 'Muy poquito: buen control.' : 'Normal: el cerebro necesita ese momento para no leer.'}`]));
    return o; },
  reflex: r => { const o = [];
    o.push(P([`Tu media ha sido de ${n0(r.avg)} ms y tu mejor reacción ${n0(r.best)} ms. ${r.avg < 280 ? 'Eso es de piloto. 🏎️' : r.avg < 350 ? 'Rápida, muy en la media alta.' : 'Correcto; con práctica baja.'}`, `Mejor tiempo: ${n0(r.best)} ms. Peor: ${n0(r.worst)} ms. La diferencia dice mucho de tu concentración.`]));
    if (r.early) o.push(P([`Te has adelantado ${pl(r.early, 'vez', 'veces')}. Ganas no te faltan. 😄`, `${pl(r.early, 'salida', 'salidas')} en falso. En atletismo te habrían descalificado, aquí solo te miro con cariño.`]));
    if (r.sd != null) o.push(r.sd < 40 ? P(['Tus tiempos han sido muy parecidos entre sí: atención estable como un reloj suizo. ⌚', 'Muy regular: poca diferencia entre intento e intento.']) : P(['Tus tiempos han bailado bastante: algún despiste entre medias.', 'Mucha diferencia entre tu mejor y tu peor reacción: la atención ha ido a ratos.']));
    return o; },
  oca: r => { const o = [];
    if (r.ocas) o.push(P([`Has caído en ${pl(r.ocas, 'oca')}. De oca a oca y tiro porque me toca, ¡y vaya si te ha tocado!`, `${pl(r.ocas, 'oca')} a tu favor. La suerte te ha mirado con buenos ojos.`]));
    if (r.traps) o.push(P([`${pl(r.traps, 'trampa')} en el camino (pozo, cárcel, posada…). Aguantar eso con buena cara también es una habilidad.`, `Has pisado ${pl(r.traps, 'casilla')} de las malas. La Oca es así: te da y te quita.`]));
    if (r.sixes) o.push(`Has sacado ${pl(r.sixes, 'seis', 'seises')}. ${r.sixes >= 3 ? 'Eso ya es tener un dado amaestrado. 🎲' : ''}`);
    if (r.rolls) o.push(`Media de tus tiradas: ${r.avg}. ${r.avg > 3.6 ? 'Por encima de lo normal (3,5). Dado generoso.' : r.avg < 3.4 ? 'Algo por debajo de lo normal (3,5). Dado tacaño.' : 'Justo lo esperable: el azar es así de serio.'}`);
    return o; },
  parejas: r => { const o = [], e = Math.round(r.pairs / Math.max(1, r.tries) * 100);
    o.push(P([`Has levantado cartas ${pl(r.tries, 'vez', 'veces')} para ${r.pairs} parejas: un ${e}% de eficacia.`, `Eficacia: ${e}% (parejas entre intentos). ${e >= 50 ? 'Memoria fotográfica en marcha. 📸' : 'Correcto, la memoria se calienta jugando.'}`]));
    if (r.missed) o.push(P([`${pl(r.missed, 'vez', 'veces')} ya habías visto la carta compañera y no te has acordado. Esa es la memoria de trabajo pidiendo un café. ☕`, `Has dejado escapar ${pl(r.missed, 'pareja')} que ya tenías vista. Truco: dile en voz baja dónde está cada animal.`]));
    if (r.lucky) o.push(P([`${pl(r.lucky, 'pareja')} a la primera y sin haberla visto antes: eso es pura suerte, no te lo voy a apuntar como mérito. 😉`, `${pl(r.lucky, 'acierto')} de pura chiripa. La suerte también juega.`]));
    return o; },
  sudoku: r => { const o = [];
    o.push(!r.errs ? P(['Ni un solo número equivocado. Cero. Lo apunto con letras grandes en tu ficha. ✍️', 'Sin errores: has ido con pies de plomo y ha salido redondo.']) : P([`${pl(r.errs, 'error')} por el camino. ${r.errs <= 2 ? 'Poquita cosa.' : 'Antes de poner un número, comprueba fila, columna y cuadro.'}`, `Te has equivocado ${r.errs === 1 ? 'una vez' : r.errs + ' veces'}. Lo importante es que has rectificado.`]));
    if (r.hints) o.push(P([`${pl(r.hints, 'pista')}. No pasa nada, pero tu cabeza podía sola. Lo sé.`, `Has pedido ${pl(r.hints, 'pista')}. Sin juzgar… bueno, un poquito sí. 😏`]));
    if (r.notes > 5) o.push(P(['Has usado bastante las notas: así trabajan los expertos, apuntando posibilidades.', `${r.notes} notas apuntadas. Eso es pensar con método, como un buen detective.`]));
    return o; },
  solitario: r => { const o = [];
    o.push(r.won ? P([`Lo has resuelto en ${r.moves} movimientos.`, `${r.moves} movimientos hasta ver los cuatro montones completos.`]) : P([`Has subido ${r.up || 0} cartas a los montones antes de atascarte.`, `Te has quedado a ${52 - (r.up || 0)} cartas del final.`]));
    if (r.recycles > 2) o.push(`Has dado la vuelta al mazo ${r.recycles} veces. La paciencia es la madre del solitario. ♠️`);
    if (r.undos > 3) o.push(P([`${r.undos} «deshacer». En el solitario es de sabias volver atrás cuando un camino no lleva a nada.`, `Has deshecho ${r.undos} jugadas. Probar caminos es la gracia.`]));
    return o; },
  parchis: r => { const o = [];
    if (r.eaten) o.push(P([`Te has comido ${pl(r.eaten, 'ficha')}. Y contado veinte por cada una. Sin remordimientos. 😈`, `${pl(r.eaten, 'ficha')} comida${r.eaten > 1 ? 's' : ''}: instinto cazador activado.`]));
    if (r.lost) o.push(P([`Te han comido ${pl(r.lost, 'ficha')}. Duele, pero el parchís es así de cruel.`, `${pl(r.lost, 'ficha')} tuya${r.lost > 1 ? 's' : ''} de vuelta a casa. Paciencia, que se vuelve a salir.`]));
    if (r.home) o.push(`Has metido ${pl(r.home, 'ficha')} en casa.`);
    if (!r.eaten && !r.lost) o.push('Partida pacífica: ni has comido ni te han comido. Diplomacia pura. 🕊️');
    return o; },
  puzle: r => { const o = [], per = r.secs / Math.max(1, r.moves);
    o.push(P([`${r.moves} movimientos en ${mmss(r.secs)}.`, `Has deslizado piezas ${r.moves} veces.`]));
    o.push(per < 1 ? 'Ibas a menos de un segundo por movimiento: las manos sabían el camino.' : per > 3 ? 'Te has tomado tu tiempo con cada pieza: eso es planificar.' : 'Buen ritmo, ni prisa ni pausa.');
    return o; },
  marcianos: r => { const o = [];
    o.push(P([`Puntería: ${n0(r.acc)}%. ${r.acc >= 60 ? 'Francotiradora. 🎯' : r.acc >= 35 ? 'Decente.' : 'Disparabas un poco a lo loco, ¿eh? 😄'}`, `${r.score} puntos y llegaste a la oleada ${r.wave || 1}.`]));
    if (r.acc < 35) o.push('Truco: dispara menos y apunta más. Cada disparo fallado es tiempo perdido.');
    if (r.lives > 0 && r.outcome === 'win') o.push(`Y terminaste con ${pl(r.lives, 'vida')} de sobra.`);
    return o; },
  sopa: r => { const o = [];
    o.push(P([`${r.found} de ${r.words} palabras en ${mmss(r.secs)}: una cada ${n0(r.secs / Math.max(1, r.found))} segundos.`, `Has encontrado ${r.found} palabras. Unos ${n0(r.secs / Math.max(1, r.found))} segundos por palabra.`]));
    if (r.misses > 3) o.push(`${r.misses} selecciones equivocadas. Antes de arrastrar el dedo, lee la palabra entera con la vista.`);
    if (!r.hints) o.push('Y sin pedir ni una pista. Muy bien.');
    return o; },
  caras: r => { const o = [], id = Math.ceil(Math.log2(r.faces || 20));
    o.push(P([`${pl(r.qs, 'pregunta')} con ${r.faces} caras. Lo ideal, matemáticamente, rondaba las ${id}.`, `Has necesitado ${pl(r.qs, 'pregunta')}. ${r.qs <= id + 1 ? 'Eso es preguntar con cabeza: cada pregunta partía el grupo.' : 'Algunas preguntas descartaban poquitas caras.'}`]));
    if (r.wrong) o.push(P([`${pl(r.wrong, 'vez', 'veces')} has dicho «¡es esta!» y no era. Las prisas… 😅`, `${pl(r.wrong, 'fallo')} al adivinar. Mejor una pregunta más que un tiro al aire.`]));
    return o; },
  mastermind: r => { const o = [];
    o.push(P([`${r.tries} intentos de ${r.max} posibles.`, `Has usado ${r.tries} de tus ${r.max} intentos.`]));
    if (r.outcome === 'win' && r.tries <= 4) o.push('Eso ya roza la telepatía. 🔮');
    return o; },
  comepanes: r => { const o = [];
    o.push(P([`${r.score} puntos y llegaste al nivel ${r.level}.`, `Nivel ${r.level}, ${r.score} puntos.`]));
    if (r.cats) o.push(P([`Te has zampado ${pl(r.cats, 'gusano')}. El pajarito se toma la revancha. 🐦`, `${pl(r.cats, 'gusano')} cazado${r.cats > 1 ? 's' : ''} con el poder de la miga grandota.`]));
    else o.push('No te has comido ni un gusano. Con la miga grandota, las urracas se vuelven gusanos, ¿lo sabías? 😉');
    return o; },
  cartas: r => { const o = [];
    o.push(r.outcome === 'win' ? P([`Te has quedado sin cartas en ${r.turns} turnos.`, `Mano vaciada en ${r.turns} turnos. Limpio.`]) : P([`Te han quedado ${pl(r.left, 'carta')} en la mano.`, `Acabaste con ${pl(r.left, 'carta')}. ${r.left <= 2 ? '¡Por un pelo!' : 'La mano pesaba.'}`]));
    if (r.pens) o.push(P([`Te han penalizado ${pl(r.pens, 'vez', 'veces')}. ¡Hay que decir «IQMe» a tiempo! 📢`, `${pl(r.pens, 'penalización', 'penalizaciones')}: el botón IQMe no se pulsa solo.`]));
    else if (r.calls) o.push('Has cantado «IQMe» a tiempo. Reflejos y memoria a la vez. 📣');
    return o; },
  tetris: r => { const o = [];
    o.push(P([`${pl(r.lines, 'línea')} con ${r.pieces} piezas.`, `Has hecho ${pl(r.lines, 'línea')} en ${mmss(r.secs)}.`]));
    if (r.tetris) o.push(P([`¡Y ${pl(r.tetris, 'cuádruple', 'cuádruples')}! Eso es aguantar el hueco esperando la pieza larga. 🧱`, `${pl(r.tetris, 'jugada', 'jugadas')} de cuatro líneas de golpe: paciencia y sangre fría.`]));
    return o; },
  candy: r => { const o = [];
    o.push(P([`${r.pts} puntos en ${r.moves} movimientos.`, `${r.moves} movimientos, ${r.pts} puntos.`]));
    if (r.five) o.push(`¡${pl(r.five, 'combinación', 'combinaciones')} de cinco! Eso es ver el tablero entero, no solo lo de delante. ✨`);
    if (r.chain >= 3) o.push(`Cadena máxima de ${r.chain}: cuando caen solas y siguen cayendo… placer puro.`);
    if (r.bad > 3) o.push(`${r.bad} movimientos que no valían. Mira un segundo antes de deslizar.`);
    return o; },
  ingenio: r => r.hechas ? [`${r.aciertos} de ${r.hechas} acertadas (${n0(r.aciertos / r.hechas * 100)}%).`] : [],
  crucigrama: r => { const o = [];
    o.push(P([`${r.words} palabras en ${mmss(r.secs)}.`, `Crucigrama completo en ${mmss(r.secs)}.`]));
    if (r.errs) o.push(`${pl(r.errs, 'letra')} equivocada${r.errs > 1 ? 's' : ''} por el camino.`); else o.push('Sin una sola letra mal. Ortografía de académica. 📚');
    if (r.hints) o.push(`${pl(r.hints, 'pista')}: tu diccionario interior pidió refuerzos.`);
    return o; },
};

// curiosidades de psicología de cada juego (para que se entienda qué entrena)
const SCI = {
  busca3: ['Buscar tríos entrena la memoria de trabajo visoespacial: recordar QUÉ número hay y DÓNDE está.', 'Con tres iguales la memoria trabaja más que con parejas: hay que sostener dos posiciones mientras buscas la tercera.', 'Decir en voz baja «el 5 está en la esquina» ayuda a guardar la posición: la memoria verbal echa una mano a la visual.'],
  pelotas: ['Ordenar por colores activa la planificación: el mismo músculo mental que usas para organizar una mudanza.', 'Este tipo de juegos se usan en estudios de «funciones ejecutivas»: planificar, inhibir impulsos y cambiar de estrategia.', 'Antes de cada movimiento tu cerebro simula el siguiente. Eso se llama pensamiento prospectivo, y es oro.', 'La sensación de alivio al ver un tubo completo es dopamina en estado puro: el cerebro premia el orden.'],
  park: ['Desatascar coches es planificación pura: pensar «para mover este, antes tengo que mover aquel».', 'Este juego viene de un rompecabezas de los años 70, el «Rush Hour», y se usa para estudiar cómo planificamos.', 'Ver la solución hacia atrás (desde la salida hasta el coche) es una estrategia que usan los expertos.'],
  c4: ['El cuatro en raya entrena la «teoría de la mente»: ponerte en la cabeza del otro.', 'Matemáticamente, quien empieza por el centro y juega perfecto, gana siempre. Por eso el centro es oro.', 'Atacar y defender a la vez es de lo más exigente para la memoria de trabajo.'],
  stroop: ['El efecto Stroop se descubrió en 1935 y sigue siendo uno de los tests más usados en psicología.', 'Leer es tan automático que el cerebro lo hace aunque no quieras. Frenarlo es «control inhibitorio».', 'Con práctica, la diferencia entre colores trampa y normales se reduce: el cerebro aprende a filtrar.'],
  reflex: ['La media humana de reacción a un estímulo visual ronda los 250-300 milisegundos.', 'El sueño, el café y el estrés cambian tus reflejos más de lo que crees.', 'Un parpadeo dura unos 300 ms. Tus reflejos van más o menos a esa velocidad.'],
  oca: ['La Oca es de los juegos de mesa más antiguos de Europa: ya se jugaba en el siglo XVI.', 'Los juegos de azar entrenan algo muy útil: aceptar lo que no controlas sin enfadarte.', 'Reírse cuando caes en la calavera libera tensión. Es casi terapia.'],
  parejas: ['Este juego entrena la memoria visoespacial: recordar QUÉ hay y DÓNDE está.', 'La memoria de trabajo guarda unas 4-7 cosas a la vez. Por eso cuesta recordar todas las cartas.', 'Ponerles nombre a las cartas en voz baja ayuda: el cerebro guarda mejor lo que se dice.'],
  sudoku: ['El sudoku no necesita saber matemáticas: es lógica pura de descartar.', 'Los estudios relacionan los pasatiempos lógicos con una mente más ágil con los años.', 'Apuntar notas libera la memoria de trabajo para pensar. Truco de expertos.'],
  solitario: ['El solitario entrena la paciencia y la planificación a largo plazo.', 'Destapar primero las columnas con más cartas boca abajo suele ser la mejor estrategia.', 'No todos los solitarios tienen solución: perder alguno es estadística, no torpeza.'],
  parchis: ['El parchís mezcla azar y estrategia: lo que no controlas y lo que sí.', 'Decidir qué ficha mover es tomar decisiones con riesgo: lo mismo que hacemos cada día.', 'Jugar en compañía libera oxitocina, la hormona del bienestar social.'],
  puzle: ['El puzle deslizante de 15 piezas volvió locos a medio mundo en 1880.', 'Resolverlo por filas, de arriba abajo, es la estrategia que usan los expertos.', 'Este juego entrena la visión espacial: imaginar dónde irá cada pieza antes de moverla.'],
  marcianos: ['Los marcianitos nacieron en 1978 y llegaron a provocar escasez de monedas en Japón.', 'Los videojuegos de acción mejoran la atención visual y la rapidez para decidir.', 'Disparar y esquivar a la vez es atención dividida: muy exigente para el cerebro.'],
  sopa: ['Buscar palabras entrena la atención selectiva: ver lo importante entre el ruido.', 'El cerebro lee por formas, no letra a letra. Por eso cuesta ver palabras al revés.', 'Las sopas de letras son gimnasia suave para la memoria de las palabras.'],
  caras: ['El cerebro tiene una zona especial solo para las caras: el área fusiforme.', 'Las mejores preguntas son las que parten el grupo por la mitad. Eso es pensar como un informático.', 'Categorizar (pelo, gafas, edad…) es como el cerebro organiza el mundo.'],
  mastermind: ['Mastermind se inventó en 1970 y los matemáticos demostraron que siempre se resuelve en 5 intentos o menos (con 4 huecos y 6 colores).', 'Cada pista es una hipótesis que se confirma o se descarta: método científico en miniatura.'],
  comepanes: ['Los juegos de laberinto entrenan la orientación espacial y la anticipación.', 'Escapar mientras planificas el camino es atención dividida de nivel avanzado.'],
  cartas: ['Los juegos de cartas rápidos entrenan la flexibilidad: cambiar de plan cuando cambia el color.', 'Acordarte de cantar «IQMe» a tiempo es memoria prospectiva: recordar hacer algo en el futuro.'],
  tetris: ['Hay estudios que dicen que el Tetris reduce los recuerdos intrusivos después de un susto.', 'Jugar al Tetris mejora la rotación mental: girar objetos en la cabeza.', 'El «efecto Tetris»: después de jugar mucho, ves piezas encajando hasta en las estanterías.'],
  candy: ['Ver combinaciones rápido entrena la percepción de patrones.', 'Los juegos de combinar colores relajan porque dan pequeñas recompensas continuas.'],
  ingenio: ['Las series lógicas son la base de muchos tests de inteligencia.', 'Detectar patrones es una de las habilidades más humanas que existen.'],
  crucigrama: ['Los crucigramas entrenan la memoria semántica: el almacén de palabras y significados.', 'Hacer crucigramas con regularidad se asocia con una memoria más ágil con los años.'],
};

// lo que no gusta oír: consejo según cómo ha ido
const TIP = {
  top: ['el listón se ha puesto alto: ahora toca demostrar que no ha sido suerte. 😏', 'cuidado con creértelo demasiado, que la próxima puede salir peor y luego vienen los dramas.', 'te estás acostumbrando a ganar. Sube de nivel antes de que te aburras.', 'tan bien lo has hecho que ahora te va a costar mejorar. Es el precio del éxito.', 'para seguir creciendo tendrás que salir de tu zona cómoda. Prueba un nivel más.'],
  mid: ['ha estado bien, pero sé que puedes más. Y tú también lo sabes.', 'hay margen de mejora, y eso es una buena noticia: queda partida por delante.', 'ni fu ni fa no es lo tuyo. Respira hondo y la próxima con calma.', 'tu cabeza iba un pelín más rápida que tu atención. Frena dos segundos antes de decidir.', 'lo has hecho correcto. Correcto. Y yo sé que te gusta más «brillante».'],
  low: ['hoy no ha sido tu día, y no pasa nada. Hasta los genios tienen partidas tontas.', 'cuando las cosas se tuercen, la tentación es ir más rápido. Justo lo contrario: ve más despacio.', 'quizá estabas cansada o con la cabeza en otra parte. Juega cuando estés fresca y verás.', 'perder también entrena: el cerebro aprende más de los errores que de los aciertos.', 'no te enfades con el juego: él no tiene la culpa. 😄 Bueno, un poquito sí.'],
};
const VERD = {
  top: ['Cerebro en modo turbo', 'De matrícula de honor', 'Hoy brillas', 'Nivel experta', 'Esto ya es talento', 'Para enmarcar', 'Cabeza privilegiada', 'Así, sí'],
  mid: ['Buen trabajo', 'Vas por buen camino', 'Bien, con margen', 'Correcto y con ganas', 'Se nota el esfuerzo', 'Aprobado con nota'],
  low: ['Día raro', 'Se ha resistido', 'La revancha te espera', 'Hoy no tocaba', 'Calentando motores', 'Entrenamiento hecho'],
};
const OPEN = ['{n}, he revisado tu partida con lupa. 🔍', 'Bueno, bueno, {n}… vamos a ver qué ha pasado aquí. 🧐', '{n}, saco mi libreta y apunto. 📝', 'Te cuento lo que he visto, {n}.', 'Siéntate, {n}, que te leo la partida. 🛋️', '{n}, tu partida en pocas palabras:', 'Informe confidencial para {n}. Bueno, confidencial… 🤫', 'He mirado cada movimiento, {n}, y esto es lo que hay:', '{n}, como diría mi profesor de psicología: «los datos no mienten».', 'Análisis recién salido del horno, {n}. 🥐'];
const QUIP = ['Esto lo apunto en tu ficha. Con boli, no con lápiz. 🖊️', 'Y no lo digo porque me pagues: no me pagas. 😄', 'Tu cerebro y yo ya nos vamos conociendo.', 'Si esto fuera un examen, ya sé qué nota pondría.', 'Lo comentaré en el próximo congreso de psicología. Es broma. O no. 🤭', 'Mi diván te espera para la próxima.', 'Lo que pasa en IQMe se queda en IQMe… salvo que lo mandes por WhatsApp.', 'Esto da para tesis doctoral. Pequeñita, pero tesis.', 'Me quito el sombrero. Si tuviera.', 'Que conste en acta.'];
const SMILE = ['Lo bueno: cada partida es una pequeña sesión de gimnasio para las neuronas. 🏋️‍♀️', 'Lo bueno: has jugado, has pensado y te has divertido. Triplete. 🎯', 'Lo bueno: tu cerebro te da las gracias. Y yo también. 🙏', 'Lo bueno: mientras jugabas no pensabas en la lista de la compra. Desconexión total. 🧘‍♀️', 'Lo bueno: el cerebro que se divierte aprende el doble. 🧠✨', 'Lo bueno: un ratito para ti es un ratito bien gastado. ☕', 'Lo bueno: las neuronas que se usan juntas, se quedan juntas. Hoy han hecho piña. 🤝', 'Lo bueno: has hecho algo que te sienta mejor que ver la tele. 📺❌', 'Lo bueno: ganar o perder da igual, lo importante es que tu cabeza ha sudado. 💦', 'Lo bueno: dicen que la curiosidad mantiene joven. Hoy tienes veinte años. 😎'];

function componer(r, name, rep, band) {
  const obs = (OBS[r.game]?.(r) || []).filter(Boolean), sci = SCI[r.game] || [];
  const picks = obs.sort(() => Math.random() - .5).slice(0, Math.random() < .5 ? 2 : 3);
  if (Math.random() < .55) { // informe compuesto: apertura + lo que ha pasado + curiosidad + consejo
    const parts = [fill(pickFresh(OPEN), { n: name }), ...picks];
    if (sci.length && Math.random() < .8) parts.push(pickFresh(sci));
    if (Math.random() < .35) parts.push(pickFresh(QUIP));
    parts.push('Lo que no gusta oír: ' + pickFresh(TIP[band]));
    rep.text = parts.join(' ');
  } else if (picks.length) { // informe del juego + una observación con datos
    const i = rep.text.search(/Lo (que no (te va a )?gust[ao]|incómodo)/), add = picks[0] + (Math.random() < .3 ? ' ' + pickFresh(QUIP) : '');
    rep.text = i > 0 ? rep.text.slice(0, i) + add + ' ' + rep.text.slice(i) : rep.text + ' ' + add;
  }
  if (Math.random() < .45) rep.verdict = pickFresh(VERD[band]);
  return rep;
}

function busca3(r, name) {
  const lvl = { facil: 'Fácil', medio: 'Intermedio', dificil: 'Difícil' }[r.level] || r.level, e = r.trios / Math.max(1, r.trios + r.fails); // tríos por intento
  const chips = [`${r.score} puntos`, lvl, `${r.trios} tríos`, `${pl(r.fails, 'fallo')}`, `Tiempo: ${mmss(r.secs)}`]; if (r.traps) chips.push(`💣 ${r.traps}`); if (r.helps) chips.push(`💡 ${r.helps}`);
  let verdict, text, smile;
  if (r.opponent) { // online, a la vez en el mismo tablero
    chips.splice(3, 1, `${r.opponent}: ${r.score2}`); if (r.lazy) chips.push(`😴 ${r.lazy}`);
    if (r.outcome === 'win') { verdict = pick(['Reina de los tríos', 'Ojo rápido y memoria fina']); text = `${name}, has ganado a ${r.opponent} por ${r.score} a ${r.score2}, con ${pl(r.trios, 'trío')}. Jugar a la vez en el mismo tablero obliga a recordar también lo que abre la otra persona: atención compartida y memoria de trabajo a pleno rendimiento.${r.lazy ? ` Eso sí: ${pl(r.lazy, 'vez', 'veces')} te quedaste mirando sin pulsar.` : ''} Lo que no gusta oír: a veces aprovechas las casillas que abre la otra… y eso también es inteligencia. 😉`; smile = pick(['Lo bueno: has ganado usando tu memoria y la de tu rival. 🧠🧠', 'Lo bueno: ¡la revancha está a un toque! 🏆']); }
    else if (r.outcome === 'draw') { verdict = 'Empate de memorias'; text = `${r.score} a ${r.score2}: empate con ${r.opponent}.`; smile = 'Lo bueno: nadie se va a casa enfadada. 🤝'; }
    else { verdict = pick(['Hoy ganaba la otra memoria', 'Te faltó un trío']); text = `Esta vez ${r.opponent} ha hecho más puntos (${r.score2} a ${r.score}). Truco: fíjate en los números que abre la otra persona; son pistas gratis para ti.${r.lazy ? ` Y recuerda pulsar tú también: ${pl(r.lazy, 'vez', 'veces')} te quitaron puntos por no pulsar.` : ''}`; smile = pick(['Lo bueno: perder a esto también entrena la memoria. 💪', 'Lo bueno: la próxima vez ya sabes por dónde empezar. 🔎']); }
    return { title: 'BusCa3', verdict, text, smile, chips };
  }
  if (e >= .5) {
    verdict = pick(['Memoria de lince', 'Ojo de halcón para los números', 'Archivadora profesional']);
    text = `${name}, has encontrado los ${r.trios} tríos en ${mmss(r.secs)} con solo ${pl(r.fails, 'fallo')}. Buscar tres iguales es más difícil que buscar parejas: hay que sostener en la cabeza dónde estaba cada número mientras sigues abriendo casillas. Eso es memoria de trabajo visoespacial en plena forma.${r.record ? ' ¡Y es tu récord!' : ''} Lo que no gusta oír: cuando vas tan bien, a veces abres deprisa y te saltas lo que ya habías visto.`;
    smile = pick(['Lo bueno: tu cabeza funciona como un mapa con chinchetas. 📍', 'Lo bueno: con esta memoria, el súper sin lista es pan comido. 🛒']);
  } else if (e >= .25) {
    verdict = pick(['Buena memoria, con algún despiste', 'Rastreadora de tríos']);
    text = `Has encontrado los ${r.trios} tríos con ${pl(r.fails, 'fallo')}, en ${mmss(r.secs)}. Es un resultado normal: recordar la posición de tantos números a la vez satura la memoria de trabajo (cabe poco: unas 4-7 cosas). Lo que no gusta oír: si abres sin plan, el cerebro no tiene tiempo de «guardar» lo que ve. Truco: antes de abrir la tercera, dite en voz baja «el 7 está arriba a la izquierda».`;
    smile = pick(['Lo bueno: este juego mejora mucho con dos o tres partidas seguidas. 🌱', 'Lo bueno: cada fallo te dejó una pista para la siguiente. 🔎']);
  } else {
    verdict = pick(['Exploradora sin mapa', 'Hoy los números jugaban al escondite']);
    text = `Hoy han hecho falta ${pl(r.fails, 'intento fallido', 'intentos fallidos')} para los ${r.trios} tríos. No habla de tu inteligencia, sino de la atención del momento: el cansancio y las prisas la bajan muchísimo. Lo que no gusta oír: abrir casillas al azar es como buscar las llaves sin mirar. Para la próxima, ve más despacio y fíjate en cada número antes de que se cierre.`;
    smile = pick(['Lo bueno: la constancia te ha llevado al final. Eso también es inteligencia. 💪', 'Lo bueno: el cerebro aprende más de los errores que de los aciertos. Hoy has aprendido un montón. 😄']);
  }
  if (r.traps) text += ` Has pisado ${pl(r.traps, 'trampa')} 💣.`;
  return { title: 'BusCa3', verdict, text, smile, chips };
}
export function makeReport(r, name, me) {
  if (r && r.game === 'comecocos') r = { ...r, game: 'comepanes' }; // IQbirds antes se llamaba «comecocos»
  const ctx = contexto(r, me);
  const rep = ({ busca3, caras, cartas, comepanes, mastermind, sopa, puzle, marcianos, park, c4, damas, stroop, reflex, oca, parejas, sudoku, pelotas, solitario, parchis, tetris, candy, ingenio, crucigrama })[r.game](r, name);
  if (r.game === 'ingenio' && r.modo === 'evaluacion') return rep;
  try { const band = BAND[r.game]?.(r) || 'mid'; componer(r, name, rep, band); } catch (e) { /* si algo falla, queda el informe de siempre */ }
  const extra = spice(r, ctx).join(' ');
  if (extra) { const i = rep.text.search(/Lo (que no (te va a )?gust[ao]|incómodo)/); rep.text = i > 0 ? rep.text.slice(0, i) + extra + ' ' + rep.text.slice(i) : rep.text + ' ' + extra; }
  if (Math.random() < .6) rep.smile = pickFresh([rep.smile, ...(GS[r.game] || []), ...SMILE]);
  return rep;
}
