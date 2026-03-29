const fs = require('fs');
const path = require('path');

// Script para automatizar la publicación en Google Play Store
// Requiere configuración de Fastlane y credenciales de Google Play Console

class PlayStorePublisher {
  constructor() {
    this.appsDir = path.join(__dirname, '..', 'generatedApps');
    this.buildsDir = path.join(__dirname, '..', 'builds');
  }

  async publishApp(appId) {
    console.log(`🚀 Iniciando publicación de ${appId} en Play Store`);
    
    try {
      // 1. Verificar que existe el APK
      const apkPath = path.join(this.buildsDir, `${appId}.apk`);
      if (!fs.existsSync(apkPath)) {
        throw new Error(`APK no encontrado: ${apkPath}`);
      }

      // 2. Leer configuración de la app
      const configPath = path.join(this.appsDir, appId, 'config', 'app.json');
      const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

      // 3. Generar metadatos para Play Store
      const metadata = this.generatePlayStoreMetadata(config);
      
      // 4. Crear estructura de Fastlane
      await this.setupFastlane(appId, metadata);
      
      // 5. Ejecutar publicación (simulado)
      console.log('📋 Metadatos generados:');
      console.log(`   Título: ${metadata.title}`);
      console.log(`   Descripción: ${metadata.shortDescription}`);
      console.log(`   Categoría: ${metadata.category}`);
      console.log(`   Keywords: ${metadata.keywords.join(', ')}`);
      
      // En producción aquí iría:
      // await this.executeFastlane(appId);
      
      console.log(`✅ App ${appId} lista para publicación`);
      return true;
      
    } catch (error) {
      console.error(`❌ Error publicando ${appId}:`, error.message);
      return false;
    }
  }

  generatePlayStoreMetadata(config) {
    const categoryMap = {
      'Motivación': 'LIFESTYLE',
      'Frases Inspiradoras': 'LIFESTYLE', 
      'Fitness': 'HEALTH_AND_FITNESS',
      'Recetas': 'FOOD_AND_DRINK',
      'Productividad': 'PRODUCTIVITY',
      'Meditación': 'HEALTH_AND_FITNESS',
      'Amor': 'LIFESTYLE',
      'Éxito': 'BUSINESS'
    };

    const keywordMap = {
      'Motivación': ['motivación', 'inspiración', 'frases', 'positivo', 'éxito'],
      'Fitness': ['fitness', 'ejercicio', 'salud', 'entrenamiento', 'gym'],
      'Recetas': ['recetas', 'cocina', 'comida', 'chef', 'gastronomía'],
      'Productividad': ['productividad', 'organización', 'tiempo', 'eficiencia', 'trabajo']
    };

    return {
      title: config.name,
      shortDescription: `${config.description} - Contenido inspirador diario`,
      fullDescription: this.generateFullDescription(config),
      category: categoryMap[config.category] || 'LIFESTYLE',
      keywords: keywordMap[config.category] || ['inspiración', 'frases', 'motivación'],
      contentRating: 'EVERYONE',
      price: 'free'
    };
  }

  generateFullDescription(config) {
    return `
🌟 ${config.name} - Tu dosis diaria de inspiración

Descubre una colección cuidadosamente seleccionada de ${config.category.toLowerCase()} que transformará tu día a día.

✨ CARACTERÍSTICAS:
• Contenido inspirador actualizado
• Interfaz moderna y fácil de usar  
• Comparte tus frases favoritas
• Sin conexión a internet requerida
• Completamente gratis

🎯 PERFECTO PARA:
• Comenzar el día con energía positiva
• Encontrar motivación en momentos difíciles
• Compartir inspiración con amigos y familia
• Reflexionar y crecer personalmente

📱 FÁCIL DE USAR:
Simplemente abre la app y desliza para descubrir nuevo contenido inspirador cada día.

💝 GRATIS Y SIN ANUNCIOS MOLESTOS:
Disfruta de todo el contenido sin interrupciones.

Descarga ahora y comienza tu viaje hacia una mentalidad más positiva y motivada.

#${config.category} #Inspiración #Motivación #FrasesPositivas #Bienestar
    `.trim();
  }

  async setupFastlane(appId, metadata) {
    const fastlaneDir = path.join(this.appsDir, appId, 'fastlane');
    
    if (!fs.existsSync(fastlaneDir)) {
      fs.mkdirSync(fastlaneDir, { recursive: true });
    }

    // Generar Fastfile
    const fastfile = `
default_platform(:android)

platform :android do
  desc "Deploy to Google Play Store"
  lane :deploy do
    upload_to_play_store(
      track: 'internal',
      apk: '../../../builds/${appId}.apk',
      metadata_path: './metadata'
    )
  end
end
    `.trim();

    fs.writeFileSync(path.join(fastlaneDir, 'Fastfile'), fastfile);

    // Generar metadatos
    const metadataDir = path.join(fastlaneDir, 'metadata', 'android', 'es-ES');
    fs.mkdirSync(metadataDir, { recursive: true });

    fs.writeFileSync(
      path.join(metadataDir, 'title.txt'), 
      metadata.title
    );
    
    fs.writeFileSync(
      path.join(metadataDir, 'short_description.txt'), 
      metadata.shortDescription
    );
    
    fs.writeFileSync(
      path.join(metadataDir, 'full_description.txt'), 
      metadata.fullDescription
    );

    console.log(`📁 Estructura Fastlane creada para ${appId}`);
  }

  async publishAllReadyApps() {
    const buildsDir = this.buildsDir;
    
    if (!fs.existsSync(buildsDir)) {
      console.log('📁 No hay builds disponibles');
      return;
    }
    
    const apkFiles = fs.readdirSync(buildsDir).filter(f => f.endsWith('.apk'));
    console.log(`🔍 Encontrados ${apkFiles.length} APKs para publicar`);
    
    for (const apkFile of apkFiles) {
      const appId = path.basename(apkFile, '.apk');
      await this.publishApp(appId);
    }
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  const publisher = new PlayStorePublisher();
  const appId = process.argv[2];
  
  if (appId) {
    publisher.publishApp(appId);
  } else {
    publisher.publishAllReadyApps();
  }
}

module.exports = PlayStorePublisher;