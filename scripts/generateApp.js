const fs = require('fs');
const path = require('path');

// Obtener argumentos de línea de comandos
const [,, name, color, category, id] = process.argv;

if (!name || !color || !category || !id) {
  console.error('Uso: node generateApp.js <name> <color> <category> <id>');
  process.exit(1);
}

console.log(`🚀 Generando app: ${name}`);

// Crear directorio de la app
const appDir = path.join(__dirname, '..', 'generatedApps', id);

try {
  // Crear directorio si no existe
  if (!fs.existsSync(appDir)) {
    fs.mkdirSync(appDir, { recursive: true });
  }

  // Copiar archivos base
  const baseDir = path.join(__dirname, '..', 'baseApp');
  copyDirectory(baseDir, appDir);

  // Generar contenido automático
  const content = generateContent(category);
  
  // Actualizar configuración
  updateAppConfig(appDir, {
    name,
    category,
    primary: color,
    description: `App de ${category.toLowerCase()} con contenido inspirador`
  });

  // Actualizar contenido
  updateAppContent(appDir, content);

  // Actualizar package.json
  updatePackageJson(appDir, {
    name: name.toLowerCase().replace(/\s+/g, '-'),
    displayName: name
  });

  console.log(`✅ App generada exitosamente en: ${appDir}`);
  console.log(`📱 Nombre: ${name}`);
  console.log(`🎨 Color: ${color}`);
  console.log(`📂 Categoría: ${category}`);
  console.log(`📝 Contenido: ${content.length} elementos`);

} catch (error) {
  console.error('❌ Error generando app:', error.message);
  process.exit(1);
}

function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function updateAppConfig(appDir, config) {
  const configPath = path.join(appDir, 'config', 'app.json');
  let configContent = fs.readFileSync(configPath, 'utf-8');
  
  configContent = configContent
    .replace('APP_NAME', config.name)
    .replace('APP_CATEGORY', config.category)
    .replace('PRIMARY_COLOR', config.primary)
    .replace('APP_DESCRIPTION', config.description);
  
  fs.writeFileSync(configPath, configContent);
}

function updateAppContent(appDir, content) {
  const contentPath = path.join(appDir, 'content', 'data.json');
  const contentData = content.map((text, index) => ({
    id: index + 1,
    text: text,
    category: 'generated'
  }));
  
  fs.writeFileSync(contentPath, JSON.stringify(contentData, null, 2));
}

function updatePackageJson(appDir, config) {
  const packagePath = path.join(appDir, 'package.json');
  let packageContent = fs.readFileSync(packagePath, 'utf-8');
  
  packageContent = packageContent
    .replace('APP_PACKAGE_NAME', config.name);
  
  fs.writeFileSync(packagePath, packageContent);
}

function generateContent(category) {
  const contentMap = {
    'Motivación': [
      'El éxito no es final, el fracaso no es fatal: es el coraje de continuar lo que cuenta.',
      'No esperes por el momento perfecto, toma el momento y hazlo perfecto.',
      'La única forma de hacer un gran trabajo es amar lo que haces.',
      'El futuro pertenece a aquellos que creen en la belleza de sus sueños.',
      'No puedes cambiar el viento, pero puedes ajustar las velas.',
      'La motivación te pone en marcha, el hábito te mantiene en movimiento.',
      'Cada día es una nueva oportunidad para cambiar tu vida.',
      'El poder está en ti, solo tienes que encontrarlo.',
      'Los sueños no tienen fecha de caducidad.',
      'Tu única limitación eres tú mismo.',
      'El camino hacia el éxito está siempre en construcción.',
      'No cuentes los días, haz que los días cuenten.',
      'La disciplina es el puente entre metas y logros.',
      'Cada pequeño paso te acerca a tu gran objetivo.',
      'La perseverancia es la clave del éxito.',
      'Cree en ti mismo cuando nadie más lo haga.',
      'Los obstáculos son oportunidades disfrazadas.',
      'Tu actitud determina tu altitud.',
      'El fracaso es solo una oportunidad para empezar de nuevo.',
      'La excelencia no es un acto, sino un hábito.'
    ],
    'Frases Inspiradoras': [
      'Sé el cambio que quieres ver en el mundo.',
      'La vida es 10% lo que te pasa y 90% cómo reaccionas.',
      'Cree en ti mismo y todo será posible.',
      'La felicidad no es un destino, es una forma de vida.',
      'Cada momento es un nuevo comienzo.',
      'Los milagros suceden todos los días, solo tienes que verlos.',
      'La vida comienza al final de tu zona de comfort.',
      'Eres más fuerte de lo que crees.',
      'La esperanza es lo último que se pierde.',
      'Cada día trae nuevas oportunidades.',
      'La gratitud transforma lo que tenemos en suficiente.',
      'Tu historia no ha terminado aún.',
      'Las mejores cosas de la vida no son cosas.',
      'Sonríe, la vida es hermosa.',
      'Cada final es un nuevo comienzo.',
      'La bondad es un lenguaje universal.',
      'Eres exactamente donde necesitas estar.',
      'La paciencia es una virtud que vale la pena cultivar.',
      'El amor siempre encuentra un camino.',
      'Hoy es el primer día del resto de tu vida.'
    ],
    'Fitness': [
      'Tu cuerpo puede hacerlo, es tu mente la que tienes que convencer.',
      'El dolor que sientes hoy será la fuerza que sientes mañana.',
      'No se trata de ser perfecto, se trata de ser mejor que ayer.',
      'El ejercicio es una celebración de lo que tu cuerpo puede hacer.',
      'Cada entrenamiento te acerca más a tu objetivo.',
      'La disciplina es hacer lo que odias como si lo amaras.',
      'Tu salud es una inversión, no un gasto.',
      'El único mal entrenamiento es el que no haces.',
      'Suda ahora, brilla después.',
      'Tu cuerpo es tu templo, manténlo sagrado.',
      'La constancia vence la resistencia.',
      'Cada repetición cuenta.',
      'El fitness no es un destino, es un estilo de vida.',
      'Entrena como si tu vida dependiera de ello.',
      'La fuerza no viene del físico, viene de la voluntad.',
      'Haz que tu cuerpo sea tu mejor versión.',
      'El ejercicio es medicina para el alma.',
      'Cada gota de sudor vale la pena.',
      'Tu futuro yo te agradecerá.',
      'La salud es riqueza real.'
    ],
    'Recetas': [
      'Cocinar es un acto de amor hacia ti mismo y los demás.',
      'Los mejores ingredientes son el amor y la paciencia.',
      'Una buena comida es la base de la felicidad genuina.',
      'En la cocina, como en la vida, la práctica hace al maestro.',
      'Cada receta cuenta una historia, cada plato es un recuerdo.',
      'Cocinar es crear magia con ingredientes simples.',
      'La comida casera alimenta el alma.',
      'Un chef es un artista que pinta con sabores.',
      'La cocina es el corazón del hogar.',
      'Compartir comida es compartir amor.',
      'Los sabores auténticos no tienen prisa.',
      'Cada comida es una oportunidad de crear alegría.',
      'La cocina es donde nacen los mejores recuerdos.',
      'Un plato hecho con amor siempre sabe mejor.',
      'La creatividad en la cocina no tiene límites.',
      'Cocinar es nutrir cuerpo y alma.',
      'Los ingredientes frescos hacen la diferencia.',
      'Cada receta es una aventura por descubrir.',
      'La mesa une a las familias.',
      'Cocinar es una forma de expresar amor.'
    ],
    'Productividad': [
      'La productividad no es hacer más cosas, es hacer las cosas correctas.',
      'Enfócate en ser productivo, no en estar ocupado.',
      'El tiempo es tu recurso más valioso, úsalo sabiamente.',
      'Pequeños pasos diarios llevan a grandes cambios.',
      'La procrastinación es el ladrón del tiempo.',
      'Organiza tu día o el día te organizará a ti.',
      'La eficiencia es hacer las cosas bien, la efectividad es hacer las cosas correctas.',
      'Un objetivo sin plan es solo un deseo.',
      'Haz lo importante primero, lo urgente después.',
      'La consistencia es más importante que la perfección.',
      'Cada minuto cuenta cuando tienes un propósito.',
      'La planificación previene el desempeño pobre.',
      'Elimina las distracciones para maximizar el enfoque.',
      'La productividad es el resultado de la disciplina.',
      'Prioriza tus tareas según su impacto.',
      'Un sistema organizado libera tu mente.',
      'La automatización es la clave de la eficiencia.',
      'Mide tu progreso, no solo tu esfuerzo.',
      'La productividad sostenible requiere descanso.',
      'Haz una cosa a la vez, pero hazla bien.'
    ]
  };

  const baseContent = contentMap[category] || contentMap['Motivación'];
  
  // Mezclar el contenido para variedad
  const shuffled = [...baseContent].sort(() => Math.random() - 0.5);
  
  return shuffled;
}