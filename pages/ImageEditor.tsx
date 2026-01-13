
import React, { useState } from 'react';
import { editProfileImage } from '../services/gemini';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('Dê um aspecto cinematográfico, masculino e profissional a esta foto.');
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || isProcessing) return;
    setIsProcessing(true);
    
    try {
      const base64 = image.split(',')[1];
      const result = await editProfileImage(base64, prompt);
      setEditedImage(result);
    } catch (error) {
      console.error(error);
      alert('Falha ao editar imagem. Verifique seu comando.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">ALPHA <span className="gold-text">EDITOR</span></h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Use inteligência artificial para otimizar sua imagem de perfil. Transmita autoridade e seriedade instantaneamente.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Controls */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="gold-text">1.</span> Upload da Foto
              </h3>
              <div className="relative border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-amber-500 transition-colors">
                <input 
                  type="file" 
                  onChange={handleFileChange} 
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="text-gray-400">
                  <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="font-bold">Arraste ou clique para selecionar</p>
                  <p className="text-xs mt-2">JPG, PNG até 5MB</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="gold-text">2.</span> Comando de Edição
              </h3>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-amber-500 h-32 mb-6"
                placeholder="Ex: Adicione um fundo de escritório executivo e melhore o contraste."
              />
              <button 
                onClick={handleEdit}
                disabled={!image || isProcessing}
                className="w-full py-4 gold-bg text-black font-black rounded-xl hover:scale-105 transition-transform disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-black" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processando...
                  </>
                ) : 'APLICAR FILTRO ALPHA'}
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl min-h-[500px] flex flex-col">
              <h3 className="text-xl font-bold mb-6 flex items-center justify-between">
                <span>Visualização</span>
                {editedImage && <span className="text-xs gold-text font-black uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">Resultado IA</span>}
              </h3>
              
              <div className="flex-grow flex items-center justify-center bg-black/50 rounded-2xl overflow-hidden border border-white/5 relative">
                {editedImage ? (
                  <img src={editedImage} alt="Resultado" className="w-full h-full object-contain" />
                ) : image ? (
                  <img src={image} alt="Original" className="w-full h-full object-contain opacity-50" />
                ) : (
                  <div className="text-gray-700 font-black text-4xl opacity-20 uppercase tracking-tighter">PREVIEW</div>
                )}
                
                {!editedImage && image && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="bg-amber-500 text-black px-4 py-1 rounded-full text-xs font-bold animate-pulse">Aguardando edição...</p>
                  </div>
                )}
              </div>
              
              {editedImage && (
                <div className="mt-8 flex gap-4">
                  <a 
                    href={editedImage} 
                    download="perfil-alfa.png"
                    className="flex-grow py-3 border border-white/10 rounded-xl text-center font-bold hover:bg-white/5 transition-colors"
                  >
                    Download
                  </a>
                  <button 
                    onClick={() => setEditedImage(null)}
                    className="px-6 py-3 bg-red-500/10 text-red-500 rounded-xl font-bold hover:bg-red-500/20 transition-colors"
                  >
                    Reset
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
