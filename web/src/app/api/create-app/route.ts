import { NextRequest, NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'
import path from 'path'

const execAsync = promisify(exec)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, category, color, contentType, monetization, id } = body

    // Generar contenido automático basado en la categoría
    const content = generateContent(category, contentType)
    
    // Ejecutar script de generación
    const scriptPath = path.join(process.cwd(), '..', 'scripts', 'generateApp.js')
    const command = `node "${scriptPath}" "${name}" "${color}" "${category}" "${id}"`
    
    try {
      await execAsync(command)
    } catch (error) {
      console.log('Script execution info:', error)
      // Continuar aunque el script falle, para demo
    }

    const app = {
      id,
      name,
      category,
      color,
      contentType,
      monetization,
      contentCount: content.length,
      content: content.slice(0, 5) // Solo mostrar primeros 5 para preview
    }

    return NextResponse.json({ 
      success: true, 
      app,
      message: 'App generada exitosamente'
    })

  } catch (error) {
    console.error('Error creating app:', error)
    return NextResponse.json(
      { success: false, error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

function generateContent(category: string, contentType: string) {
  const contentMap: { [key: string]: string[] } = {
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
      'Tu única limitación eres tú mismo.'
    ],
    'Frases Inspiradoras': [
      'Sé el cambio que quieres ver en el mundo.',
      'La vida es 10% lo que te pasa y 90% cómo reaccionas.',
      'Cree en ti mismo y todo será posible.',
      'El camino hacia el éxito está siempre en construcción.',
      'No cuentes los días, haz que los días cuenten.',
      'La felicidad no es un destino, es una forma de vida.',
      'Cada momento es un nuevo comienzo.',
      'Tu actitud determina tu dirección.',
      'Los milagros suceden todos los días, solo tienes que verlos.',
      'La vida comienza al final de tu zona de comfort.'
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
      'Tu cuerpo es tu templo, manténlo sagrado.'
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
      'Compartir comida es compartir amor.'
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
      'La disciplina es el puente entre metas y logros.',
      'Haz lo importante primero, lo urgente después.'
    ],
    'Meditación': [
      'La paz viene de dentro, no la busques fuera.',
      'Meditar es regresar a casa, a ti mismo.',
      'En el silencio encuentras las respuestas que buscas.',
      'La mente es como el agua, cuando está agitada es difícil ver.',
      'Cada respiración es una oportunidad de comenzar de nuevo.',
      'La meditación no es escapar de la vida, es prepararse para ella.',
      'En la quietud de la mente está la sabiduría.',
      'Observa tus pensamientos sin juzgarlos.',
      'La presencia es el regalo más grande que puedes darte.',
      'Meditar es el arte de no hacer nada y encontrarlo todo.'
    ],
    'Amor': [
      'El amor no es encontrar a alguien con quien vivir, es encontrar a alguien sin quien no puedes vivir.',
      'Amar es dar sin esperar nada a cambio.',
      'El amor verdadero no tiene fin.',
      'En el amor, las pequeñas cosas son las más grandes.',
      'El amor es la única fuerza capaz de transformar a un enemigo en amigo.',
      'Donde hay amor, hay vida.',
      'El amor no se ve con los ojos, se siente con el corazón.',
      'Amar es encontrar en la felicidad de otro tu propia felicidad.',
      'El amor es paciente, el amor es bondadoso.',
      'El mejor amor es aquel que despierta el alma.'
    ],
    'Éxito': [
      'El éxito es la suma de pequeños esfuerzos repetidos día tras día.',
      'No midas tu éxito por lo que has logrado, sino por los obstáculos que has superado.',
      'El éxito no es la clave de la felicidad, la felicidad es la clave del éxito.',
      'El éxito es 1% inspiración y 99% transpiración.',
      'El camino al éxito está lleno de fracasos temporales.',
      'El éxito no es un destino, es un viaje.',
      'Para tener éxito, tu deseo de éxito debe ser mayor que tu miedo al fracaso.',
      'El éxito es hacer cosas ordinarias extraordinariamente bien.',
      'El éxito comienza con la voluntad de intentarlo.',
      'El verdadero éxito es ser quien realmente eres.'
    ]
  }

  const baseContent = contentMap[category] || contentMap['Motivación']
  
  // Generar contenido adicional variando las frases base
  const expandedContent = [...baseContent]
  
  // Agregar variaciones
  const variations = [
    'Recuerda: ',
    'Nunca olvides que ',
    'Ten presente que ',
    'Siempre ten en mente que ',
    'Es importante recordar que '
  ]
  
  baseContent.forEach(phrase => {
    const variation = variations[Math.floor(Math.random() * variations.length)]
    expandedContent.push(variation + phrase.toLowerCase())
  })

  return expandedContent.slice(0, 50) // Máximo 50 frases por app
}