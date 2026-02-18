"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from './lib/supabase' // Asegúrate de que la ruta sea correcta
import { Github, Mail, Lock, Sparkles } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  // Función para Registro Manual
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) alert(error.message)
    else alert('¡Revisa tu correo para confirmar el registro!')
    setLoading(false)
  }

  // Función para Login con GitHub
  const loginWithGithub = () => {
    supabase.auth.signInWithOAuth({ 
      provider: 'github',
      options: { redirectTo: 'http://localhost:3000' }
    })
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#020617] overflow-hidden relative">
      {/* Fondo Animado de Luces */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -top-48 -left-24 animate-pulse" />
      <div className="absolute w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -bottom-48 -right-24 animate-pulse" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 p-10 bg-white/[0.03] backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-2xl w-full max-w-md mx-4"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-purple-500/20"
          >
            <Sparkles className="text-white w-8 h-8" />
          </motion.div>
          <h2 className="text-4xl font-bold text-white tracking-tight">Bienvenido</h2>
          <p className="text-gray-400 mt-2">Login funcional</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-5">
          <div className="group relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors w-5 h-5" />
            <input 
              required
              type="email" 
              placeholder="Correo electrónico" 
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:ring-2 focus:ring-purple-500/50 outline-none transition-all placeholder:text-gray-600"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="group relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors w-5 h-5" />
            <input 
              required
              type="password" 
              placeholder="Contraseña" 
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:ring-2 focus:ring-purple-500/50 outline-none transition-all placeholder:text-gray-600"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:scale-[1.02] text-white font-bold py-4 rounded-2xl shadow-xl shadow-purple-500/20 transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Procesando...' : 'Crear Cuenta'}
          </button>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-[#0b0f1a] px-4 text-gray-500 tracking-widest">Otros ingresos</span></div>
        </div>

        <button 
          onClick={loginWithGithub}
          className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl border border-white/10 transition-all group"
        >
          <Github className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          <span className="font-medium">Ingresar con GitHub</span>
        </button>
      </motion.div>
    </main>
  )
}