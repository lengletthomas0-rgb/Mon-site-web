// Copier ce contenu dans src/App.jsx de votre projet Vite ou Create React App

import React, { useState, useEffect, createContext, useContext } from 'react';
import { Mail, LogOut, Home, Settings, Users, CheckCircle, BarChart3, Gift, History, Upload, X, Eye, EyeOff, Menu, ChevronDown, Download, Trash2, Edit2, Plus, Search, Filter } from 'lucide-react';

// ============ CONTEXTE GLOBAL ============
const AppContext = createContext();

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp doit être utilisé dans AppProvider');
  return context;
};

// ============ FOURNISSEUR APP ============
const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [offers, setOffers] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'member' | 'admin'

  // Chargement des données depuis localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem('optic_users');
    const savedPurchases = localStorage.getItem('optic_purchases');
    const savedOffers = localStorage.getItem('optic_offers');
    const savedClubs = localStorage.getItem('optic_clubs');
    const savedUser = localStorage.getItem('optic_current_user');
    const savedUserType = localStorage.getItem('optic_user_type');

    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedPurchases) setPurchases(JSON.parse(savedPurchases));
    if (savedOffers) setOffers(JSON.parse(savedOffers));
    if (savedClubs) setClubs(JSON.parse(savedClubs));
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedUserType) setUserType(savedUserType);

    // Initialiser données par défaut
    if (!savedClubs) initializeDefaultData();
  }, []);

  // Sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem('optic_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('optic_purchases', JSON.stringify(purchases));
  }, [purchases]);

  useEffect(() => {
    localStorage.setItem('optic_offers', JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem('optic_clubs', JSON.stringify(clubs));
  }, [clubs]);

  const initializeDefaultData = () => {
    const defaultClubs = [
      { id: '1', name: 'AS Olympique', sport: 'Football', members: 45 },
      { id: '2', name: 'Club de Natation Arcadienne', sport: 'Natation', members: 32 },
      { id: '3', name: 'Rugby Club Local', sport: 'Rugby', members: 28 },
      { id: '4', name: 'Handball Club', sport: 'Handball', members: 22 },
      { id: '5', name: 'Cyclisme Club', sport: 'Cyclisme', members: 35 },
    ];

    const defaultOffers = [
      { id: '1', name: 'Lunettes de natation', discount: 30, club: '2', description: 'Lunettes de natation professionnelles', image: '🏊' },
      { id: '2', name: 'Lunettes de protection rugby', discount: 25, club: '3', description: 'Protection oculaire certifiée', image: '🏉' },
      { id: '3', name: 'Lunettes de soleil sport', discount: 20, club: '1', description: 'Protection UV totale', image: '🕶️' },
      { id: '4', name: 'Montures optiques', discount: 15, club: '1', description: 'Sélection de montures modernes', image: '👓' },
      { id: '5', name: 'Lentilles de contact', discount: 10, club: '5', description: 'Lentilles de jour ou mensuelles', image: '👁️' },
    ];

    setClubs(defaultClubs);
    setOffers(defaultOffers);
  };

  const register = (email, password, firstName, lastName, club) => {
    if (users.find(u => u.email === email)) {
      throw new Error('Cet email est déjà utilisé');
    }
    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      firstName,
      lastName,
      club,
      role: 'member',
      createdAt: new Date().toISOString(),
    };
    setUsers([...users, newUser]);
    return newUser;
  };

  const login = (email, password, type = 'member') => {
    if (type === 'admin') {
      if (email === 'admin@optic2000.fr' && password === 'Admin123!') {
        const adminUser = { id: 'admin', email, role: 'admin' };
        setCurrentUser(adminUser);
        setUserType('admin');
        localStorage.setItem('optic_current_user', JSON.stringify(adminUser));
        localStorage.setItem('optic_user_type', 'admin');
        return adminUser;
      }
      throw new Error('Identifiants admin invalides');
    }

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Email ou mot de passe incorrect');

    setCurrentUser(user);
    setUserType('member');
    localStorage.setItem('optic_current_user', JSON.stringify(user));
    localStorage.setItem('optic_user_type', 'member');
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
    setUserType(null);
    localStorage.removeItem('optic_current_user');
    localStorage.removeItem('optic_user_type');
  };

  const addPurchase = (memberId, offerId, amount, receiptFile) => {
    const newPurchase = {
      id: Date.now().toString(),
      memberId,
      offerId,
      amount: parseFloat(amount),
      status: 'pending',
      receiptFile,
      createdAt: new Date().toISOString(),
    };
    setPurchases([...purchases, newPurchase]);
    return newPurchase;
  };

  const validatePurchase = (purchaseId, approved = true) => {
    setPurchases(purchases.map(p =>
      p.id === purchaseId ? { ...p, status: approved ? 'validated' : 'rejected' } : p
    ));
  };

  const addOffer = (name, description, discount, club, image) => {
    const newOffer = {
      id: Date.now().toString(),
      name,
      description,
      discount: parseInt(discount),
      club,
      image,
      active: true,
    };
    setOffers([...offers, newOffer]);
    return newOffer;
  };

  const updateOffer = (offerId, data) => {
    setOffers(offers.map(o => o.id === offerId ? { ...o, ...data } : o));
  };

  const deleteOffer = (offerId) => {
    setOffers(offers.filter(o => o.id !== offerId));
  };

  const addClub = (name, sport) => {
    const newClub = {
      id: Date.now().toString(),
      name,
      sport,
      members: 0,
    };
    setClubs([...clubs, newClub]);
    return newClub;
  };

  const deleteClub = (clubId) => {
    setClubs(clubs.filter(c => c.id !== clubId));
  };

  const value = {
    users,
    purchases,
    offers,
    clubs,
    currentUser,
    userType,
    register,
    login,
    logout,
    addPurchase,
    validatePurchase,
    addOffer,
    updateOffer,
    deleteOffer,
    addClub,
    deleteClub,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// ============ COMPOSANTS ============

const LandingPage = ({ onNavigate }) => (
  <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #1A283E 0%, #2a3f5f 100%)' }}>
    {/* Header */}
    <header className="flex justify-between items-center p-6 border-b border-opacity-20 border-white">
      <div className="text-3xl font-bold text-white">🔵 OPTIC 2000</div>
      <div className="flex gap-4">
        <button
          onClick={() => onNavigate('login-member')}
          className="px-6 py-2 text-white hover:text-yellow-400 transition"
        >
          Se connecter
        </button>
        <button
          onClick={() => onNavigate('signup')}
          className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition"
        >
          S'inscrire
        </button>
      </div>
    </header>

    {/* Hero */}
    <section className="h-[calc(100vh-80px)] flex items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-6xl font-bold text-white mb-6">Une nouvelle vision de la vie</h1>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Réductions exclusives sur les lunettes et accessoires de vue pour les membres de nos clubs partenaires
        </p>
        <button
          onClick={() => onNavigate('signup')}
          className="px-8 py-3 bg-yellow-400 text-black font-bold text-lg rounded-lg hover:bg-yellow-500 transition inline-block"
        >
          Rejoindre maintenant
        </button>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12" style={{ color: '#1A283E' }}>
          Pourquoi nous rejoindre?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '🕶️', title: 'Réductions Exclusives', desc: 'Jusqu\'à 30% sur vos achats' },
            { icon: '🏅', title: 'Clubs Partenaires', desc: 'Une large sélection d\'offres' },
            { icon: '⚡', title: 'Validation Rapide', desc: 'Validation instantanée de vos achats' },
          ].map((f, i) => (
            <div key={i} className="p-8 border-2 border-blue-100 rounded-lg text-center">
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#1A283E' }}>{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="bg-slate-900 text-center py-6 text-gray-400">
      <p>Optic 2000 © 2024 - Un coach pour votre santé visuelle</p>
    </footer>
  </div>
);

const SignupPage = ({ onNavigate }) => {
  const { register, clubs } = useApp();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    club: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      register(formData.email, formData.password, formData.firstName, formData.lastName, formData.club);
      setSuccess('Inscription réussie! Redirection vers la connexion...');
      setTimeout(() => onNavigate('login-member'), 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: '#f5f5f5' }}>
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-8" style={{ color: '#1A283E' }}>
          🔵 OPTIC 2000
        </h1>
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: '#1A283E' }}>
          Créer un compte
        </h2>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
        {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Prénom"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
            style={{ focusRingColor: '#F4C100' }}
            required
          />
          <input
            type="text"
            placeholder="Nom"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
            required
          />
          <input
            type="password"
            placeholder="Mot de passe (minimum 6 caractères)"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
            minLength="6"
            required
          />
          <select
            value={formData.club}
            onChange={(e) => setFormData({ ...formData, club: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
            required
          >
            <option value="">Sélectionner votre club</option>
            {clubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name} ({club.sport})
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition"
          >
            S'inscrire
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Déjà inscrit?{' '}
          <button onClick={() => onNavigate('login-member')} className="text-yellow-600 font-bold hover:underline">
            Se connecter
          </button>
        </p>
      </div>
    </div>
  );
};

const LoginPage = ({ onNavigate, isAdmin = false }) => {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      login(email, password, isAdmin ? 'admin' : 'member');
      onNavigate(isAdmin ? 'admin-dashboard' : 'member-dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'linear-gradient(135deg, #1A283E 0%, #2a3f5f 100%)' }}>
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-2" style={{ color: '#1A283E' }}>
          🔵 OPTIC 2000
        </h1>
        <h2 className="text-xl font-bold text-center mb-6 text-gray-600">
          {isAdmin ? 'Connexion Administrateur' : 'Connexion Membre'}
        </h2>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
        {isAdmin && (
          <div className="mb-4 p-3 bg-blue-100 text-blue-700 rounded text-sm">
            <strong>Demo:</strong> admin@optic2000.fr / Admin123!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
            required
          />
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition"
          >
            Se connecter
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          {isAdmin ? (
            <>
              Accès membre?{' '}
              <button onClick={() => onNavigate('login-member')} className="text-yellow-600 font-bold hover:underline">
                Connexion membre
              </button>
            </>
          ) : (
            <>
              Pas encore inscrit?{' '}
              <button onClick={() => onNavigate('signup')} className="text-yellow-600 font-bold hover:underline">
                S'inscrire
              </button>
            </>
          )}
        </p>

        {!isAdmin && (
          <p className="text-center text-gray-600 mt-4 border-t pt-4">
            Admin?{' '}
            <button onClick={() => onNavigate('login-admin')} className="text-blue-600 font-bold hover:underline">
              Accès admin
            </button>
          </p>
        )}
      </div>
    </div>
  );
};

const MemberDashboard = ({ onNavigate }) => {
  const { currentUser, offers, clubs, purchases, addPurchase, logout } = useApp();
  const [activeTab, setActiveTab] = useState('offers');
  const [selectedOfferId, setSelectedOfferId] = useState(null);
  const [formData, setFormData] = useState({ offerId: '', amount: '', receiptFile: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const memberPurchases = purchases.filter(p => p.memberId === currentUser?.id);
  const userClub = clubs.find(c => c.id === currentUser?.club);
  const offerDetail = offers.find(o => o.id === selectedOfferId);

  const handleLogout = () => {
    logout();
    onNavigate('landing');
  };

  const handleAddPurchase = (e) => {
    e.preventDefault();
    try {
      if (!formData.offerId || !formData.amount || !formData.receiptFile) {
        throw new Error('Tous les champs sont requis');
      }
      if (parseFloat(formData.amount) <= 0) {
        throw new Error('Le montant doit être supérieur à 0');
      }
      addPurchase(currentUser.id, formData.offerId, formData.amount, formData.receiptFile);
      setSuccess('Achat enregistré! En attente de validation...');
      setFormData({ offerId: '', amount: '', receiptFile: '' });
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const getOfferByClub = () => {
    return offers.filter(o => o.club === currentUser?.club || o.active);
  };

  return (
    <div className="min-h-screen" style={{ background: '#F5F7FA' }}>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold" style={{ color: '#1A283E' }}>
            🔵 OPTIC 2000
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span className="text-gray-700">
              {currentUser?.firstName} {currentUser?.lastName}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={20} /> Déconnexion
            </button>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
            style={{ color: '#1A283E' }}
          >
            <Menu size={24} />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 p-4">
            <p className="text-gray-700 mb-4">
              {currentUser?.firstName} {currentUser?.lastName}
            </p>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={20} /> Déconnexion
            </button>
          </div>
        )}
      </header>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto flex">
          {[
            { id: 'offers', icon: Gift, label: 'Offres disponibles' },
            { id: 'purchases', icon: History, label: 'Historique' },
            { id: 'declare', icon: Upload, label: 'Déclarer un achat' },
            { id: 'profile', icon: Settings, label: 'Profil' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-semibold flex items-center gap-2 border-b-2 whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'border-yellow-400 text-yellow-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon size={20} /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Offres */}
        {activeTab === 'offers' && !selectedOfferId && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Offres disponibles pour {userClub?.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getOfferByClub().map((offer) => {
                const club = clubs.find(c => c.id === offer.club);
                return (
                  <div
                    key={offer.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
                  >
                    <div
                      className="h-32 flex items-center justify-center text-6xl"
                      style={{ background: 'linear-gradient(135deg, #1A283E 0%, #2a3f5f 100%)' }}
                    >
                      {offer.image}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2" style={{ color: '#1A283E' }}>
                        {offer.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">{offer.description}</p>
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <span className="text-3xl font-bold text-yellow-500">-{offer.discount}%</span>
                        </div>
                        <div className="text-sm text-gray-500">{club?.name}</div>
                      </div>
                      <button
                        onClick={() => setSelectedOfferId(offer.id)}
                        className="w-full py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition"
                      >
                        Voir en détail
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Détail Offre */}
        {activeTab === 'offers' && selectedOfferId && offerDetail && (
          <div>
            <button
              onClick={() => setSelectedOfferId(null)}
              className="mb-6 px-4 py-2 text-gray-600 hover:text-gray-900 font-semibold flex items-center gap-2"
            >
              ← Retour aux offres
            </button>
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl">
              <div
                className="h-48 flex items-center justify-center text-9xl rounded-lg mb-6"
                style={{ background: 'linear-gradient(135deg, #1A283E 0%, #2a3f5f 100%)' }}
              >
                {offerDetail.image}
              </div>
              <h2 className="text-4xl font-bold mb-4" style={{ color: '#1A283E' }}>
                {offerDetail.name}
              </h2>
              <p className="text-lg text-gray-600 mb-6">{offerDetail.description}</p>
              <div className="mb-6 p-4 bg-yellow-50 rounded-lg">
                <p className="text-yellow-900 font-bold text-2xl">
                  Réduction: <span className="text-yellow-600">-{offerDetail.discount}%</span>
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg mb-6">
                <p className="text-blue-900">
                  <strong>Club partenaire:</strong> {clubs.find(c => c.id === offerDetail.club)?.name}
                </p>
              </div>
              <h3 className="text-lg font-bold mb-2">Conditions:</h3>
              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                <li>Réduction applicable à chaque achat</li>
                <li>Valable chez tous les magasins Optic 2000</li>
                <li>Sur présentation de votre justificatif de membre</li>
              </ul>
              <button
                onClick={() => { setActiveTab('declare'); setFormData({ ...formData, offerId: offerDetail.id }); }}
                className="w-full py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition text-lg"
              >
                Déclarer un achat avec cette offre
              </button>
            </div>
          </div>
        )}

        {/* Historique */}
        {activeTab === 'purchases' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Historique de vos achats
            </h2>
            {memberPurchases.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center text-gray-600">
                <p>Aucun achat enregistré pour le moment</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
                <table className="w-full">
                  <thead style={{ background: '#1A283E', color: 'white' }}>
                    <tr>
                      <th className="px-6 py-4 text-left">Date</th>
                      <th className="px-6 py-4 text-left">Offre</th>
                      <th className="px-6 py-4 text-left">Montant</th>
                      <th className="px-6 py-4 text-left">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memberPurchases.map((p) => {
                      const offer = offers.find(o => o.id === p.offerId);
                      const statusColor = {
                        pending: 'bg-orange-100 text-orange-800',
                        validated: 'bg-green-100 text-green-800',
                        rejected: 'bg-red-100 text-red-800',
                      };
                      return (
                        <tr key={p.id} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="px-6 py-4">{new Date(p.createdAt).toLocaleDateString('fr-FR')}</td>
                          <td className="px-6 py-4">{offer?.name}</td>
                          <td className="px-6 py-4 font-semibold">{p.amount.toFixed(2)}€</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColor[p.status]}`}>
                              {p.status === 'pending' && '⏳ En attente'}
                              {p.status === 'validated' && '✅ Validé'}
                              {p.status === 'rejected' && '❌ Rejeté'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Déclarer un achat */}
        {activeTab === 'declare' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Déclarer un achat
            </h2>
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl">
              {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
              {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">{success}</div>}

              <form onSubmit={handleAddPurchase} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#1A283E' }}>
                    Sélectionner l'offre
                  </label>
                  <select
                    value={formData.offerId}
                    onChange={(e) => setFormData({ ...formData, offerId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    required
                  >
                    <option value="">-- Choisir une offre --</option>
                    {getOfferByClub().map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name} (-{o.discount}%)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#1A283E' }}>
                    Montant de l'achat (€)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    placeholder="0.00"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#1A283E' }}>
                    Justificatif (PDF/Image)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-yellow-400 transition cursor-pointer"
                    onClick={() => document.getElementById('file-input').click()}
                  >
                    <input
                      id="file-input"
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFormData({ ...formData, receiptFile: file.name });
                        }
                      }}
                      className="hidden"
                      required
                    />
                    <Upload size={40} className="mx-auto mb-2 text-gray-400" />
                    <p className="text-gray-700 font-semibold">
                      {formData.receiptFile || 'Cliquez pour uploader'}
                    </p>
                    <p className="text-gray-500 text-sm">ou glissez votre facture ici</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition text-lg"
                >
                  Soumettre l'achat
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Profil */}
        {activeTab === 'profile' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Mon profil
            </h2>
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600 text-sm">Prénom</p>
                    <p className="text-xl font-semibold" style={{ color: '#1A283E' }}>
                      {currentUser?.firstName}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Nom</p>
                    <p className="text-xl font-semibold" style={{ color: '#1A283E' }}>
                      {currentUser?.lastName}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Email</p>
                  <p className="text-xl font-semibold" style={{ color: '#1A283E' }}>
                    {currentUser?.email}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Club partenaire</p>
                  <p className="text-xl font-semibold" style={{ color: '#1A283E' }}>
                    {userClub?.name}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Date d'inscription</p>
                  <p className="text-xl font-semibold" style={{ color: '#1A283E' }}>
                    {new Date(currentUser?.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div className="pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">Nombre d'achats déclarés:</p>
                  <p className="text-3xl font-bold" style={{ color: '#F4C100' }}>
                    {memberPurchases.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AdminDashboard = ({ onNavigate }) => {
  const { currentUser, users, purchases, offers, clubs, logout, validatePurchase, addOffer, updateOffer, deleteOffer, addClub, deleteClub } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', description: '', discount: '', club: '', image: '👓' });
  const [newClubForm, setNewClubForm] = useState({ name: '', sport: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClub, setFilterClub] = useState('');

  const handleLogout = () => {
    logout();
    onNavigate('landing');
  };

  const pendingPurchases = purchases.filter(p => p.status === 'pending');
  const validatedPurchases = purchases.filter(p => p.status === 'validated');
  const totalToReverse = validatedPurchases.reduce((sum, p) => sum + p.amount, 0);

  const handleAddOffer = (e) => {
    e.preventDefault();
    if (editForm.name && editForm.description && editForm.discount && editForm.club) {
      addOffer(editForm.name, editForm.description, editForm.discount, editForm.club, editForm.image);
      setEditForm({ name: '', description: '', discount: '', club: '', image: '👓' });
    }
  };

  const handleAddClub = (e) => {
    e.preventDefault();
    if (newClubForm.name && newClubForm.sport) {
      addClub(newClubForm.name, newClubForm.sport);
      setNewClubForm({ name: '', sport: '' });
    }
  };

  const filteredUsers = users.filter(u =>
    (u.email.includes(searchTerm) || u.firstName.includes(searchTerm) || u.lastName.includes(searchTerm)) &&
    (!filterClub || u.club === filterClub)
  );

  return (
    <div className="min-h-screen" style={{ background: '#F5F7FA' }}>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold" style={{ color: '#1A283E' }}>
            🔵 OPTIC 2000 - Admin
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span className="text-gray-700">Admin</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={20} /> Déconnexion
            </button>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
            style={{ color: '#1A283E' }}
          >
            <Menu size={24} />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 p-4">
            <p className="text-gray-700 mb-4">Admin</p>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={20} /> Déconnexion
            </button>
          </div>
        )}
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6 flex">
          {[
            { id: 'overview', label: '📊 Vue globale' },
            { id: 'members', label: '👥 Membres' },
            { id: 'purchases', label: '✅ Validation' },
            { id: 'offers', label: '🎁 Offres' },
            { id: 'clubs', label: '🏢 Clubs' },
            { id: 'export', label: '📥 Exports' },
            { id: 'reversements', label: '💰 Reversements' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-semibold border-b-2 whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'border-yellow-400 text-yellow-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Vue globale */}
        {activeTab === 'overview' && (
          <div>
            <h2 className="text-3xl font-bold mb-8" style={{ color: '#1A283E' }}>
              Vue d'ensemble
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Membres inscrits', value: users.length, icon: '👥' },
                { label: 'Achats en attente', value: pendingPurchases.length, icon: '⏳' },
                { label: 'Total à reverser', value: `${totalToReverse.toFixed(2)}€`, icon: '💰' },
                { label: 'Clubs partenaires', value: clubs.length, icon: '🏢' },
              ].map((kpi, i) => (
                <div key={i} className="bg-white rounded-lg shadow-lg p-6">
                  <div className="text-4xl mb-2">{kpi.icon}</div>
                  <p className="text-gray-600 text-sm mb-2">{kpi.label}</p>
                  <p className="text-3xl font-bold" style={{ color: '#1A283E' }}>
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#1A283E' }}>
                Graphique des achats par jour
              </h3>
              <div className="h-64 flex items-end justify-around gap-2">
                {[15, 22, 18, 31, 28, 25, 35].map((val, i) => (
                  <div key={i} className="flex flex-col items-center flex-1">
                    <div
                      className="w-full rounded-t transition hover:opacity-80"
                      style={{
                        background: '#F4C100',
                        height: `${(val / 35) * 100}%`,
                        minHeight: '20px',
                      }}
                    />
                    <p className="text-xs text-gray-600 mt-2">J{i + 1}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Membres */}
        {activeTab === 'members' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Gestion des membres
            </h2>
            <div className="mb-6 flex gap-4">
              <input
                type="text"
                placeholder="Rechercher par email, nom..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
              />
              <select
                value={filterClub}
                onChange={(e) => setFilterClub(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
              >
                <option value="">Tous les clubs</option>
                {clubs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
              <table className="w-full">
                <thead style={{ background: '#1A283E', color: 'white' }}>
                  <tr>
                    <th className="px-6 py-4 text-left">Email</th>
                    <th className="px-6 py-4 text-left">Nom</th>
                    <th className="px-6 py-4 text-left">Club</th>
                    <th className="px-6 py-4 text-left">Inscription</th>
                    <th className="px-6 py-4 text-left">Achats</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => {
                    const club = clubs.find(c => c.id === u.club);
                    const userPurchases = purchases.filter(p => p.memberId === u.id).length;
                    return (
                      <tr key={u.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm">{u.email.replace(/(.{2})(.*)(@)/, '$1***$3')}</td>
                        <td className="px-6 py-4">{u.firstName} {u.lastName}</td>
                        <td className="px-6 py-4">{club?.name}</td>
                        <td className="px-6 py-4 text-sm">{new Date(u.createdAt).toLocaleDateString('fr-FR')}</td>
                        <td className="px-6 py-4 font-semibold">{userPurchases}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Validation achats */}
        {activeTab === 'purchases' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Validation des achats
            </h2>
            <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
              <table className="w-full">
                <thead style={{ background: '#1A283E', color: 'white' }}>
                  <tr>
                    <th className="px-6 py-4 text-left">Membre</th>
                    <th className="px-6 py-4 text-left">Offre</th>
                    <th className="px-6 py-4 text-left">Montant</th>
                    <th className="px-6 py-4 text-left">Facture</th>
                    <th className="px-6 py-4 text-left">Statut</th>
                    <th className="px-6 py-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingPurchases.map((p) => {
                    const user = users.find(u => u.id === p.memberId);
                    const offer = offers.find(o => o.id === p.offerId);
                    return (
                      <tr key={p.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm">{user?.email.replace(/(.{2})(.*)(@)/, '$1***$3')}</td>
                        <td className="px-6 py-4">{offer?.name}</td>
                        <td className="px-6 py-4 font-semibold">{p.amount.toFixed(2)}€</td>
                        <td className="px-6 py-4">
                          <a href="#" className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                            <Download size={16} /> {p.receiptFile}
                          </a>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">
                            ⏳ En attente
                          </span>
                        </td>
                        <td className="px-6 py-4 flex gap-2">
                          <button
                            onClick={() => validatePurchase(p.id, true)}
                            className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-sm font-semibold"
                          >
                            ✓ Valider
                          </button>
                          <button
                            onClick={() => validatePurchase(p.id, false)}
                            className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm font-semibold"
                          >
                            ✕ Rejeter
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {pendingPurchases.length === 0 && (
                <div className="p-8 text-center text-gray-600">
                  Aucun achat en attente de validation
                </div>
              )}
            </div>

            <h3 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1A283E' }}>
              Achats validés
            </h3>
            <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
              <table className="w-full">
                <thead style={{ background: '#1A283E', color: 'white' }}>
                  <tr>
                    <th className="px-6 py-4 text-left">Membre</th>
                    <th className="px-6 py-4 text-left">Offre</th>
                    <th className="px-6 py-4 text-left">Montant</th>
                    <th className="px-6 py-4 text-left">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {validatedPurchases.map((p) => {
                    const user = users.find(u => u.id === p.memberId);
                    const offer = offers.find(o => o.id === p.offerId);
                    return (
                      <tr key={p.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm">{user?.email.replace(/(.{2})(.*)(@)/, '$1***$3')}</td>
                        <td className="px-6 py-4">{offer?.name}</td>
                        <td className="px-6 py-4 font-semibold">{p.amount.toFixed(2)}€</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                            ✅ Validé
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Offres */}
        {activeTab === 'offers' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Gestion des offres
            </h2>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#1A283E' }}>
                Ajouter une nouvelle offre
              </h3>
              <form onSubmit={handleAddOffer} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Nom de l'offre"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Réduction (%)"
                    min="0"
                    max="100"
                    value={editForm.discount}
                    onChange={(e) => setEditForm({ ...editForm, discount: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    required
                  />
                </div>
                <textarea
                  placeholder="Description"
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  rows="3"
                  required
                />
                <select
                  value={editForm.club}
                  onChange={(e) => setEditForm({ ...editForm, club: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  required
                >
                  <option value="">Sélectionner un club</option>
                  {clubs.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition"
                >
                  + Ajouter l'offre
                </button>
              </form>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
              <table className="w-full">
                <thead style={{ background: '#1A283E', color: 'white' }}>
                  <tr>
                    <th className="px-6 py-4 text-left">Nom</th>
                    <th className="px-6 py-4 text-left">Réduction</th>
                    <th className="px-6 py-4 text-left">Club</th>
                    <th className="px-6 py-4 text-left">Actif</th>
                    <th className="px-6 py-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {offers.map((o) => {
                    const club = clubs.find(c => c.id === o.club);
                    return (
                      <tr key={o.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4">{o.name}</td>
                        <td className="px-6 py-4 font-semibold text-yellow-600">-{o.discount}%</td>
                        <td className="px-6 py-4">{club?.name}</td>
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            defaultChecked={o.active}
                            onChange={(e) => updateOffer(o.id, { active: e.target.checked })}
                            className="w-5 h-5"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => deleteOffer(o.id)}
                            className="text-red-600 hover:text-red-800 font-semibold flex items-center gap-1"
                          >
                            <Trash2 size={18} /> Supprimer
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Clubs */}
        {activeTab === 'clubs' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Gestion des clubs
            </h2>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#1A283E' }}>
                Ajouter un club
              </h3>
              <form onSubmit={handleAddClub} className="space-y-4">
                <input
                  type="text"
                  placeholder="Nom du club"
                  value={newClubForm.name}
                  onChange={(e) => setNewClubForm({ ...newClubForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  required
                />
                <input
                  type="text"
                  placeholder="Sport"
                  value={newClubForm.sport}
                  onChange={(e) => setNewClubForm({ ...newClubForm, sport: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500 transition"
                >
                  + Ajouter le club
                </button>
              </form>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
              <table className="w-full">
                <thead style={{ background: '#1A283E', color: 'white' }}>
                  <tr>
                    <th className="px-6 py-4 text-left">Nom</th>
                    <th className="px-6 py-4 text-left">Sport</th>
                    <th className="px-6 py-4 text-left">Membres</th>
                    <th className="px-6 py-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clubs.map((c) => {
                    const clubMembers = users.filter(u => u.club === c.id).length;
                    return (
                      <tr key={c.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold">{c.name}</td>
                        <td className="px-6 py-4">{c.sport}</td>
                        <td className="px-6 py-4">{clubMembers}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => deleteClub(c.id)}
                            className="text-red-600 hover:text-red-800 font-semibold flex items-center gap-1"
                          >
                            <Trash2 size={18} /> Supprimer
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Exports */}
        {activeTab === 'export' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Exports de données
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => {
                  const csv = 'Email,Nom,Prénom,Club,Date inscription\n' +
                    users.map(u => {
                      const club = clubs.find(c => c.id === u.club);
                      return `"${u.email}","${u.lastName}","${u.firstName}","${club?.name}","${new Date(u.createdAt).toLocaleDateString('fr-FR')}"`;
                    }).join('\n');
                  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                  const link = document.createElement('a');
                  link.href = URL.createObjectURL(blob);
                  link.download = `membres_${new Date().toISOString().split('T')[0]}.csv`;
                  link.click();
                }}
                className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition"
              >
                <Download size={48} className="mx-auto mb-4" style={{ color: '#1A283E' }} />
                <h3 className="text-xl font-bold mb-2" style={{ color: '#1A283E' }}>
                  Télécharger Membres
                </h3>
                <p className="text-gray-600 mb-4">{users.length} membres</p>
                <p className="text-yellow-600 font-semibold">Format: CSV</p>
              </button>

              <button
                onClick={() => {
                  const csv = 'Membre,Offre,Montant,Statut,Date\n' +
                    validatedPurchases.map(p => {
                      const user = users.find(u => u.id === p.memberId);
                      const offer = offers.find(o => o.id === p.offerId);
                      return `"${user?.email}","${offer?.name}","${p.amount.toFixed(2)}","${p.status}","${new Date(p.createdAt).toLocaleDateString('fr-FR')}"`;
                    }).join('\n');
                  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                  const link = document.createElement('a');
                  link.href = URL.createObjectURL(blob);
                  link.download = `achats_valides_${new Date().toISOString().split('T')[0]}.csv`;
                  link.click();
                }}
                className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition"
              >
                <Download size={48} className="mx-auto mb-4" style={{ color: '#1A283E' }} />
                <h3 className="text-xl font-bold mb-2" style={{ color: '#1A283E' }}>
                  Télécharger Achats Validés
                </h3>
                <p className="text-gray-600 mb-4">{validatedPurchases.length} achats</p>
                <p className="text-yellow-600 font-semibold">Format: CSV</p>
              </button>
            </div>
          </div>
        )}

        {/* Reversements */}
        {activeTab === 'reversements' && (
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ color: '#1A283E' }}>
              Gestion des reversements
            </h2>
            <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
              <table className="w-full">
                <thead style={{ background: '#1A283E', color: 'white' }}>
                  <tr>
                    <th className="px-6 py-4 text-left">Club</th>
                    <th className="px-6 py-4 text-left">Total ce mois</th>
                    <th className="px-6 py-4 text-left">Achats validés</th>
                    <th className="px-6 py-4 text-left">Dernier versement</th>
                  </tr>
                </thead>
                <tbody>
                  {clubs.map((c) => {
                    const clubPurchases = validatedPurchases.filter(p => {
                      const user = users.find(u => u.id === p.memberId);
                      return user?.club === c.id;
                    });
                    const clubTotal = clubPurchases.reduce((sum, p) => sum + p.amount, 0);
                    return (
                      <tr key={c.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold">{c.name}</td>
                        <td className="px-6 py-4 text-yellow-600 font-bold text-lg">
                          {clubTotal.toFixed(2)}€
                        </td>
                        <td className="px-6 py-4">{clubPurchases.length}</td>
                        <td className="px-6 py-4 text-gray-600">--</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============ APP PRINCIPALE ============
export default function OpticApp() {
  const [currentPage, setCurrentPage] = useState('landing');

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'signup':
        return <SignupPage onNavigate={setCurrentPage} />;
      case 'login-member':
        return <LoginPage onNavigate={setCurrentPage} isAdmin={false} />;
      case 'login-admin':
        return <LoginPage onNavigate={setCurrentPage} isAdmin={true} />;
      case 'member-dashboard':
        return <MemberDashboard onNavigate={setCurrentPage} />;
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return <AppProvider>{renderPage()}</AppProvider>;
}
