'use client'

import { useState, useEffect } from 'react'
import ClientOnly from './ClientOnly'

interface AppStats {
  totalApps: number
  estimatedRevenue: number
  inProgress: number
  published: number
}

interface App {
  id: string
  name: string
  category: string
  status: 'generated' | 'building' | 'published'
  createdAt: string
  color: string
}

export default function Dashboard() {
  const [stats, setStats] = useState<AppStats>({
    totalApps: 0,
    estimatedRevenue: 0,
    inProgress: 0,
    published: 0
  })
  const [apps, setApps] = useState<App[]>([])

  useEffect(() => {
    // Cargar estadísticas y apps desde localStorage
    const savedApps = localStorage.getItem('generatedApps')
    if (savedApps) {
      const parsedApps = JSON.parse(savedApps)
      setApps(parsedApps)
      
      const totalApps = parsedApps.length
      const published = parsedApps.filter((app: App) => app.status === 'published').length
      const inProgress = parsedApps.filter((app: App) => app.status === 'building').length
      const estimatedRevenue = published * 3.5 // $3.5 promedio por app publicada
      
      setStats({
        totalApps,
        estimatedRevenue,
        inProgress,
        published
      })
    }
  }, [])

  const generateBulkApps = async () => {
    const categories = ['Motivación', 'Frases', 'Fitness', 'Recetas', 'Productividad']
    const colors = ['#6C63FF', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4']
    
    const newApps: App[] = []
    
    for (let i = 0; i < 10; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)]
      const color = colors[Math.floor(Math.random() * colors.length)]
      const name = `${category} App ${Date.now() + i}`
      
      const app: App = {
        id: `app_${Date.now()}_${i}`,
        name,
        category,
        status: 'generated',
        createdAt: new Date().toISOString(),
        color
      }
      
      newApps.push(app)
      
      // Llamar a la API para generar la app
      await fetch('/api/create-app', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: app.name,
          category: app.category,
          color: app.color,
          id: app.id
        })
      })
    }
    
    const updatedApps = [...apps, ...newApps]
    setApps(updatedApps)
    localStorage.setItem('generatedApps', JSON.stringify(updatedApps))
    
    // Actualizar stats
    setStats(prev => ({
      ...prev,
      totalApps: prev.totalApps + 10,
      inProgress: prev.inProgress + 10
    }))
  }

  const buildApp = async (appId: string) => {
    try {
      const response = await fetch('/api/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appId })
      })
      
      if (response.ok) {
        // Actualizar estado de la app
        const updatedApps = apps.map(app => 
          app.id === appId ? { ...app, status: 'building' as const } : app
        )
        setApps(updatedApps)
        localStorage.setItem('generatedApps', JSON.stringify(updatedApps))
        
        alert(`🔨 Build iniciado para la app ${appId}`)
      }
    } catch (error) {
      console.error('Error building app:', error)
      alert('Error iniciando el build')
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-primary/10 rounded-lg">
              <span className="text-2xl">📱</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Apps Creadas</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalApps}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-success/10 rounded-lg">
              <span className="text-2xl">💰</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Ingresos Estimados</p>
              <p className="text-2xl font-bold text-gray-900">${stats.estimatedRevenue}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <span className="text-2xl">⚙️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">En Proceso</p>
              <p className="text-2xl font-bold text-gray-900">{stats.inProgress}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <span className="text-2xl">🚀</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Publicadas</p>
              <p className="text-2xl font-bold text-gray-900">{stats.published}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Generation */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">🔥 Generación Masiva</h2>
          <button
            onClick={generateBulkApps}
            className="bg-gradient-to-r from-primary to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all"
          >
            Generar 10 Apps Automáticamente
          </button>
        </div>
        <p className="text-gray-600">
          Genera múltiples apps con contenido automático, colores únicos y categorías variadas.
        </p>
      </div>

      {/* Apps List */}
      <ClientOnly fallback={
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Apps Generadas</h2>
          </div>
          <div className="p-6">
            <div className="text-center py-8">
              <span className="text-6xl mb-4 block">📱</span>
              <p className="text-gray-500">Cargando apps...</p>
            </div>
          </div>
        </div>
      }>
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Apps Generadas</h2>
          </div>
          <div className="p-6">
            {apps.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-6xl mb-4 block">📱</span>
                <p className="text-gray-500">No hay apps generadas aún</p>
                <p className="text-sm text-gray-400">Crea tu primera app o genera en lote</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {apps.map((app) => (
                  <div key={app.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-2">
                      <div 
                        className="w-4 h-4 rounded-full mr-2"
                        style={{ backgroundColor: app.color }}
                      ></div>
                      <h3 className="font-medium text-gray-900 truncate flex-1">{app.name}</h3>
                      <button
                        onClick={() => buildApp(app.id)}
                        className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs hover:bg-blue-200"
                      >
                        🔨 Build
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{app.category}</p>
                    <div className="flex justify-between items-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        app.status === 'published' ? 'bg-green-100 text-green-800' :
                        app.status === 'building' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {app.status === 'published' ? 'Publicada' :
                         app.status === 'building' ? 'Construyendo' : 'Generada'}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </ClientOnly>
    </div>
  )
}