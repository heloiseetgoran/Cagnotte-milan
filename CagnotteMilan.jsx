import React, { useState } from 'react';
import { Heart, Edit2, Plus, X } from 'lucide-react';

export default function CagnotteMilan() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [collected, setCollected] = useState(385);
  
  const [data, setData] = useState({
    targetAmount: 1000,
    babyName: 'Milan',
    parentNames: 'Goran & Heloïse',
    dueDate: '5 juillet 2026',
    photoUrl: '',
    description: 'Nous sommes heureux d\'annoncer l\'arrivée prochaine de notre petit Milan ! En cette belle occasion, nous accumulons des fonds pour préparer sa chambre et lui offrir les essentiels dont il aura besoin. Votre générosité nous permettra de créer un espace douillet et bienveillant pour l\'accueillir.',
    messages: [
      { name: 'Grand-mère Jacqueline', text: 'Bienvenue petit Milan ! On vous souhaite beaucoup de bonheur 💙' },
      { name: 'Tante Sophie', text: 'Si heureux pour vous ! On attend impatiemment de le rencontrer 🎉' },
      { name: 'Oncle Marc & famille', text: 'Quelle belle nouvelle ! Nous participons avec joie 💝' }
    ]
  });

  const [editForm, setEditForm] = useState(data);
  const [newMessage, setNewMessage] = useState({ name: '', text: '' });

  const handleSave = () => {
    setData(editForm);
    setIsEditMode(false);
  };

  const handleAddMessage = () => {
    if (newMessage.name && newMessage.text) {
      setEditForm({
        ...editForm,
        messages: [...editForm.messages, newMessage]
      });
      setNewMessage({ name: '', text: '' });
    }
  };

  const handleDeleteMessage = (index) => {
    setEditForm({
      ...editForm,
      messages: editForm.messages.filter((_, i) => i !== index)
    });
  };

  const percentage = (collected / data.targetAmount) * 100;

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #fdf4f0 0%, #fef7f2 100%)' }}>
      {/* Header Edit Button */}
      <div className="flex justify-end p-6">
        <button
          onClick={() => setIsEditMode(!isEditMode)}
          className="flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ backgroundColor: '#d4a574', color: 'white' }}
        >
          <Edit2 size={18} />
          {isEditMode ? 'Terminer' : 'Modifier'}
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-12">
        {isEditMode ? (
          /* EDIT MODE */
          <div className="space-y-8">
            <div className="rounded-2xl p-8" style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(212, 165, 116, 0.1)' }}>
              <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '28px', color: '#5c3d2e', marginBottom: '24px' }}>
                Modifier la cagnotte
              </h2>

              <div className="space-y-6">
                <div>
                  <label style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '14px', fontWeight: '600' }}>
                    Lien de la photo
                  </label>
                  <input
                    type="text"
                    placeholder="https://exemple.com/photo.jpg"
                    value={editForm.photoUrl}
                    onChange={(e) => setEditForm({ ...editForm, photoUrl: e.target.value })}
                    className="w-full mt-2 px-4 py-3 rounded-lg border-2"
                    style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif' }}
                  />
                  <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '12px', marginTop: '8px' }}>
                    Collez l'URL d'une image (elle s'affichera dans la section héro)
                  </p>
                </div>

                <div>
                  <label style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '14px', fontWeight: '600' }}>
                    Nom du bébé
                  </label>
                  <input
                    type="text"
                    value={editForm.babyName}
                    onChange={(e) => setEditForm({ ...editForm, babyName: e.target.value })}
                    className="w-full mt-2 px-4 py-3 rounded-lg border-2"
                    style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif' }}
                  />
                </div>

                <div>
                  <label style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '14px', fontWeight: '600' }}>
                    Parents
                  </label>
                  <input
                    type="text"
                    value={editForm.parentNames}
                    onChange={(e) => setEditForm({ ...editForm, parentNames: e.target.value })}
                    className="w-full mt-2 px-4 py-3 rounded-lg border-2"
                    style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif' }}
                  />
                </div>

                <div>
                  <label style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '14px', fontWeight: '600' }}>
                    Date prévue
                  </label>
                  <input
                    type="text"
                    value={editForm.dueDate}
                    onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                    className="w-full mt-2 px-4 py-3 rounded-lg border-2"
                    style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif' }}
                  />
                </div>

                <div>
                  <label style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '14px', fontWeight: '600' }}>
                    Objectif (€)
                  </label>
                  <input
                    type="number"
                    value={editForm.targetAmount}
                    onChange={(e) => setEditForm({ ...editForm, targetAmount: parseInt(e.target.value) })}
                    className="w-full mt-2 px-4 py-3 rounded-lg border-2"
                    style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif' }}
                  />
                </div>

                <div>
                  <label style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '14px', fontWeight: '600' }}>
                    Description
                  </label>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="w-full mt-2 px-4 py-3 rounded-lg border-2"
                    style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif', minHeight: '120px' }}
                  />
                </div>

                {/* Manage Messages */}
                <div className="border-t-2" style={{ borderColor: '#e8c4a8', paddingTop: '24px' }}>
                  <h3 style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '18px', marginBottom: '16px' }}>
                    Messages des proches
                  </h3>

                  <div className="space-y-3 mb-6">
                    {editForm.messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-start p-3 rounded-lg"
                        style={{ backgroundColor: '#fef7f2', borderLeft: '4px solid #d4a574' }}
                      >
                        <div className="flex-1">
                          <p style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontWeight: '600', fontSize: '14px' }}>
                            {msg.name}
                          </p>
                          <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '14px', marginTop: '4px' }}>
                            {msg.text}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteMessage(idx)}
                          className="ml-4 p-1"
                          style={{ color: '#c9a070' }}
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Nom"
                      value={newMessage.name}
                      onChange={(e) => setNewMessage({ ...newMessage, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border-2"
                      style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif' }}
                    />
                    <textarea
                      placeholder="Message"
                      value={newMessage.text}
                      onChange={(e) => setNewMessage({ ...newMessage, text: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border-2"
                      style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif', minHeight: '80px' }}
                    />
                    <button
                      onClick={handleAddMessage}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
                      style={{ backgroundColor: '#d4a574' }}
                    >
                      <Plus size={18} />
                      Ajouter un message
                    </button>
                  </div>
                </div>

                {/* Collected Amount */}
                <div className="border-t-2" style={{ borderColor: '#e8c4a8', paddingTop: '24px' }}>
                  <label style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontSize: '14px', fontWeight: '600' }}>
                    Montant collecté (€)
                  </label>
                  <input
                    type="number"
                    value={collected}
                    onChange={(e) => setCollected(parseInt(e.target.value))}
                    className="w-full mt-2 px-4 py-3 rounded-lg border-2"
                    style={{ borderColor: '#e8c4a8', fontFamily: 'Georgia, serif' }}
                  />
                </div>
              </div>

              <button
                onClick={handleSave}
                className="w-full mt-8 px-6 py-3 rounded-full text-white font-semibold"
                style={{ backgroundColor: '#d4a574', fontFamily: 'Georgia, serif' }}
              >
                Enregistrer les modifications
              </button>
            </div>
          </div>
        ) : (
          /* VIEW MODE */
          <div className="space-y-8">
            {/* Hero Section avec Photo */}
            <div
              className="rounded-3xl p-12 text-center relative overflow-hidden"
              style={{
                background: data.photoUrl 
                  ? `linear-gradient(135deg, rgba(245, 230, 211, 0.9) 0%, rgba(232, 196, 168, 0.9) 100%), url(${data.photoUrl})`
                  : 'linear-gradient(135deg, #f5e6d3 0%, #e8c4a8 100%)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 8px 32px rgba(212, 165, 116, 0.2)',
                minHeight: data.photoUrl ? '400px' : 'auto'
              }}
            >
              <div className="relative z-10">
                <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '16px', letterSpacing: '2px', marginBottom: '8px' }}>
                  BIENVENUE À
                </p>
                <h1 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '64px', color: '#5c3d2e', marginBottom: '8px', fontWeight: '700', textShadow: '2px 2px 4px rgba(255,255,255,0.3)' }}>
                  {data.babyName}
                </h1>
                <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '18px' }}>
                  Attendu le {data.dueDate}
                </p>
              </div>
            </div>

            {/* Info Card */}
            <div
              className="rounded-2xl p-8"
              style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(212, 165, 116, 0.1)' }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '14px' }}>De la part de</p>
                  <p style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '24px', color: '#5c3d2e', fontWeight: '700' }}>
                    {data.parentNames}
                  </p>
                </div>
                <Heart size={40} style={{ color: '#d4a574' }} fill="#d4a574" />
              </div>

              <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '16px', lineHeight: '1.8' }}>
                {data.description}
              </p>
            </div>

            {/* Progress Section */}
            <div
              className="rounded-2xl p-8"
              style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(212, 165, 116, 0.1)' }}
            >
              <div className="flex justify-between items-end mb-6">
                <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '28px', color: '#5c3d2e', fontWeight: '700' }}>
                  Progression
                </h2>
                <div className="text-right">
                  <p style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '24px', color: '#d4a574', fontWeight: '700' }}>
                    {collected}€
                  </p>
                  <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '12px' }}>
                    sur {data.targetAmount}€
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div
                className="w-full rounded-full overflow-hidden"
                style={{
                  height: '12px',
                  backgroundColor: '#e8c4a8',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                <div
                  style={{
                    width: `${Math.min(percentage, 100)}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #d4a574 0%, #c9a070 100%)',
                    transition: 'width 0.6s ease-out',
                    boxShadow: '0 0 10px rgba(212, 165, 116, 0.5)'
                  }}
                />
              </div>

              <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '14px', marginTop: '12px', textAlign: 'right' }}>
                {Math.round(percentage)}% collecté
              </p>

              {/* Bouton Je participe */}
              <div style={{ marginTop: '20px', display: 'block' }}>
                <a href='https://www.onparticipe.fr/c/hZ13Ptpu' style={{backgroundColor:'rgb(255,255,255)',borderBottomColor:'rgb(0,0,0)',borderBottomLeftRadius:'6px',borderBottomRightRadius:'6px',borderBottomStyle:'solid',borderBottomWidth:'2px',borderImageOutset:'0',borderImageRepeat:'stretch',borderImageSlice:'100%',borderImageSource:'none',borderImageWidth:'1',borderLeftColor:'rgb(0,0,0)',borderLeftStyle:'solid',borderLeftWidth:'2px',borderRightColor:'rgb(0,0,0)',borderRightStyle:'solid',borderRightWidth:'2px',borderTopColor:'rgb(0,0,0)',borderTopLeftRadius:'6px',borderTopRightRadius:'6px',borderTopStyle:'solid',borderTopWidth:'2px',boxSizing:'border-box',color:'rgb(0,0,0)',cursor:'pointer',display:'inline-block',fontFamily:'Inter,sans-serif',fontSize:'16px',fontWeight:'600',height:'40px',lineHeight:'24px',paddingBottom:'6px',paddingLeft:'12px',paddingRight:'12px',paddingTop:'6px',textAlign:'center',textDecorationColor:'rgb(0,0,0)',textDecorationLine:'none',textDecorationStyle:'solid',textDecorationThickness:'auto',textSizeAdjust:'100%',transitionBehavior:'normal,normal,normal,normal',transitionDelay:'0s,0s,0s,0s',transitionDuration:'0.15s,0.15s,0.15s,0.15s',transitionProperty:'color,background-color,border-color,box-shadow',transitionTimingFunction:'ease-in-out,ease-in-out,ease-in-out,ease-in-out',userSelect:'none',verticalAlign:'middle',width:'100%',WebkitTapHighlightColor:'rgba(0,0,0,0)'}}>Je participe 💙</a>
              </div>
            </div>

            {/* Messages Section */}
            {data.messages.length > 0 && (
              <div
                className="rounded-2xl p-8"
                style={{ backgroundColor: 'white', boxShadow: '0 4px 20px rgba(212, 165, 116, 0.1)' }}
              >
                <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '28px', color: '#5c3d2e', marginBottom: '24px', fontWeight: '700' }}>
                  Les vœux des proches
                </h2>

                <div className="space-y-4">
                  {data.messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl p-6"
                      style={{
                        backgroundColor: '#fef7f2',
                        borderLeft: '4px solid #d4a574',
                        animation: `fadeIn 0.6s ease-out ${idx * 0.1}s both`
                      }}
                    >
                      <p style={{ fontFamily: 'Georgia, serif', color: '#5c3d2e', fontWeight: '600', fontSize: '15px', marginBottom: '6px' }}>
                        {msg.name}
                      </p>
                      <p style={{ fontFamily: 'Georgia, serif', color: '#7a5a48', fontSize: '15px', lineHeight: '1.6' }}>
                        {msg.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Georgia&display=swap');
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        input, textarea {
          font-size: 15px;
        }
        
        input:focus, textarea:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(212, 165, 116, 0.2);
        }
      `}</style>
    </div>
  );
}