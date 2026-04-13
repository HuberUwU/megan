import { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, FileText, BookOpen, FlaskConical, Calculator, Globe, Users, Laptop, Heart, MessageSquare, HardDrive, Scan, Plus, CheckCircle, Sparkles, Zap, Eye, Lock, User, LogOut, ArrowLeft, Calendar, Clock, Download, Trash2, Edit, Copy, ExternalLink, QrCode, Link2 } from 'lucide-react';
import QRCode from 'react-qr-code';

import { db } from './firebase';
import { ref, push, remove, onValue, query, orderByChild, equalTo } from 'firebase/database';

// Tipos
interface Materia {
  id: string;
  nombre: string;
  icono: React.ReactNode;
  color: string;
  colorBg: string;
  colorGlow: string;
}

interface Trabajo {
  id: string;
  nombre: string;
  fecha: string;
  estado: 'subido' | 'pendiente';
  enlace?: string;
}
const materias: Materia[] = [
  { id: 'ingles-iv', nombre: 'Inglés IV', icono: <BookOpen size={28} />, color: '#10B981', colorBg: 'from-emerald-500/20 to-teal-500/20', colorGlow: 'shadow-[0_0_30px_rgba(16,185,129,0.4)]' },
  { id: 'conciencia-historica', nombre: 'Conciencia Histórica I', icono: <Globe size={28} />, color: '#F59E0B', colorBg: 'from-amber-500/20 to-orange-500/20', colorGlow: 'shadow-[0_0_30px_rgba(245,158,11,0.4)]' },
  { id: 'reacciones-quimicas', nombre: 'Reacciones Químicas', icono: <FlaskConical size={28} />, color: '#8B5CF6', colorBg: 'from-violet-500/20 to-purple-500/20', colorGlow: 'shadow-[0_0_30px_rgba(139,92,246,0.4)]' },
  { id: 'ciencias-sociales', nombre: 'Ciencias Sociales III', icono: <Users size={28} />, color: '#EC4899', colorBg: 'from-pink-500/20 to-rose-500/20', colorGlow: 'shadow-[0_0_30px_rgba(236,72,153,0.4)]' },
  { id: 'matematicas', nombre: 'Temas Selectos de Matemáticas I', icono: <Calculator size={28} />, color: '#06B6D4', colorBg: 'from-cyan-500/20 to-sky-500/20', colorGlow: 'shadow-[0_0_30px_rgba(6,182,212,0.4)]' },
  { id: 'cultura-digital', nombre: 'Taller de Cultura Digital', icono: <Zap size={28} />, color: '#F97316', colorBg: 'from-orange-500/20 to-red-500/20', colorGlow: 'shadow-[0_0_30px_rgba(249,115,22,0.4)]' },
  { id: 'espacio-sociedad', nombre: 'Espacio y Sociedad', icono: <Globe size={28} />, color: '#14B8A6', colorBg: 'from-teal-500/20 to-emerald-500/20', colorGlow: 'shadow-[0_0_30px_rgba(20,184,166,0.4)]' },
  { id: 'pensamiento-literario', nombre: 'Pensamiento Literario', icono: <FileText size={28} />, color: '#A855F7', colorBg: 'from-purple-500/20 to-fuchsia-500/20', colorGlow: 'shadow-[0_0_30px_rgba(168,85,247,0.4)]' },
  { id: 'formacion-socioemocional', nombre: 'Formación Socioemocional IV', icono: <Heart size={28} />, color: '#EF4444', colorBg: 'from-red-500/20 to-pink-500/20', colorGlow: 'shadow-[0_0_30px_rgba(239,68,68,0.4)]' },
  { id: 'comunidades-virtuales', nombre: 'Comunidades Virtuales', icono: <MessageSquare size={28} />, color: '#3B82F6', colorBg: 'from-blue-500/20 to-indigo-500/20', colorGlow: 'shadow-[0_0_30px_rgba(59,130,246,0.4)]' },
  { id: 'mantenimiento-computo', nombre: 'Mantenimiento de Computo', icono: <HardDrive size={28} />, color: '#84CC16', colorBg: 'from-lime-500/20 to-green-500/20', colorGlow: 'shadow-[0_0_30px_rgba(132,204,22,0.4)]' },
];

// Los trabajos provienen de Firebase Firestore

// Componente de partículas flotantes
const FloatingParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 2,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 opacity-20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Componente de fondo animado
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19] via-[#16123a] to-[#0B0F19]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.15),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.15),_transparent_50%)]" />
      <FloatingParticles />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvc3ZnPg==')] opacity-30" />
    </div>
  );
};

// Modal de Trabajo Individual (Simula TaskVue/TaskSuccess de edutask)
const TrabajoQRModal = ({ trabajo, materia, onClose }: { trabajo: Trabajo, materia: Materia, onClose: () => void }) => {
  const [copied, setCopied] = useState(false);
  const link = trabajo.enlace || `https://estudiantes.digital/trabajos/${materia.id}/${trabajo.id}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        className="relative w-full max-w-lg bg-slate-900/95 border border-slate-700/50 rounded-3xl p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: `0 0 60px ${materia.color}30` }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
        >
          <X className="w-5 h-5 text-slate-400" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-block p-4 rounded-full bg-green-500/20 mb-4">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">{trabajo.nombre}</h3>
          <p className="text-slate-400 text-sm">Escanea este código QR para acceder rápidamente al archivo del trabajo.</p>
        </div>

        <div className="flex justify-center mb-6 p-6 bg-white rounded-2xl mx-auto w-fit">
          <QRCode
            value={link}
            size={180}
            style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
            viewBox={`0 0 256 256`}
            fgColor="#0f1c3f"
            bgColor="#ffffff"
            level="H"
          />
        </div>

        <div className="mb-6">
          <label className="block text-slate-400 text-sm font-semibold mb-2">Enlace Directo al Trabajo</label>
          <div className="flex bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden">
            <input 
              type="text" 
              readOnly 
              value={link} 
              className="px-4 py-3 bg-transparent text-white w-full focus:outline-none"
            />
            <button 
              onClick={copyToClipboard}
              className="px-4 py-3 bg-slate-700/50 hover:bg-slate-600/50 transition-colors text-white flex items-center justify-center min-w-[100px]"
            >
              {copied ? <span className="text-sm font-bold text-green-400">¡Copiado!</span> : <Copy className="w-5 h-5 text-slate-400" />}
            </button>
          </div>
        </div>

        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white flex justify-center items-center gap-2 transition-all"
        >
          <ExternalLink className="w-5 h-5" /> Acceder al Enlace
        </a>
      </motion.div>
    </motion.div>
  );
};

// Modal de códigos QR
const QRModal = ({ materia, onClose }: { materia: Materia; onClose: () => void }) => {
  const [trabajos, setTrabajos] = useState<Trabajo[]>([]);

  useEffect(() => {
    const q = query(ref(db, "trabajos"), orderByChild("materiaId"), equalTo(materia.id));
    const unsubscribe = onValue(q, (snapshot) => {
      const data: Trabajo[] = [];
      snapshot.forEach((childSnapshot) => {
        data.push({ id: childSnapshot.key as string, ...childSnapshot.val() } as Trabajo);
      });
      setTrabajos(data);
    });
    return () => unsubscribe();
  }, [materia.id]);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        className="relative w-full max-w-lg bg-slate-900/95 border border-slate-700/50 rounded-3xl p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: `0 0 60px ${materia.color}30` }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
        >
          <X className="w-5 h-5 text-slate-400" />
        </button>

        <div className="text-center mb-6">
          <div 
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: `${materia.color}20` }}
          >
            <div style={{ color: materia.color }}>{materia.icono}</div>
          </div>
          <h3 className="text-2xl font-bold text-white">{materia.nombre}</h3>
          <p className="text-slate-400 mt-1">Escanea para ver tu perfil en la materia</p>
        </div>

        <div className="flex justify-center mb-6 p-6 bg-white rounded-2xl mx-auto w-fit">
          <QRCode
            value={`https://estudiantes.digital/${materia.id}`}
            size={180}
            style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
            viewBox={`0 0 256 256`}
            fgColor="#0f1c3f"
            bgColor="#ffffff"
            level="H"
          />
        </div>

        <div className="space-y-3">
          <h4 className="text-white font-semibold flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Trabajos Subidos ({trabajos.length})
          </h4>
          {trabajos.length === 0 ? (
            <p className="text-slate-500 text-center py-4">No hay trabajos subidos aún</p>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
              {trabajos.map((trabajo) => (
                <div
                  key={trabajo.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-700/50"
                >
                  <span className="text-white text-sm truncate mr-4">{trabajo.nombre}</span>
                  <span className="text-slate-500 text-xs whitespace-nowrap">{trabajo.fecha}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// Modal de subir trabajo
const UploadModal = ({ materia, onClose }: { materia: Materia; onClose: () => void }) => {
  const [uploadType, setUploadType] = useState<'file' | 'link'>('link');
  const [nombre, setNombre] = useState('');
  const [enlace, setEnlace] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [finalLink, setFinalLink] = useState('');
  
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      if (!nombre) setNombre(e.dataTransfer.files[0].name.split('.')[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      if (!nombre) setNombre(e.target.files[0].name.split('.')[0]);
    }
  };

  const handleUpload = async () => {
    if (!nombre.trim()) return;
    if (uploadType === 'file' && !file) return;
    if (uploadType === 'link' && !enlace.trim()) return;

    setUploading(true);
    
    let simulatedLink = enlace;
    if (uploadType === 'file') {
      // Simular subida de archivo
      await new Promise(resolve => setTimeout(resolve, 2000));
      simulatedLink = `https://estudiantes.digital/trabajos/${materia.id}/nuevo-${Date.now()}`;
    }
    
    setFinalLink(simulatedLink);
    
    try {
      await push(ref(db, "trabajos"), {
        nombre: nombre.trim(),
        materiaId: materia.id,
        estado: "subido",
        fecha: new Date().toISOString().split("T")[0],
        enlace: simulatedLink
      });
      setUploaded(true);
    } catch (error) {
      console.error("Error al subir el trabajo:", error);
    } finally {
      setUploading(false);
    }
  };
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(finalLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        className="relative w-full max-w-md bg-slate-900/95 border border-slate-700/50 rounded-3xl p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
        >
          <X className="w-5 h-5 text-slate-400" />
        </button>

        <div className="text-center mb-6">
          <div 
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: `${materia.color}20` }}
          >
            <div style={{ color: materia.color }}>{materia.icono}</div>
          </div>
          <h3 className="text-2xl font-bold text-white">Subir Trabajo</h3>
          <p className="text-slate-400 mt-1">{materia.nombre}</p>
        </div>

        {uploaded ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center py-4"
          >
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <p className="text-white text-lg font-bold">¡Subida Exitosa!</p>
            <p className="text-slate-400 text-sm mb-6">Tu trabajo "{nombre}" ha sido registrado con éxito. Escanea para acceder al enlace.</p>
            
            <div className="flex justify-center mb-6 p-4 bg-white rounded-2xl mx-auto w-fit">
              <QRCode
                value={finalLink}
                size={140}
                style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                viewBox={`0 0 256 256`}
                fgColor="#0f1c3f"
                bgColor="#ffffff"
                level="H"
              />
            </div>
            
            <div className="mb-6 text-left">
              <label className="block text-slate-400 text-sm font-semibold mb-2">Enlace Directo</label>
              <div className="flex bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden">
                <input 
                  type="text" 
                  readOnly 
                  value={finalLink} 
                  className="px-3 py-2 bg-transparent text-white w-full text-sm focus:outline-none"
                />
                <button 
                  onClick={copyToClipboard}
                  className="px-3 py-2 bg-slate-700/50 hover:bg-slate-600/50 transition-colors text-white"
                >
                  {copied ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                </button>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-800 text-white font-semibold hover:bg-slate-700 transition-colors"
            >
              Cerrar y ver trabajos
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 text-sm mb-2">Nombre del Trabajo *</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Ensayo Tema 1"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
            
            <div className="flex bg-slate-800/50 p-1 rounded-xl">
              <button
                onClick={() => setUploadType('link')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${uploadType === 'link' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Usar Enlace
              </button>
              <button
                onClick={() => setUploadType('file')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${uploadType === 'file' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Subir Archivo
              </button>
            </div>

            {uploadType === 'link' ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="pt-2">
                <label className="block text-slate-400 text-sm mb-2">Enlace del Trabajo (Drive, OneDrive, etc.) *</label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="url"
                    value={enlace}
                    onChange={(e) => setEnlace(e.target.value)}
                    placeholder="https://..."
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="pt-2">
                <div
                  className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                    dragActive 
                      ? 'border-cyan-400 bg-cyan-400/10' 
                      : 'border-slate-600 hover:border-slate-500'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => inputRef.current?.click()}
                >
                  <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    onChange={handleChange}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                  {file ? (
                    <div className="space-y-2">
                      <FileText className="w-12 h-12 text-cyan-400 mx-auto" />
                      <p className="text-white font-medium">{file.name}</p>
                      <p className="text-slate-500 text-sm">{(file.size / 1024).toFixed(1)} KB</p>
                    </div>
                  ) : (
                    <div className="space-y-2 cursor-pointer">
                      <Upload className="w-12 h-12 text-slate-500 mx-auto" />
                      <p className="text-white font-medium">Arrastra tu archivo aquí</p>
                      <p className="text-slate-500 text-sm">o haz clic para seleccionar</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            <button
              onClick={handleUpload}
              disabled={uploading || !nombre.trim() || (uploadType === 'file' && !file) || (uploadType === 'link' && !enlace.trim())}
              className={`w-full mt-6 py-4 rounded-xl font-semibold transition-all ${
                (!uploading && nombre.trim() && ((uploadType === 'file' && file) || (uploadType === 'link' && enlace.trim())))
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {uploading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Procesando...
                </span>
              ) : (
                'Registrar Trabajo'
              )}
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

// Tarjeta de materia con QR
const MateriaCard = ({ materia }: { materia: Materia }) => {
  const navigate = useNavigate();
  // const trabajosCount = trabajosIniciales[materia.id]?.length || 0; // Usado internamente si es necesario

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className={`relative group cursor-pointer`}
      onClick={() => navigate(`/materia/${materia.id}`)}
    >
      <div 
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${materia.colorBg} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} 
      />
      <div className={`relative bg-[#111625]/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 transition-all duration-300 group-hover:border-slate-700`}>
        <div className="flex items-start justify-between mb-8">
          <div 
            className="p-3 rounded-2xl"
            style={{ backgroundColor: `${materia.color}15` }}
          >
            <div style={{ color: materia.color }}>{materia.icono}</div>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); /* abrir modal upload? */ }}
            className="p-2 rounded-xl bg-slate-800/40 hover:bg-slate-700/60 transition-colors"
          >
            <Plus className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        
        <h3 className="text-white font-bold text-lg mb-6 line-clamp-2">{materia.nombre}</h3>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
          <span className="text-slate-400 text-sm flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Trabajos
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1 group-hover:text-cyan-400 transition-colors">
            <Eye className="w-3.5 h-3.5" />
            Ver más
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// Página de materia individual
const SubjectPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const materia = materias.find(m => m.id === id);
  
  const [trabajos, setTrabajos] = useState<Trabajo[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedTrabajoQR, setSelectedTrabajoQR] = useState<Trabajo | null>(null);

  useEffect(() => {
    if (!materia) return;
    const q = query(ref(db, "trabajos"), orderByChild("materiaId"), equalTo(materia.id));
    const unsubscribe = onValue(q, (snapshot) => {
      let data: Trabajo[] = [];
      snapshot.forEach((childSnapshot) => {
        data.push({ id: childSnapshot.key as string, ...childSnapshot.val() } as Trabajo);
      });
      data.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
      setTrabajos(data);
    });
    return () => unsubscribe();
  }, [materia]);

  if (!materia) {
    return (
      <div className="min-h-screen relative">
        <AnimatedBackground />
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Materia no encontrada</h2>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-cyan-500 text-white rounded-xl hover:bg-cyan-400 transition-colors"
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Secciones de drag and drop han sido reemplazadas por UploadModal.

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="py-6 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Volver al inicio
              </button>
            </div>
          </div>
        </header>

        {/* Materia Header */}
        <main className="px-4 pb-16">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#111625]/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 mb-8"
              style={{ boxShadow: `0 0 40px ${materia.color}20` }}
            >
              <div className="flex items-start gap-6">
                <div 
                  className="p-4 rounded-2xl"
                  style={{ backgroundColor: `${materia.color}20` }}
                >
                  <div style={{ color: materia.color }}>{materia.icono}</div>
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-white mb-2">{materia.nombre}</h1>
                  <p className="text-slate-400">
                    {trabajos.length} trabajo{trabajos.length !== 1 ? 's' : ''} subido{trabajos.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="hidden sm:block p-4 bg-white rounded-2xl">
                  <QRCode
                    value={`https://estudiantes.digital/${materia.id}`}
                    size={100}
                    style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                    viewBox={`0 0 256 256`}
                    fgColor="#1e293b"
                  />
                </div>
              </div>
            </motion.div>

            {/* Sección de subir trabajo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#111625]/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Registrar Nuevo Trabajo</h2>
                <p className="text-slate-400 text-sm">Sube tu archivo o ingresa el enlace de tu documento externo.</p>
              </div>
              <button
                onClick={() => setShowUploadModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/20 whitespace-nowrap flex items-center gap-2"
              >
                <Plus className="w-5 h-5" /> Subir o Enlazar Trabajo
              </button>
            </motion.div>

            {/* Lista de trabajos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#111625]/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6"
            >
              <h2 className="text-xl font-bold text-white mb-6">Mis Trabajos</h2>
              {trabajos.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-500">No hay trabajos subidos aún</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {trabajos.map((trabajo, index) => (
                    <motion.div
                      key={trabajo.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-slate-600/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg shrink-0 ${trabajo.estado === 'subido' ? 'bg-green-500/20' : 'bg-yellow-500/20'}`}>
                          <FileText className={`w-5 h-5 ${trabajo.estado === 'subido' ? 'text-green-500' : 'text-yellow-500'}`} />
                        </div>
                        <div>
                          <p className="text-white font-medium">{trabajo.nombre}</p>
                          <p className="text-slate-500 text-sm flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {trabajo.fecha}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        <button 
                          onClick={() => setSelectedTrabajoQR(trabajo)}
                          className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors group"
                          title="Ver Código QR del trabajo"
                        >
                          <QrCode className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors" title="Descargar">
                          <Download className="w-5 h-5 text-slate-400" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors" title="Editar">
                          <Edit className="w-5 h-5 text-slate-400" />
                        </button>
                        <button onClick={async () => await remove(ref(db, `trabajos/${trabajo.id}`))} className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors group" title="Eliminar">
                          <Trash2 className="w-5 h-5 text-slate-400 group-hover:text-red-400 transition-colors" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
          
          <AnimatePresence>
            {selectedTrabajoQR && (
              <TrabajoQRModal 
                trabajo={selectedTrabajoQR} 
                materia={materia} 
                onClose={() => setSelectedTrabajoQR(null)} 
              />
            )}
            {showUploadModal && (
              <UploadModal 
                materia={materia} 
                onClose={() => setShowUploadModal(false)} 
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

// Título animado
const AnimatedTitle = () => {
  const titleText = "Creatividad Digital";
  
  return (
    <h1 className="text-5xl md:text-6xl font-extrabold text-center tracking-tight mb-4">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-block"
      >
        <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          {titleText}
        </span>
      </motion.span>
    </h1>
  );
};

// Componente de formulario de login
const LoginForm = ({ onLogin }: { onLogin: (name: string) => void }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    setIsLoading(true);
    // Simular login
    await new Promise(resolve => setTimeout(resolve, 1000));
    onLogin(name);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-slate-400 text-sm mb-2">Nombre de usuario</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ingresa tu nombre"
            className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-slate-400 text-sm mb-2">Correo electrónico</label>
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!name.trim() || isLoading}
        className={`w-full py-4 rounded-xl font-semibold transition-all ${
          name.trim()
            ? 'bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white'
            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            />
            Iniciando sesión...
          </span>
        ) : (
          'Iniciar Sesión'
        )}
      </button>

      <p className="text-center text-slate-500 text-sm">
        ¿No tienes cuenta? <span className="text-cyan-400 cursor-pointer hover:underline">Regístrate</span>
      </p>
    </form>
  );
};

// App principal
function App() {
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null);
  const [showQR, setShowQR] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const handleViewQR = (materia: Materia) => {
    setSelectedMateria(materia);
    setShowQR(true);
  };

  const handleUpload = (materia: Materia) => {
    setSelectedMateria(materia);
    setShowUpload(true);
  };

  const closeModal = () => {
    setShowQR(false);
    setShowUpload(false);
    setTimeout(() => setSelectedMateria(null), 300);
  };

  // Mostrar las rutas directamente (sin login)
  return (
    <Routes>
      {/* Página principal */}
      <Route
        path="/"
        element={
          <div className="min-h-screen relative">
            <AnimatedBackground />
            
            <div className="relative z-10 min-h-screen">
              {/* Header */}
              <header className="py-12 px-4 relative">
                {/* User Info */}
                <div className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center gap-3 bg-[#171A27]/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-700/50 shadow-lg cursor-pointer hover:bg-[#1A1E2D] transition-colors">
                  <User className="w-4 h-4 text-cyan-400" />
                  <span className="text-white text-sm font-semibold">Test User</span>
                  <LogOut className="w-4 h-4 text-slate-400 ml-1 hover:text-white" />
                </div>

                <div className="max-w-7xl mx-auto pt-8">
                  <AnimatedTitle />
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center text-slate-400 text-lg"
                  >
                    Gestiona todos tus trabajos escolares de forma creativa
                  </motion.p>
                </div>
              </header>

              {/* Stats */}
              <section className="px-4 mb-10">
                <div className="max-w-7xl mx-auto">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-wrap justify-center gap-6"
                  >
                    {[
                      { label: 'Materias', value: 11, icon: <BookOpen className="w-6 h-6" />, color: 'bg-blue-500' },
                      { label: 'Trabajos', value: 3, icon: <FileText className="w-6 h-6" />, color: 'bg-pink-500' },
                    ].map((stat, i) => (
                      <div
                        key={stat.label}
                        className="flex items-center gap-4 px-6 py-4 bg-[#141824]/90 backdrop-blur-xl rounded-2xl min-w-[200px]"
                      >
                        <div className={`p-3 rounded-2xl ${stat.color}`}>
                          <span className="text-white">{stat.icon}</span>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-white leading-none mb-1">{stat.value}</p>
                          <p className="text-slate-400 text-sm">{stat.label}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </section>

              {/* Grid de materias */}
              <main className="px-4 pb-16">
                <div className="max-w-7xl mx-auto">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  >
                    {materias.map((materia, index) => (
                      <motion.div
                        key={materia.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <MateriaCard
                          materia={materia}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </main>

              {/* Footer removido por solicitud del usuario */}
            </div>

            {/* Modales */}
            <AnimatePresence>
              {showQR && selectedMateria && (
                <QRModal materia={selectedMateria} onClose={closeModal} />
              )}
              {showUpload && selectedMateria && (
                <UploadModal materia={selectedMateria} onClose={closeModal} />
              )}
            </AnimatePresence>
          </div>
        }
      />

      {/* Página de materia individual */}
      <Route
        path="/materia/:id"
        element={
          <SubjectPage />
        }
      />
    </Routes>
  );
}

export default App;
