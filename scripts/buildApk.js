const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Script para automatizar la construcción de APKs
async function buildApk(appId) {
  const appDir = path.join(__dirname, '..', 'generatedApps', appId);
  
  if (!fs.existsSync(appDir)) {
    console.error(`❌ App ${appId} no encontrada`);
    return false;
  }

  console.log(`🔨 Construyendo APK para: ${appId}`);
  
  try {
    // Instalar dependencias
    console.log('📦 Instalando dependencias...');
    await execCommand('npm install', appDir);
    
    // Construir APK con Expo
    console.log('🚀 Generando APK...');
    await execCommand('npx expo build:android --type apk', appDir);
    
    console.log(`✅ APK generado exitosamente para ${appId}`);
    return true;
    
  } catch (error) {
    console.error(`❌ Error construyendo APK: ${error.message}`);
    return false;
  }
}

function execCommand(command, cwd) {
  return new Promise((resolve, reject) => {
    exec(command, { cwd }, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        console.log(stdout);
        resolve(stdout);
      }
    });
  });
}

// Construir todas las apps pendientes
async function buildAllPendingApps() {
  const generatedDir = path.join(__dirname, '..', 'generatedApps');
  
  if (!fs.existsSync(generatedDir)) {
    console.log('📁 No hay apps generadas aún');
    return;
  }
  
  const apps = fs.readdirSync(generatedDir);
  console.log(`🔍 Encontradas ${apps.length} apps para construir`);
  
  for (const appId of apps) {
    await buildApk(appId);
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  const appId = process.argv[2];
  
  if (appId) {
    buildApk(appId);
  } else {
    buildAllPendingApps();
  }
}

module.exports = { buildApk, buildAllPendingApps };