import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  try {
    const generatedAppsDir = path.join(process.cwd(), '..', 'generatedApps')
    
    if (!fs.existsSync(generatedAppsDir)) {
      return NextResponse.json({ apps: [] })
    }
    
    const appDirs = fs.readdirSync(generatedAppsDir)
    const apps = []
    
    for (const appId of appDirs) {
      const appDir = path.join(generatedAppsDir, appId)
      const configPath = path.join(appDir, 'config', 'app.json')
      
      if (fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'))
        const stats = fs.statSync(appDir)
        
        apps.push({
          id: appId,
          name: config.name,
          category: config.category,
          color: config.primary,
          createdAt: stats.birthtime.toISOString(),
          status: 'generated' // TODO: Implementar estados reales
        })
      }
    }
    
    return NextResponse.json({ apps })
    
  } catch (error) {
    console.error('Error fetching apps:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const appId = searchParams.get('id')
    
    if (!appId) {
      return NextResponse.json(
        { error: 'ID de app requerido' },
        { status: 400 }
      )
    }
    
    const appDir = path.join(process.cwd(), '..', 'generatedApps', appId)
    
    if (fs.existsSync(appDir)) {
      fs.rmSync(appDir, { recursive: true, force: true })
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json(
        { error: 'App no encontrada' },
        { status: 404 }
      )
    }
    
  } catch (error) {
    console.error('Error deleting app:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}