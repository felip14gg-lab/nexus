import React, { useState, useEffect, useRef } from 'react';
import {
  Hash, Volume2, Video, Calendar, Plus, Mic, MicOff, Headphones,
  Monitor, MonitorOff, PhoneOff, Send, Users,
  Link2, Check, Clock, MessageSquare, Crown, VideoOff,
  X, ChevronDown, Zap, UserPlus, Copy, Edit3, Trash2, PhoneCall
} from 'lucide-react';

// --- SVG GEOMÉTRICO DE RAIO MINIMALISTA ---
const LightningBoltSVG = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
  </svg>
);

// --- LINHA DIVISÓRIA COM RAIO MINIMALISTA ---
const LightningDivider = ({ label }) => (
  <div className="flex items-center gap-2 my-2 px-1">
    <div className="h-[1px] flex-1 bg-white" />
    {label ? (
      <span className="text-[10px] font-mono uppercase tracking-widest text-white px-1 flex items-center gap-1">
        <LightningBoltSVG className="w-3 h-3" />
        {label}
      </span>
    ) : (
      <LightningBoltSVG className="w-3 h-3 text-white shrink-0" />
    )}
    <div className="h-[1px] flex-1 bg-white" />
  </div>
);

// --- DADOS INICIAIS (ESTRITAMENTE PRETO E BRANCO) ---
const INITIAL_SERVERS = [
  {
    id: 'srv-1',
    name: 'Equipe Produto & Design',
    initials: 'PD',
    channels: [
      { id: 'ch-1', name: 'geral', type: 'text', unread: false },
      { id: 'ch-2', name: 'avisos-importantes', type: 'text', unread: true },
      { id: 'ch-3', name: 'ideias-e-ux', type: 'text', unread: false },
      { id: 'vc-1', name: 'Daily & Alinhamento', type: 'voice' },
      { id: 'vc-2', name: 'Sala de Co-working', type: 'voice' },
    ],
  },
  {
    id: 'srv-2',
    name: 'Engenharia & Dev',
    initials: 'ED',
    channels: [
      { id: 'ch-201', name: 'arquitetura', type: 'text', unread: false },
      { id: 'ch-202', name: 'deploy-logs', type: 'text', unread: false },
      { id: 'vc-201', name: 'Pair Programming', type: 'voice' },
    ],
  },
  {
    id: 'srv-3',
    name: 'Comunidade & Ops',
    initials: 'CO',
    channels: [
      { id: 'ch-301', name: 'bate-papo', type: 'text', unread: false },
      { id: 'vc-301', name: 'Sala Aberta', type: 'voice' },
    ],
  },
];

const INITIAL_MEMBERS = [
  { id: 'u-me', name: 'Você (Lucas Silva)', userId: '#RAIO-8492', role: 'Admin', status: 'online', avatar: 'LS', activity: 'Em reunião de produto' },
  { id: 'u-1', name: 'Mariana Costa', userId: '#VOLT-2049', role: 'Admin', status: 'online', avatar: 'MC', activity: 'Editando protótipo' },
  { id: 'u-2', name: 'Rafael Mendes', userId: '#SPARK-7710', role: 'Moderador', status: 'online', avatar: 'RM', activity: 'Revisando código' },
  { id: 'u-3', name: 'Beatriz Alves', userId: '#BOLT-3318', role: 'Moderador', status: 'idle', avatar: 'BA', activity: 'Ausente' },
  { id: 'u-4', name: 'Thiago Rocha', userId: '#OHM-5120', role: 'Membros', status: 'online', avatar: 'TR', activity: 'Disponível' },
  { id: 'u-5', name: 'Camila Nunes', userId: '#AMP-9044', role: 'Membros', status: 'dnd', avatar: 'CN', activity: 'Foco total' },
  { id: 'u-6', name: 'Pedro Henrique', userId: '#WATT-1187', role: 'Membros', status: 'offline', avatar: 'PH', activity: 'Offline' },
];

const INITIAL_FRIENDS = [
  {
    id: 'fr-1',
    name: 'Mariana Costa',
    userId: '#VOLT-2049',
    avatar: 'MC',
    status: 'online',
    activity: 'Disponível para call',
  },
  {
    id: 'fr-2',
    name: 'Rafael Mendes',
    userId: '#SPARK-7710',
    avatar: 'RM',
    status: 'in-call',
    activity: 'Na sala Pair Programming',
  },
];

const SUGGESTED_IDS = [
  { name: 'Beatriz Alves', userId: '#BOLT-3318', avatar: 'BA', status: 'idle', activity: 'Ausente' },
  { name: 'Thiago Rocha', userId: '#OHM-5120', avatar: 'TR', status: 'online', activity: 'Disponível' },
  { name: 'Camila Nunes', userId: '#AMP-9044', avatar: 'CN', status: 'online', activity: 'Em call' },
  { name: 'Pedro Henrique', userId: '#WATT-1187', avatar: 'PH', status: 'offline', activity: 'Offline' },
];

const INITIAL_MESSAGES = {
  'ch-1': [
    {
      id: 'm-1',
      senderId: 'u-1',
      senderName: 'Mariana Costa',
      avatar: 'MC',
      role: 'Admin',
      timestamp: 'Hoje às 14:15',
      content: 'Pessoal, acabei de subir a nova interface monocromática de alta precisão. Alguém consegue entrar na sala de voz para revisarmos juntos?',
      reactions: [{ symbol: '⚡', count: 3, reacted: true }, { symbol: '✦', count: 2, reacted: false }],
    },
    {
      id: 'm-2',
      senderId: 'u-2',
      senderName: 'Rafael Mendes',
      avatar: 'RM',
      role: 'Moderador',
      timestamp: 'Hoje às 14:18',
      content: 'Já estou conectando na sala "Daily & Alinhamento"! Vou transmitir minha tela agora.',
      reactions: [{ symbol: '⚡', count: 2, reacted: false }],
    },
  ],
  'ch-2': [
    {
      id: 'm-3',
      senderId: 'u-1',
      senderName: 'Mariana Costa',
      avatar: 'MC',
      role: 'Admin',
      timestamp: 'Ontem às 18:00',
      content: 'AVISO: Nossa Sprint Review acontece toda sexta-feira às 15h. Usem a aba de Reuniões Agendadas para registrar novas pautas.',
      reactions: [{ symbol: '✓', count: 5, reacted: true }],
    },
  ],
  'ch-3': [
    {
      id: 'm-4',
      senderId: 'u-4',
      senderName: 'Thiago Rocha',
      avatar: 'TR',
      role: 'Membros',
      timestamp: 'Hoje às 11:30',
      content: 'O contraste puro preto e branco deixou a leitura das calls e chats extremamente nítida.',
      reactions: [],
    },
  ],
};

const INITIAL_MEETINGS = [
  {
    id: 'meet-1',
    title: 'Sprint Planning - Q4',
    date: '2026-12-05',
    time: '16:00',
    duration: '45 min',
    serverId: 'srv-1',
    serverName: 'Equipe Produto & Design',
    channelId: 'vc-1',
    channelName: 'Daily & Alinhamento',
    description: 'Definição das prioridades da semana, revisão de métricas e alinhamento de entregas.',
    organizer: 'Mariana Costa',
    participants: ['MC', 'RM', 'LS', 'BA'],
    link: 'https://nexuscall.app/sala/sprint-q4-992',
  },
  {
    id: 'meet-2',
    title: 'Code Review & Arquitetura WebRTC',
    date: '2026-12-06',
    time: '10:30',
    duration: '1h',
    serverId: 'srv-2',
    serverName: 'Engenharia & Dev',
    channelId: 'vc-201',
    channelName: 'Pair Programming',
    description: 'Otimização da taxa de quadros no compartilhamento de tela em 1080p.',
    organizer: 'Rafael Mendes',
    participants: ['RM', 'LS', 'TR'],
    link: 'https://nexuscall.app/sala/webrtc-arch-410',
  },
];

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  // Perfil e ID Exclusivo do Usuário Atual
  const [currentUser, setCurrentUser] = useState({
    name: 'Lucas Silva',
    userId: '#RAIO-8492',
    avatar: 'LS',
  });
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [draftName, setDraftName] = useState('Lucas Silva');
  const [draftUserId, setDraftUserId] = useState('#RAIO-8492');
  const [copiedIdKey, setCopiedIdKey] = useState(null);

  // Sistema de Amigos e Adição por ID
  const [friends, setFriends] = useState(INITIAL_FRIENDS);
  const [friendIdInput, setFriendIdInput] = useState('');
  const [friendFeedback, setFriendFeedback] = useState(null);

  // Estados de Navegação e Servidores
  const [servers, setServers] = useState(INITIAL_SERVERS);
  const [activeServerId, setActiveServerId] = useState('srv-1');
  const [activeView, setActiveView] = useState({ type: 'channel', id: 'ch-1' });
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [messageInput, setMessageInput] = useState('');

  // Estados de Áudio, Vídeo e Chamada
  const [activeVoiceChannel, setActiveVoiceChannel] = useState(null);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [simulatedScreenMode, setSimulatedScreenMode] = useState(false);
  const [callChatOpen, setCallChatOpen] = useState(false);
  const [speakingUsers, setSpeakingUsers] = useState(['u-1']);

  // Refs para Streams Reais (WebRTC / MediaDevices)
  const localVideoRef = useRef(null);
  const screenVideoRef = useRef(null);
  const [cameraStream, setCameraStream] = useState(null);
  const [screenStream, setScreenStream] = useState(null);

  // Estados de Reuniões
  const [meetings, setMeetings] = useState(INITIAL_MEETINGS);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [newMeeting, setNewMeeting] = useState({
    title: '',
    date: '2026-12-05',
    time: '17:00',
    duration: '30 min',
    serverId: 'srv-1',
    description: '',
  });

  // Estados de Criação de Servidor / Canal
  const [isCreateServerOpen, setIsCreateServerOpen] = useState(false);
  const [newServerName, setNewServerName] = useState('');

  const [isCreateChannelOpen, setIsCreateChannelOpen] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');
  const [newChannelType, setNewChannelType] = useState('text');

  // Notificação Toast interna
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Normaliza ID no formato #CHAVE-0000 ou #TEXTO
  const normalizeUserId = (raw) => {
    const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
    if (!cleaned) return '';
    return cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
  };

  // Copia qualquer ID com feedback visual
  const handleCopyUserId = (idValue, key) => {
    navigator.clipboard?.writeText(idValue);
    setCopiedIdKey(key);
    showToast(`ID ${idValue} copiado!`);
    setTimeout(() => {
      setCopiedIdKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  // Abre modal para editar próprio nome e ID
  const openProfileModal = () => {
    setDraftName(currentUser.name);
    setDraftUserId(currentUser.userId);
    setIsProfileModalOpen(true);
  };

  // Salva alterações de nome e ID do usuário atual
  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanName = draftName.trim();
    const cleanId = normalizeUserId(draftUserId);

    if (!cleanName || cleanId.length < 3) {
      showToast('Informe um nome e um ID válido (mín. 2 caracteres).');
      return;
    }

    const initials = cleanName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    setCurrentUser({
      name: cleanName,
      userId: cleanId,
      avatar: initials || 'NX',
    });
    setIsProfileModalOpen(false);
    showToast(`Perfil atualizado: ${cleanName} (${cleanId})`);
  };

  // Adiciona amigo por ID (manual ou sugestão)
  const addFriendById = (rawId, presetInfo = null) => {
    const formattedId = normalizeUserId(rawId);
    if (!formattedId || formattedId.length < 3) {
      setFriendFeedback({ type: 'error', text: 'Digite um ID válido para adicionar.' });
      return;
    }

    if (formattedId === currentUser.userId) {
      setFriendFeedback({ type: 'error', text: 'Você não pode adicionar o seu próprio ID.' });
      return;
    }

    const alreadyFriend = friends.some(
      (f) => f.userId.toUpperCase() === formattedId
    );
    if (alreadyFriend) {
      setFriendFeedback({ type: 'error', text: `O ID ${formattedId} já está na sua lista de amigos.` });
      return;
    }

    const knownMember =
      presetInfo ||
      SUGGESTED_IDS.find((s) => s.userId.toUpperCase() === formattedId) ||
      INITIAL_MEMBERS.find((m) => m.userId?.toUpperCase() === formattedId);

    const derivedName =
      knownMember?.name ||
      `Usuário ${formattedId.replace(/^#/, '')}`;
    const derivedAvatar =
      knownMember?.avatar ||
      derivedName
        .split(' ')
        .filter(Boolean)
        .map((p) => p[0])
        .join('')
        .substring(0, 2)
        .toUpperCase() ||
      'ID';

    const newFriend = {
      id: `fr-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      name: derivedName,
      userId: formattedId,
      avatar: derivedAvatar,
      status: knownMember?.status || 'online',
      activity: knownMember?.activity || 'Conectado via ID',
    };

    setFriends((prev) => [newFriend, ...prev]);
    setFriendIdInput('');
    setFriendFeedback({
      type: 'success',
      text: `${derivedName} (${formattedId}) adicionado aos seus amigos!`,
    });
    showToast(`Amigo ${derivedName} adicionado!`);
  };

  const handleAddFriendSubmit = (e) => {
    e.preventDefault();
    addFriendById(friendIdInput);
  };

  const handleRemoveFriend = (friendId, friendName) => {
    setFriends((prev) => prev.filter((f) => f.id !== friendId));
    setFriendFeedback({ type: 'success', text: `${friendName} removido da lista de amigos.` });
    showToast(`${friendName} removido dos amigos`);
  };

  // Chama amigo diretamente para uma sala de call do servidor atual
  const handleCallFriend = (friend) => {
    const voiceCh =
      currentServer.channels.find((c) => c.type === 'voice') ||
      currentServer.channels[0];
    if (voiceCh) {
      joinVoiceChannel(currentServer.id, voiceCh);
      showToast(`Chamando ${friend.name} (${friend.userId}) para "${voiceCh.name}"...`);
    }
  };

  // Envia convite do servidor ativo no chat de texto para o amigo
  const handleInviteFriendToServer = (friend) => {
    const textCh =
      currentServer.channels.find((c) => c.type === 'text') ||
      currentServer.channels[0];
    if (!textCh) return;

    const inviteMsg = {
      id: `m-${Date.now()}`,
      senderId: 'u-me',
      senderName: currentUser.name,
      avatar: currentUser.avatar,
      role: 'Admin',
      timestamp: 'Agora mesmo',
      content: `Convite enviado para ${friend.name} (${friend.userId}) participar do servidor "${currentServer.name}"!`,
      reactions: [{ symbol: '⚡', count: 1, reacted: true }],
    };

    setMessages((prev) => ({
      ...prev,
      [textCh.id]: [...(prev[textCh.id] || []), inviteMsg],
    }));
    setActiveView({ type: 'channel', id: textCh.id });
    showToast(`Convite para ${friend.name} enviado em #${textCh.name}!`);
  };

  // Simular atividade de fala na chamada
  useEffect(() => {
    if (!activeVoiceChannel) return;
    const interval = setInterval(() => {
      const candidates = ['u-1', 'u-2', 'u-4'];
      if (!isMicMuted) candidates.push('u-me');
      const randomSpeaker = candidates[Math.floor(Math.random() * candidates.length)];
      setSpeakingUsers(Math.random() > 0.35 ? [randomSpeaker] : []);
    }, 1800);
    return () => clearInterval(interval);
  }, [activeVoiceChannel, isMicMuted]);

  // Vincular stream de câmera ao elemento <video>
  useEffect(() => {
    if (localVideoRef.current && cameraStream) {
      localVideoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream, isCameraOn, activeVoiceChannel]);

  // Vincular stream de tela ao elemento <video>
  useEffect(() => {
    if (screenVideoRef.current && screenStream) {
      screenVideoRef.current.srcObject = screenStream;
    }
  }, [screenStream, isScreenSharing, activeVoiceChannel]);

  const currentServer = servers.find((s) => s.id === activeServerId) || servers[0];
  const currentChannel = currentServer?.channels.find((c) => c.id === activeView.id);

  // --- FUNÇÕES DE CHAMADA E MÍDIA ---
  const joinVoiceChannel = (serverId, channel) => {
    setActiveVoiceChannel({
      serverId,
      channelId: channel.id,
      name: channel.name,
    });
    setActiveView({ type: 'channel', id: channel.id });
    showToast(`Conectado à sala "${channel.name}"`);
  };

  const leaveVoiceChannel = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
    }
    if (screenStream) {
      screenStream.getTracks().forEach((t) => t.stop());
      setScreenStream(null);
    }
    setIsCameraOn(false);
    setIsScreenSharing(false);
    setSimulatedScreenMode(false);
    setActiveVoiceChannel(null);
    const firstText = currentServer.channels.find((c) => c.type === 'text');
    if (firstText) setActiveView({ type: 'channel', id: firstText.id });
    showToast('Você saiu da chamada.');
  };

  const toggleCamera = async () => {
    if (isCameraOn) {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
        setCameraStream(null);
      }
      setIsCameraOn(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        setCameraStream(stream);
        setIsCameraOn(true);
        showToast('Câmera ativada');
      } catch (err) {
        setIsCameraOn(true);
        showToast('Câmera simulada ativada');
      }
    }
  };

  const toggleScreenShare = async () => {
    if (isScreenSharing) {
      if (screenStream) {
        screenStream.getTracks().forEach((t) => t.stop());
        setScreenStream(null);
      }
      setIsScreenSharing(false);
      setSimulatedScreenMode(false);
      showToast('Compartilhamento de tela encerrado');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      stream.getVideoTracks()[0].onended = () => {
        setIsScreenSharing(false);
        setScreenStream(null);
      };
      setScreenStream(stream);
      setIsScreenSharing(true);
      setSimulatedScreenMode(false);
      showToast('Transmitindo sua tela ao vivo!');
    } catch (err) {
      setIsScreenSharing(true);
      setSimulatedScreenMode(true);
      showToast('Modo de demonstração de tela compartilhada ativado');
    }
  };

  // --- FUNÇÕES DE CHAT ---
  const handleSendMessage = (e, customChannelId = null) => {
    e.preventDefault();
    const targetId = customChannelId || activeView.id;
    if (!messageInput.trim()) return;

    const newMsg = {
      id: `m-${Date.now()}`,
      senderId: 'u-me',
      senderName: currentUser.name,
      avatar: currentUser.avatar,
      role: 'Admin',
      timestamp: 'Agora mesmo',
      content: messageInput.trim(),
      reactions: [],
    };

    setMessages((prev) => ({
      ...prev,
      [targetId]: [...(prev[targetId] || []), newMsg],
    }));
    setMessageInput('');
  };

  const toggleReaction = (channelId, msgId, symbol) => {
    setMessages((prev) => {
      const list = prev[channelId] || [];
      return {
        ...prev,
        [channelId]: list.map((msg) => {
          if (msg.id !== msgId) return msg;
          const existing = msg.reactions.find((r) => r.symbol === symbol);
          if (existing) {
            return {
              ...msg,
              reactions: msg.reactions
                .map((r) =>
                  r.symbol === symbol
                    ? { ...r, count: r.reacted ? r.count - 1 : r.count + 1, reacted: !r.reacted }
                    : r
                )
                .filter((r) => r.count > 0),
            };
          }
          return {
            ...msg,
            reactions: [...msg.reactions, { symbol, count: 1, reacted: true }],
          };
        }),
      };
    });
  };

  // --- FUNÇÕES DE SERVIDOR E CANAIS ---
  const handleCreateServer = (e) => {
    e.preventDefault();
    if (!newServerName.trim()) return;
    const id = `srv-${Date.now()}`;
    const initials = newServerName
      .trim()
      .split(' ')
      .map((w) => w[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const created = {
      id,
      name: newServerName.trim(),
      initials: initials || 'NX',
      channels: [
        { id: `ch-${Date.now()}-1`, name: 'geral', type: 'text', unread: false },
        { id: `vc-${Date.now()}-2`, name: 'Sala Principal', type: 'voice' },
      ],
    };

    setServers((prev) => [...prev, created]);
    setActiveServerId(id);
    setActiveView({ type: 'channel', id: created.channels[0].id });
    setNewServerName('');
    setIsCreateServerOpen(false);
    showToast(`Servidor "${created.name}" criado!`);
  };

  const handleCreateChannel = (e) => {
    e.preventDefault();
    if (!newChannelName.trim()) return;
    const formattedName =
      newChannelType === 'text'
        ? newChannelName.trim().toLowerCase().replace(/\s+/g, '-')
        : newChannelName.trim();

    const newCh = {
      id: `${newChannelType === 'text' ? 'ch' : 'vc'}-${Date.now()}`,
      name: formattedName,
      type: newChannelType,
      unread: false,
    };

    setServers((prev) =>
      prev.map((srv) =>
        srv.id === activeServerId ? { ...srv, channels: [...srv.channels, newCh] } : srv
      )
    );
    setNewChannelName('');
    setIsCreateChannelOpen(false);
    if (newCh.type === 'text') {
      setActiveView({ type: 'channel', id: newCh.id });
    }
    showToast(`Canal "${formattedName}" criado!`);
  };

  // --- FUNÇÕES DE REUNIÕES ---
  const handleScheduleMeeting = (e) => {
    e.preventDefault();
    if (!newMeeting.title.trim()) return;

    const targetServer = servers.find((s) => s.id === newMeeting.serverId) || currentServer;
    const targetVoice = targetServer.channels.find((c) => c.type === 'voice') || targetServer.channels[0];
    const targetText = targetServer.channels.find((c) => c.type === 'text');

    const createdMeeting = {
      id: `meet-${Date.now()}`,
      title: newMeeting.title.trim(),
      date: newMeeting.date,
      time: newMeeting.time,
      duration: newMeeting.duration,
      serverId: targetServer.id,
      serverName: targetServer.name,
      channelId: targetVoice?.id || 'vc-1',
      channelName: targetVoice?.name || 'Sala de Reunião',
      description: newMeeting.description.trim() || 'Reunião agendada via NexusCall.',
      organizer: 'Você (Lucas Silva)',
      participants: ['LS', 'MC', 'RM'],
      link: `https://nexuscall.app/sala/${Math.random().toString(36).substring(2, 8)}`,
    };

    setMeetings((prev) => [createdMeeting, ...prev]);

    if (targetText) {
      const announceMsg = {
        id: `m-${Date.now()}`,
        senderId: 'u-me',
        senderName: currentUser.name,
        avatar: currentUser.avatar,
        role: 'Admin',
        timestamp: 'Agora mesmo',
        isMeetingCard: true,
        meetingData: createdMeeting,
        content: `Nova reunião agendada: ${createdMeeting.title} (${createdMeeting.date} às ${createdMeeting.time}).`,
        reactions: [{ symbol: '⚡', count: 1, reacted: true }],
      };
      setMessages((prev) => ({
        ...prev,
        [targetText.id]: [...(prev[targetText.id] || []), announceMsg],
      }));
    }

    setIsMeetingModalOpen(false);
    setNewMeeting({
      title: '',
      date: '2026-12-05',
      time: '17:00',
      duration: '30 min',
      serverId: currentServer.id,
      description: '',
    });
    showToast('Reunião agendada e notificada no servidor!');
  };

  const copyInviteLink = (id, link) => {
    navigator.clipboard?.writeText(link);
    setCopiedId(id);
    showToast('Link da reunião copiado!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const callParticipants = activeVoiceChannel
    ? [
        {
          id: 'u-me',
          name: `${currentUser.name} (${currentUser.userId})`,
          avatar: currentUser.avatar,
          isMuted: isMicMuted,
          isSpeaking: speakingUsers.includes('u-me') && !isMicMuted,
          hasVideo: isCameraOn,
          isLocal: true,
        },
        {
          id: 'u-1',
          name: 'Mariana Costa',
          avatar: 'MC',
          isMuted: false,
          isSpeaking: speakingUsers.includes('u-1'),
          hasVideo: false,
        },
        {
          id: 'u-2',
          name: 'Rafael Mendes',
          avatar: 'RM',
          isMuted: false,
          isSpeaking: speakingUsers.includes('u-2'),
          hasVideo: false,
        },
      ]
    : [];

  return (
    <div className="flex h-screen w-full bg-black text-white font-sans overflow-hidden select-none">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-white text-black border border-black px-5 py-2.5 rounded-full flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider shadow-lg">
          <LightningBoltSVG className="w-4 h-4 fill-black" />
          <span>{toast}</span>
        </div>
      )}

      {/* 1. BARRA LATERAL DE SERVIDORES (EXTREMA ESQUERDA) */}
      <aside className="w-[76px] bg-black flex flex-col items-center py-3.5 gap-3 border-r border-white shrink-0 z-20">
        {/* Identidade / Logo NexusCall com Raio Minimalista */}
        <div
          title="NexusCall — Energia & Comunicação"
          className="w-12 h-12 rounded-full bg-black border border-white flex flex-col items-center justify-center relative"
        >
          <LightningBoltSVG className="w-5 h-5 text-white" />
          <span className="text-[8px] font-mono tracking-widest uppercase">NX</span>
        </div>

        {/* Botão Amigos & IDs */}
        <button
          onClick={() => setActiveView({ type: 'friends', id: 'all' })}
          title="Amigos e IDs"
          className={`group relative w-12 h-12 rounded-2xl border border-white flex items-center justify-center transition-all duration-200 ${
            activeView.type === 'friends'
              ? 'bg-white text-black rounded-full'
              : 'bg-black text-white hover:bg-white hover:text-black hover:rounded-full'
          }`}
        >
          <UserPlus className="w-5 h-5" />
          {activeView.type === 'friends' && (
            <span className="absolute -left-2 w-1.5 h-6 rounded-full bg-white" />
          )}
        </button>

        {/* Botão Agenda & Reuniões */}
        <button
          onClick={() => setActiveView({ type: 'meetings', id: 'all' })}
          title="Central de Reuniões & Agenda"
          className={`group relative w-12 h-12 rounded-2xl border border-white flex items-center justify-center transition-all duration-200 ${
            activeView.type === 'meetings'
              ? 'bg-white text-black rounded-full'
              : 'bg-black text-white hover:bg-white hover:text-black hover:rounded-full'
          }`}
        >
          <Calendar className="w-5 h-5" />
          {activeView.type === 'meetings' && (
            <span className="absolute -left-2 w-1.5 h-6 rounded-full bg-white" />
          )}
        </button>

        {/* Divisor com Raio */}
        <div className="w-10 flex items-center gap-1 my-0.5">
          <div className="h-[1px] flex-1 bg-white rounded-full" />
          <Zap className="w-2.5 h-2.5 text-white" />
          <div className="h-[1px] flex-1 bg-white rounded-full" />
        </div>

        {/* Lista de Servidores / Grupos */}
        <div className="flex-1 flex flex-col gap-3 overflow-y-auto w-full items-center py-1">
          {servers.map((srv) => {
            const isSelected = activeServerId === srv.id && activeView.type !== 'meetings';
            return (
              <button
                key={srv.id}
                onClick={() => {
                  setActiveServerId(srv.id);
                  const firstCh = srv.channels[0];
                  if (firstCh) setActiveView({ type: 'channel', id: firstCh.id });
                }}
                title={srv.name}
                className="group relative flex items-center justify-center w-full"
              >
                <span
                  className={`absolute left-1 w-1.5 rounded-full bg-white transition-all duration-200 ${
                    isSelected ? 'h-8' : 'h-0 group-hover:h-4'
                  }`}
                />
                <div
                  className={`w-12 h-12 border border-white flex items-center justify-center text-sm font-mono font-bold tracking-wider transition-all duration-200 ${
                    isSelected
                      ? 'bg-white text-black rounded-full'
                      : 'bg-black text-white rounded-2xl group-hover:bg-white group-hover:text-black group-hover:rounded-full'
                  }`}
                >
                  <span>{srv.initials}</span>
                </div>
              </button>
            );
          })}

          {/* Botão Criar Novo Servidor / Grupo */}
          <button
            onClick={() => setIsCreateServerOpen(true)}
            title="Criar um Servidor ou Grupo"
            className="w-12 h-12 rounded-full border border-dashed border-white bg-black text-white hover:bg-white hover:text-black hover:border-solid flex items-center justify-center transition-all duration-200 mt-1"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* 2. BARRA DE CANAIS E NAVEGAÇÃO DO SERVIDOR */}
      <aside className="w-60 sm:w-64 bg-black flex flex-col shrink-0 border-r border-white">
        {/* Header do Servidor */}
        <header className="h-14 px-4 flex items-center justify-between border-b border-white shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <LightningBoltSVG className="w-4 h-4 shrink-0" />
            <h1 className="font-bold truncate text-sm uppercase tracking-wider">
              {activeView.type === 'meetings'
                ? 'Agenda & Reuniões'
                : activeView.type === 'friends'
                  ? 'Amigos & IDs'
                  : currentServer?.name}
            </h1>
          </div>
          <ChevronDown className="w-4 h-4 shrink-0" />
        </header>

        {/* Conteúdo da Barra Lateral */}
        <div className="flex-1 overflow-y-auto px-3 py-3.5 space-y-4">
          {/* Atalho Destaque para Amigos por ID */}
          <button
            onClick={() => setActiveView({ type: 'friends', id: 'all' })}
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full border border-white text-xs font-bold uppercase tracking-wider transition ${
              activeView.type === 'friends'
                ? 'bg-white text-black'
                : 'bg-black text-white hover:bg-white hover:text-black'
            }`}
          >
            <div className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              <span>Amigos</span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-mono border ${
                activeView.type === 'friends'
                  ? 'border-black bg-black text-white'
                  : 'border-white bg-white text-black'
              }`}
            >
              {friends.length}
            </span>
          </button>

          {/* Atalho Destaque para Agendar Reunião */}
          <button
            onClick={() => setActiveView({ type: 'meetings', id: 'all' })}
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full border border-white text-xs font-bold uppercase tracking-wider transition ${
              activeView.type === 'meetings'
                ? 'bg-white text-black'
                : 'bg-black text-white hover:bg-white hover:text-black'
            }`}
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Reuniões</span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-mono border ${
                activeView.type === 'meetings'
                  ? 'border-black bg-black text-white'
                  : 'border-white bg-white text-black'
              }`}
            >
              {meetings.length}
            </span>
          </button>

          <LightningDivider />

          {/* Canais de Texto do Servidor */}
          <div>
            <div className="flex items-center justify-between px-1 mb-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-white">
                Canais de Texto
              </span>
              <button
                type="button"
                onClick={() => {
                  setNewChannelType('text');
                  setIsCreateChannelOpen(true);
                }}
                title="Criar Canal de Texto"
                className="p-1 rounded-full border border-white text-white hover:bg-white hover:text-black transition"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-1">
              {(currentServer?.channels || [])
                .filter((ch) => ch.type === 'text')
                .map((ch) => {
                  const isActive = activeView.type === 'channel' && activeView.id === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveView({ type: 'channel', id: ch.id })}
                      className={`w-full flex items-center justify-between px-3.5 py-2 rounded-full border text-xs font-mono transition ${
                        isActive
                          ? 'border-white bg-white text-black font-bold'
                          : 'border-transparent bg-black text-white hover:border-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Hash className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{ch.name}</span>
                      </span>
                      {ch.unread && !isActive && (
                        <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                      )}
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Canais de Voz / Call do Servidor */}
          <div>
            <div className="flex items-center justify-between px-1 mb-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-white">
                Calls & Tela
              </span>
              <button
                type="button"
                onClick={() => {
                  setNewChannelType('voice');
                  setIsCreateChannelOpen(true);
                }}
                title="Criar Canal de Voz"
                className="p-1 rounded-full border border-white text-white hover:bg-white hover:text-black transition"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-1">
              {(currentServer?.channels || [])
                .filter((ch) => ch.type === 'voice')
                .map((ch) => {
                  const isConnected = activeVoiceChannel?.channelId === ch.id;
                  const isViewing = activeView.type === 'channel' && activeView.id === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => joinVoiceChannel(currentServer.id, ch)}
                      className={`w-full flex items-center justify-between px-3.5 py-2 rounded-full border text-xs font-mono transition ${
                        isConnected || isViewing
                          ? 'border-white bg-white text-black font-bold'
                          : 'border-transparent bg-black text-white hover:border-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Volume2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{ch.name}</span>
                      </span>
                      {isConnected && (
                        <LightningBoltSVG className="w-3.5 h-3.5 shrink-0 fill-black" />
                      )}
                    </button>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Rodapé do Perfil do Usuário com ID Exclusivo */}
        <div className="min-h-[72px] bg-black px-3 py-2.5 flex items-center justify-between gap-2 border-t border-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative shrink-0">
              <div className="w-9 h-9 rounded-full border border-white bg-white text-black flex items-center justify-center text-xs font-mono font-bold">
                {currentUser.avatar}
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-white border border-black" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <button
                  type="button"
                  onClick={() => handleCopyUserId(currentUser.userId, 'footer-id')}
                  title="Copiar seu ID"
                  className="text-[10px] font-mono uppercase bg-white text-black px-2 py-0.5 rounded-full font-bold truncate hover:bg-black hover:text-white border border-white transition"
                >
                  {copiedIdKey === 'footer-id' ? 'COPIADO!' : currentUser.userId}
                </button>
                <button
                  type="button"
                  onClick={openProfileModal}
                  title="Editar Nome e ID"
                  className="p-1 rounded-full border border-white text-white hover:bg-white hover:text-black transition shrink-0"
                >
                  <Edit3 className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setIsMicMuted(!isMicMuted)}
              title={isMicMuted ? 'Ativar Microfone' : 'Silenciar Microfone'}
              className={`p-2 rounded-full border border-white transition ${
                isMicMuted
                  ? 'bg-white text-black'
                  : 'bg-black text-white hover:bg-white hover:text-black'
              }`}
            >
              {isMicMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setIsDeafened(!isDeafened)}
              title={isDeafened ? 'Ativar Áudio' : 'Desativar Áudio'}
              className={`p-2 rounded-full border border-white transition ${
                isDeafened
                  ? 'bg-white text-black'
                  : 'bg-black text-white hover:bg-white hover:text-black'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* 3. ÁREA PRINCIPAL (PALCO: CHAT, CALL DE VÍDEO/TELA, AMIGOS OU AGENDA DE REUNIÕES) */}
      <main className="flex-1 bg-black flex flex-col min-w-0">
        {/* --- MODO 0: CENTRAL DE AMIGOS & IDs --- */}
        {activeView.type === 'friends' ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            <header className="h-14 px-6 flex items-center justify-between border-b border-white shrink-0">
              <div className="flex items-center gap-2.5">
                <LightningBoltSVG className="w-5 h-5 text-white" />
                <h2 className="font-bold text-white uppercase tracking-wider text-sm">
                  Amigos & Identidade por ID
                </h2>
              </div>
              <button
                type="button"
                onClick={openProfileModal}
                className="bg-black text-white border border-white hover:bg-white hover:text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Editar Meu ID</span>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Cartão do Meu ID + Adicionar Amigo por ID */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Meu ID Exclusivo */}
                <div className="lg:col-span-5 bg-black border border-white rounded-3xl p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-white text-black px-3 py-1 rounded-full inline-flex items-center gap-1">
                      <LightningBoltSVG className="w-3 h-3 fill-black" />
                      SEU ID EXCLUSIVO
                    </span>
                    <h3 className="text-base font-bold text-white mt-3">
                      {currentUser.name}
                    </h3>
                    <p className="text-xs text-white mt-1">
                      Compartilhe seu ID para que outros usuários adicionem você na lista de amigos.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border border-white rounded-full px-4 py-2.5">
                    <span className="text-sm font-mono font-bold tracking-wider text-white">
                      {currentUser.userId}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyUserId(currentUser.userId, 'card-id')}
                        className="bg-white text-black border border-white hover:bg-black hover:text-white px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                      >
                        {copiedIdKey === 'card-id' ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Adicionar Amigo por ID */}
                <div className="lg:col-span-7 bg-black border border-white rounded-3xl p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest border border-white text-white px-3 py-1 rounded-full inline-flex items-center gap-1">
                      <UserPlus className="w-3 h-3" />
                      ADICIONAR POR ID
                    </span>
                    <h3 className="text-base font-bold text-white mt-3">
                      Conectar com um amigo usando o ID
                    </h3>
                    <p className="text-xs text-white mt-1">
                      Digite o código do seu amigo (ex.: #VOLT-2049, #SPARK-7710, #BOLT-3318 ou qualquer ID personalizado).
                    </p>
                  </div>

                  <form onSubmit={handleAddFriendSubmit} className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={friendIdInput}
                        onChange={(e) => {
                          setFriendIdInput(e.target.value);
                          if (friendFeedback) setFriendFeedback(null);
                        }}
                        placeholder="Ex: #VOLT-2049 ou #MEU-AMIGO"
                        className="flex-1 bg-black text-white placeholder-white text-sm font-mono uppercase px-4 py-2.5 rounded-full border border-white focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="bg-white text-black border border-white hover:bg-black hover:text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition shrink-0"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Adicionar</span>
                      </button>
                    </div>

                    {friendFeedback && (
                      <div className="border border-white rounded-full px-4 py-2 text-xs font-mono flex items-center gap-2 text-white">
                        <LightningBoltSVG className="w-3.5 h-3.5 shrink-0" />
                        <span>{friendFeedback.text}</span>
                      </div>
                    )}
                  </form>
                </div>
              </div>

              <LightningDivider label="Lista de Amigos" />

              {/* Lista de Amigos Adicionados */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-4">
                  Seus Amigos ({friends.length})
                </h3>

                {friends.length === 0 ? (
                  <div className="border border-white rounded-3xl p-8 text-center space-y-2">
                    <LightningBoltSVG className="w-7 h-7 mx-auto text-white" />
                    <p className="text-sm font-bold text-white">Nenhum amigo adicionado ainda</p>
                    <p className="text-xs text-white">
                      Use o campo acima ou clique em um dos IDs rápidos para adicionar amigos.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {friends.map((friend) => (
                      <div
                        key={friend.id}
                        className="bg-black border border-white rounded-3xl p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="relative shrink-0">
                              <div className="w-11 h-11 rounded-full border border-white bg-white text-black flex items-center justify-center text-xs font-mono font-bold">
                                {friend.avatar}
                              </div>
                              <span
                                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border border-white ${
                                  friend.status === 'online' || friend.status === 'in-call'
                                    ? 'bg-white'
                                    : 'bg-black'
                                }`}
                              />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-sm font-bold text-white truncate">
                                {friend.name}
                              </h4>
                              <div className="flex items-center gap-2 mt-1 flex-wrap">
                                <button
                                  type="button"
                                  onClick={() => handleCopyUserId(friend.userId, friend.id)}
                                  title="Copiar ID do amigo"
                                  className="text-[11px] font-mono border border-white rounded-full px-2.5 py-0.5 text-white hover:bg-white hover:text-black transition"
                                >
                                  {copiedIdKey === friend.id ? 'COPIADO' : friend.userId}
                                </button>
                                <span className="text-[10px] font-mono uppercase border border-white rounded-full px-2.5 py-0.5 text-white inline-flex items-center gap-1">
                                  {friend.status === 'in-call' && (
                                    <LightningBoltSVG className="w-2.5 h-2.5" />
                                  )}
                                  {friend.status === 'in-call'
                                    ? 'EM CALL'
                                    : friend.status === 'online'
                                      ? 'ONLINE'
                                      : friend.status === 'idle'
                                        ? 'AUSENTE'
                                        : 'OFFLINE'}
                                </span>
                              </div>
                              <p className="text-[11px] font-mono text-white mt-1.5 truncate">
                                {friend.activity}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemoveFriend(friend.id, friend.name)}
                            title="Remover amigo"
                            className="p-2 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black transition shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="pt-3 border-t border-white flex flex-wrap items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleInviteFriendToServer(friend)}
                            className="px-3.5 py-2 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Convidar p/ Servidor</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCallFriend(friend)}
                            className="px-4 py-2 rounded-full border border-white bg-white text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Chamar p/ Call</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <LightningDivider label="IDs Rápidos para Testar" />

              {/* Sugestões de IDs para Teste Rápido */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-3">
                  Sugestões de IDs Prontos
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {SUGGESTED_IDS.map((sug) => {
                    const isAlreadyAdded = friends.some(
                      (f) => f.userId.toUpperCase() === sug.userId.toUpperCase()
                    );
                    return (
                      <div
                        key={sug.userId}
                        className="bg-black border border-white rounded-2xl p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white truncate">
                              {sug.name}
                            </span>
                            <LightningBoltSVG className="w-3.5 h-3.5 text-white shrink-0" />
                          </div>
                          <p className="text-xs font-mono text-white mt-1">{sug.userId}</p>
                        </div>

                        <button
                          type="button"
                          disabled={isAlreadyAdded}
                          onClick={() => addFriendById(sug.userId, sug)}
                          className={`w-full py-1.5 rounded-full border border-white text-xs font-bold uppercase tracking-wider transition ${
                            isAlreadyAdded
                              ? 'bg-black text-white opacity-60 cursor-default'
                              : 'bg-white text-black hover:bg-black hover:text-white'
                          }`}
                        >
                          {isAlreadyAdded ? 'Já Adicionado' : 'Adicionar ID'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : activeView.type === 'meetings' ? (
          /* --- MODO A: CENTRAL DE REUNIÕES E AGENDAMENTO --- */
          <div className="flex-1 flex flex-col overflow-hidden">
            <header className="h-14 px-6 flex items-center justify-between border-b border-white shrink-0">
              <div className="flex items-center gap-2.5">
                <LightningBoltSVG className="w-5 h-5 text-white" />
                <h2 className="font-bold text-white uppercase tracking-wider text-sm">
                  Agendamento e Salas de Reunião
                </h2>
              </div>
              <button
                onClick={() => setIsMeetingModalOpen(true)}
                className="bg-white text-black border border-white hover:bg-black hover:text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Agendar Reunião</span>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Banner de Reunião Instantânea com Raios Geométricos */}
              <div className="relative bg-black border border-white rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden">
                {/* Detalhe SVG de Raio Minimalista no Canto */}
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  className="absolute right-40 -top-4 w-32 h-32 text-white pointer-events-none"
                >
                  <path
                    d="M70 5L25 65h35l-8 50 45-60H62L70 5z"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="relative z-10">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-white text-black px-3 py-1 rounded-full inline-flex items-center gap-1">
                    <LightningBoltSVG className="w-3 h-3 fill-black" />
                    CALL INSTANTÂNEA
                  </span>
                  <h3 className="text-lg font-bold text-white mt-3">
                    Precisa conversar ou transmitir tela agora?
                  </h3>
                  <p className="text-xs text-white mt-1 max-w-lg">
                    Inicie uma sala imediata com áudio, vídeo e transmissão de tela monocromática de latência zero.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const voiceCh =
                      currentServer.channels.find((c) => c.type === 'voice') ||
                      currentServer.channels[0];
                    joinVoiceChannel(currentServer.id, voiceCh);
                  }}
                  className="relative z-10 bg-white text-black border border-white hover:bg-black hover:text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition shrink-0"
                >
                  <LightningBoltSVG className="w-4 h-4" />
                  <span>Iniciar Call Agora</span>
                </button>
              </div>

              <LightningDivider label="Agenda Ativa" />

              {/* Lista de Reuniões Agendadas */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-4">
                  Próximas Reuniões ({meetings.length})
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {meetings.map((meet) => (
                    <div
                      key={meet.id}
                      className="bg-black border border-white rounded-3xl p-6 flex flex-col justify-between transition"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-mono uppercase border border-white rounded-full px-3 py-0.5 text-white">
                            {meet.serverName} • #{meet.channelName}
                          </span>
                          <span className="text-xs font-mono text-white flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {meet.duration}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-white mt-3.5 flex items-center gap-2">
                          <LightningBoltSVG className="w-4 h-4 shrink-0" />
                          <span>{meet.title}</span>
                        </h4>
                        <p className="text-xs text-white mt-1.5 leading-relaxed">
                          {meet.description}
                        </p>

                        <div className="inline-flex items-center gap-4 mt-4 text-xs font-mono text-white border border-white rounded-full px-4 py-1.5">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{meet.date}</span>
                          </div>
                          <span>•</span>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{meet.time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white flex items-center justify-between gap-2">
                        <div className="flex items-center -space-x-1.5">
                          {meet.participants.map((initials, idx) => (
                            <div
                              key={idx}
                              className="w-8 h-8 rounded-full border border-white bg-black text-white flex items-center justify-center text-[10px] font-mono font-bold"
                            >
                              {initials}
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => copyInviteLink(meet.id, meet.link)}
                            className="px-3.5 py-2 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                          >
                            {copiedId === meet.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Copiado</span>
                              </>
                            ) : (
                              <>
                                <Link2 className="w-3.5 h-3.5" />
                                <span>Convite</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => {
                              setActiveServerId(meet.serverId);
                              joinVoiceChannel(meet.serverId, {
                                id: meet.channelId,
                                name: meet.channelName,
                              });
                            }}
                            className="px-4 py-2 rounded-full border border-white bg-white text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Entrar</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : currentChannel?.type === 'voice' || activeVoiceChannel?.channelId === activeView.id ? (
          /* --- MODO B: PALCO DA CALL DE ÁUDIO, VÍDEO E COMPARTILHAMENTO DE TELA --- */
          <div className="flex-1 flex flex-col bg-black overflow-hidden">
            {/* Header da Sala de Call */}
            <header className="h-14 px-5 flex items-center justify-between bg-black border-b border-white shrink-0">
              <div className="flex items-center gap-2.5">
                <LightningBoltSVG className="w-4 h-4 text-white" />
                <h2 className="font-bold text-white text-sm uppercase tracking-wider">
                  {activeVoiceChannel?.name || currentChannel?.name}
                </h2>
                <span className="text-[11px] font-mono border border-white rounded-full px-3 py-0.5 text-white">
                  {callParticipants.length} CONECTADOS
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCallChatOpen(!callChatOpen)}
                  className={`px-4 py-1.5 rounded-full border border-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition ${
                    callChatOpen
                      ? 'bg-white text-black'
                      : 'bg-black text-white hover:bg-white hover:text-black'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Chat da Call</span>
                </button>
              </div>
            </header>

            {/* Área Central de Vídeo / Tela Compartilhada */}
            <div className="flex-1 flex overflow-hidden p-4 gap-4">
              <div className="flex-1 flex flex-col gap-4 min-w-0">
                {/* Palco de Compartilhamento de Tela (quando ativo) */}
                {isScreenSharing && (
                  <div className="flex-[2] bg-black border-2 border-white rounded-3xl overflow-hidden relative flex flex-col">
                    <div className="bg-white text-black px-4 py-2 flex items-center justify-between text-xs font-mono font-bold uppercase z-10">
                      <div className="flex items-center gap-2">
                        <LightningBoltSVG className="w-4 h-4 fill-black" />
                        <span>TRANSMISSÃO DE TELA AO VIVO</span>
                      </div>
                      <button
                        onClick={toggleScreenShare}
                        className="bg-black text-white rounded-full px-3 py-1 text-xs hover:opacity-80"
                      >
                        ENCERRAR TELA
                      </button>
                    </div>

                    {screenStream && !simulatedScreenMode ? (
                      <video
                        ref={screenVideoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-contain bg-black"
                      />
                    ) : (
                      /* Simulação interativa de tela compartilhada em Preto & Branco + Raios */
                      <div className="flex-1 bg-black p-6 flex flex-col justify-between relative overflow-hidden">
                        <div className="flex items-center justify-between border-b border-white pb-3">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-white" />
                            <span className="w-2.5 h-2.5 rounded-full border border-white" />
                            <span className="w-2.5 h-2.5 rounded-full border border-white" />
                            <span className="text-xs text-white ml-2 font-mono">
                              NEXUS_STREAM // TELA_PRINCIPAL.SYS
                            </span>
                          </div>
                          <span className="text-[11px] font-mono border border-white rounded-full text-white px-3 py-0.5">
                            1080P • 60 FPS
                          </span>
                        </div>

                        <div className="my-auto text-center max-w-md mx-auto space-y-3">
                          <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center mx-auto">
                            <LightningBoltSVG className="w-8 h-8 text-white" />
                          </div>
                          <h3 className="text-base font-mono font-bold uppercase tracking-widest text-white">
                            Transmissão de Tela Ativa
                          </h3>
                          <p className="text-xs text-white leading-relaxed">
                            Sua área de trabalho está sendo transmitida em tempo real para todos os participantes da sala.
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          <div className="h-14 rounded-2xl border border-white p-3 flex flex-col justify-between">
                            <div className="w-1/2 h-[2px] rounded-full bg-white" />
                            <div className="w-3/4 h-[1px] rounded-full bg-white" />
                          </div>
                          <div className="h-14 rounded-2xl border border-white p-3 flex flex-col justify-between">
                            <div className="w-2/3 h-[2px] rounded-full bg-white" />
                            <div className="w-1/2 h-[1px] rounded-full bg-white" />
                          </div>
                          <div className="h-14 rounded-2xl border border-white p-3 flex flex-col justify-between">
                            <div className="w-1/3 h-[2px] rounded-full bg-white" />
                            <div className="w-4/5 h-[1px] rounded-full bg-white" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Grade de Participantes */}
                <div
                  className={`grid gap-4 ${
                    isScreenSharing
                      ? 'grid-cols-3 h-36 shrink-0'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 flex-1'
                  }`}
                >
                  {callParticipants.map((p) => (
                    <div
                      key={p.id}
                      className={`relative bg-black rounded-3xl overflow-hidden flex flex-col items-center justify-center transition-all ${
                        p.isSpeaking
                          ? 'border-2 border-white'
                          : 'border border-white'
                      }`}
                    >
                      {/* Indicador de Raio quando o participante está falando */}
                      {p.isSpeaking && (
                        <div className="absolute top-3 right-3 bg-white text-black rounded-full px-3 py-1 text-[10px] font-mono font-bold uppercase flex items-center gap-1 z-10">
                          <LightningBoltSVG className="w-3 h-3 fill-black" />
                          <span>FALANDO</span>
                        </div>
                      )}

                      {/* Vídeo Real ou Avatar Monocromático */}
                      {p.isLocal && isCameraOn && cameraStream ? (
                        <video
                          ref={localVideoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-full object-cover grayscale contrast-125 scale-x-[-1]"
                        />
                      ) : p.isLocal && isCameraOn ? (
                        <div className="absolute inset-0 bg-black flex flex-col items-center justify-center">
                          <div className="w-20 h-20 rounded-full border-2 border-white bg-white text-black flex items-center justify-center text-2xl font-mono font-bold">
                            {p.avatar}
                          </div>
                          <span className="text-[10px] font-mono uppercase text-white mt-2.5 border border-white rounded-full px-3 py-0.5">
                            CÂMERA ATIVA
                          </span>
                        </div>
                      ) : (
                        <div
                          className={`${
                            isScreenSharing ? 'w-12 h-12 text-sm' : 'w-20 h-20 text-2xl'
                          } rounded-full border border-white flex items-center justify-center font-mono font-bold transition-all ${
                            p.isSpeaking
                              ? 'bg-white text-black scale-105'
                              : 'bg-black text-white'
                          }`}
                        >
                          {p.avatar}
                        </div>
                      )}

                      {/* Etiqueta com Nome e Status do Microfone */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="bg-black border border-white rounded-full text-white text-xs font-mono px-3 py-1 truncate">
                          {p.name}
                        </span>
                        {p.isMuted && (
                          <span className="bg-white text-black border border-white rounded-full p-1.5 shrink-0">
                            <MicOff className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Lateral Rápido dentro da Call */}
              {callChatOpen && (
                <div className="w-80 bg-black border border-white rounded-3xl flex flex-col shrink-0 overflow-hidden">
                  <div className="p-3.5 border-b border-white flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                      <LightningBoltSVG className="w-3.5 h-3.5" />
                      Chat da Reunião
                    </span>
                    <button
                      onClick={() => setCallChatOpen(false)}
                      className="text-white hover:bg-white hover:text-black rounded-full p-1 transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                    {(messages['ch-1'] || []).map((m) => (
                      <div key={m.id} className="text-xs space-y-1 border border-white rounded-2xl p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{m.senderName}</span>
                          <span className="text-[10px] font-mono text-white">{m.timestamp}</span>
                        </div>
                        <p className="text-white">{m.content}</p>
                      </div>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => handleSendMessage(e, 'ch-1')}
                    className="p-2.5 border-t border-white flex gap-1.5"
                  >
                    <input
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Mensagem na call..."
                      className="flex-1 bg-black border border-white rounded-full text-xs text-white placeholder-white px-3.5 py-2 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-white text-black border border-white hover:bg-black hover:text-white rounded-full p-2 transition"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Controles Inferiores da Call */}
            <div className="py-3 bg-black border-t border-white flex items-center justify-center shrink-0">
              <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white bg-black">
                <button
                  onClick={() => setIsMicMuted(!isMicMuted)}
                  className={`p-3 rounded-full border border-white transition ${
                    isMicMuted
                      ? 'bg-white text-black'
                      : 'bg-black text-white hover:bg-white hover:text-black'
                  }`}
                  title={isMicMuted ? 'Ativar Microfone' : 'Mutar Microfone'}
                >
                  {isMicMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>

                <button
                  onClick={toggleCamera}
                  className={`p-3 rounded-full border border-white transition ${
                    isCameraOn
                      ? 'bg-white text-black'
                      : 'bg-black text-white hover:bg-white hover:text-black'
                  }`}
                  title={isCameraOn ? 'Desligar Câmera' : 'Ligar Câmera'}
                >
                  {isCameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>

                <button
                  onClick={toggleScreenShare}
                  className={`px-4 py-3 rounded-full border border-white transition flex items-center gap-2 font-bold uppercase tracking-wider text-xs ${
                    isScreenSharing
                      ? 'bg-white text-black'
                      : 'bg-black text-white hover:bg-white hover:text-black'
                  }`}
                  title="Compartilhar Tela"
                >
                  {isScreenSharing ? (
                    <>
                      <MonitorOff className="w-4 h-4" />
                      <span className="hidden sm:inline">Parar Tela</span>
                    </>
                  ) : (
                    <>
                      <Monitor className="w-4 h-4" />
                      <span className="hidden sm:inline">Transmitir Tela</span>
                    </>
                  )}
                </button>

                <button
                  onClick={leaveVoiceChannel}
                  className="px-5 py-3 rounded-full border border-white bg-white text-black hover:bg-black hover:text-white font-bold uppercase tracking-wider text-xs flex items-center gap-2 transition"
                  title="Sair da Chamada"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>Sair</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* --- MODO C: CANAL DE TEXTO (CHAT DO SERVIDOR) --- */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header do Canal de Texto */}
            <header className="h-14 px-5 flex items-center justify-between border-b border-white shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Hash className="w-4 h-4 text-white shrink-0" />
                <h2 className="font-bold text-white uppercase tracking-wider text-sm truncate">
                  {currentChannel?.name || 'geral'}
                </h2>
                <span className="hidden md:inline text-xs font-mono text-white border-l border-white pl-2.5 truncate">
                  {currentServer?.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const voiceCh = currentServer.channels.find((c) => c.type === 'voice');
                    if (voiceCh) joinVoiceChannel(currentServer.id, voiceCh);
                  }}
                  className="border border-white rounded-full bg-white text-black hover:bg-black hover:text-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                >
                  <LightningBoltSVG className="w-3.5 h-3.5" />
                  <span>Iniciar Call</span>
                </button>
                <button
                  onClick={() => setIsMeetingModalOpen(true)}
                  className="border border-white rounded-full bg-black text-white hover:bg-white hover:text-black px-4 py-1.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Agendar</span>
                </button>
              </div>
            </header>

            {/* Feed de Mensagens */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
              {/* Boas-vindas ao Canal com Raio Minimalista */}
              <div className="pb-5 border-b border-white">
                <div className="w-12 h-12 rounded-full border border-white bg-black flex items-center justify-center mb-3">
                  <LightningBoltSVG className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  #{currentChannel?.name || 'geral'}
                </h3>
                <p className="text-xs text-white mt-1">
                  Início do canal. Envie mensagens, compartilhe links ou agende reuniões com o grupo.
                </p>
              </div>

              {/* Lista de Mensagens */}
              {(messages[activeView.id] || []).map((msg) => (
                <div
                  key={msg.id}
                  className="group flex items-start gap-3.5 border border-transparent hover:border-white rounded-2xl p-3 transition"
                >
                  <div className="w-10 h-10 rounded-full border border-white bg-black text-white flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5">
                    {msg.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-white text-sm">
                        {msg.senderName}
                      </span>
                      <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border border-white text-white">
                        {msg.role}
                      </span>
                      <span className="text-[11px] font-mono text-white">{msg.timestamp}</span>
                    </div>

                    <p className="text-sm text-white mt-1.5 leading-relaxed break-words">
                      {msg.content}
                    </p>

                    {/* Card Embutido de Reunião Agendada (se houver) */}
                    {msg.isMeetingCard && msg.meetingData && (
                      <div className="mt-3 max-w-md bg-black border-2 border-white rounded-3xl p-5">
                        <div className="flex items-center justify-between text-[11px] font-mono uppercase text-white border-b border-white pb-2">
                          <span className="flex items-center gap-1.5 font-bold">
                            <LightningBoltSVG className="w-3.5 h-3.5" />
                            CONVITE DE REUNIÃO
                          </span>
                          <span>{msg.meetingData.duration}</span>
                        </div>
                        <h4 className="font-bold text-white text-sm mt-2.5">
                          {msg.meetingData.title}
                        </h4>
                        <p className="text-xs font-mono text-white mt-1">
                          DATA: {msg.meetingData.date} • HORA: {msg.meetingData.time}
                        </p>
                        <button
                          onClick={() =>
                            joinVoiceChannel(msg.meetingData.serverId, {
                              id: msg.meetingData.channelId,
                              name: msg.meetingData.channelName,
                            })
                          }
                          className="mt-3.5 bg-white text-black border border-white hover:bg-black hover:text-white rounded-full text-xs font-bold uppercase tracking-wider px-4 py-2 transition"
                        >
                          Participar da Sala
                        </button>
                      </div>
                    )}

                    {/* Reações Monocromáticas */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                      {msg.reactions.map((r) => (
                        <button
                          key={r.symbol}
                          onClick={() => toggleReaction(activeView.id, msg.id, r.symbol)}
                          className={`px-2.5 py-0.5 rounded-full text-xs font-mono flex items-center gap-1 border border-white transition ${
                            r.reacted
                              ? 'bg-white text-black font-bold'
                              : 'bg-black text-white hover:bg-white hover:text-black'
                          }`}
                        >
                          <span>{r.symbol}</span>
                          <span>{r.count}</span>
                        </button>
                      ))}
                      <button
                        onClick={() => toggleReaction(activeView.id, msg.id, '⚡')}
                        title="Reagir com ⚡"
                        className="opacity-0 group-hover:opacity-100 px-2.5 py-0.5 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black text-xs font-mono transition"
                      >
                        +⚡
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Campo de Envio de Mensagem */}
            <form onSubmit={(e) => handleSendMessage(e)} className="px-5 pb-5 pt-2 shrink-0">
              <div className="bg-black border border-white rounded-full px-4 py-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsMeetingModalOpen(true)}
                  title="Agendar Reunião neste canal"
                  className="text-white hover:bg-white hover:text-black rounded-full p-1.5 transition"
                >
                  <Calendar className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={`Escrever em #${currentChannel?.name || 'geral'}...`}
                  className="flex-1 bg-black text-sm text-white placeholder-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!messageInput.trim()}
                  className="bg-white text-black border border-white rounded-full disabled:opacity-40 hover:bg-black hover:text-white p-2 transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {/* 4. BARRA LATERAL DIREITA: MEMBROS ONLINE / OFFLINE */}
      <aside className="hidden lg:flex w-60 bg-black flex-col border-l border-white shrink-0">
        <div className="h-14 px-4 flex items-center border-b border-white">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-white">
            <Users className="w-4 h-4" />
            <span>Membros ({INITIAL_MEMBERS.length})</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-5">
          {['Admin', 'Moderador', 'Membros'].map((roleGroup) => {
            const groupMembers = INITIAL_MEMBERS.filter((m) => m.role === roleGroup);
            return (
              <div key={roleGroup}>
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-white px-2 mb-2 border-b border-white pb-1">
                  {roleGroup} — {groupMembers.length}
                </h4>
                <div className="space-y-1.5">
                  {groupMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-full border border-transparent hover:border-white transition cursor-pointer"
                    >
                      <div className="relative shrink-0">
                        <div
                          className={`w-8 h-8 rounded-full border border-white flex items-center justify-center text-xs font-mono font-bold ${
                            member.status === 'online'
                              ? 'bg-white text-black'
                              : 'bg-black text-white'
                          }`}
                        >
                          {member.avatar}
                        </div>
                        <span
                          className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-white ${
                            member.status === 'online' ? 'bg-white' : 'bg-black'
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <p className="text-xs font-bold text-white truncate">
                            {member.name}
                          </p>
                          {roleGroup === 'Admin' && (
                            <Crown className="w-3 h-3 text-white shrink-0" />
                          )}
                        </div>
                        {member.activity && (
                          <p className="text-[10px] font-mono text-white truncate">
                            {member.activity}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* --- MODAL 1: CRIAR SERVIDOR / GRUPO --- */}
      {isCreateServerOpen && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4">
          <div className="bg-black w-full max-w-md border-2 border-white rounded-3xl overflow-hidden">
            <div className="p-5 border-b border-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LightningBoltSVG className="w-4 h-4 text-white" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Criar Servidor / Grupo
                </h3>
              </div>
              <button
                onClick={() => setIsCreateServerOpen(false)}
                className="text-white hover:bg-white hover:text-black rounded-full p-1.5 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateServer} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-white mb-2">
                  Nome do Servidor
                </label>
                <input
                  type="text"
                  required
                  value={newServerName}
                  onChange={(e) => setNewServerName(e.target.value)}
                  placeholder="Ex: Squad Operações, Projeto X..."
                  className="w-full bg-black text-white placeholder-white text-sm px-4 py-3 rounded-full border border-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateServerOpen(false)}
                  className="px-4 py-2.5 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full border border-white bg-white text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  Criar Servidor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL 2: CRIAR CANAL DE TEXTO OU VOZ --- */}
      {isCreateChannelOpen && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4">
          <div className="bg-black w-full max-w-md border-2 border-white rounded-3xl overflow-hidden">
            <div className="p-5 border-b border-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LightningBoltSVG className="w-4 h-4 text-white" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Criar Novo Canal
                </h3>
              </div>
              <button
                onClick={() => setIsCreateChannelOpen(false)}
                className="text-white hover:bg-white hover:text-black rounded-full p-1.5 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateChannel} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setNewChannelType('text')}
                  className={`p-4 rounded-2xl border border-white text-left transition ${
                    newChannelType === 'text'
                      ? 'bg-white text-black'
                      : 'bg-black text-white hover:bg-white hover:text-black'
                  }`}
                >
                  <Hash className="w-4 h-4 mb-1.5" />
                  <p className="text-xs font-bold uppercase">Texto</p>
                  <p className="text-[11px]">Chat e links</p>
                </button>
                <button
                  type="button"
                  onClick={() => setNewChannelType('voice')}
                  className={`p-4 rounded-2xl border border-white text-left transition ${
                    newChannelType === 'voice'
                      ? 'bg-white text-black'
                      : 'bg-black text-white hover:bg-white hover:text-black'
                  }`}
                >
                  <Volume2 className="w-4 h-4 mb-1.5" />
                  <p className="text-xs font-bold uppercase">Voz & Tela</p>
                  <p className="text-[11px]">Calls e transmissão</p>
                </button>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-white mb-2">
                  Nome do Canal
                </label>
                <input
                  type="text"
                  required
                  value={newChannelName}
                  onChange={(e) => setNewChannelName(e.target.value)}
                  placeholder={newChannelType === 'text' ? 'ex: novidades' : 'ex: Sala 02'}
                  className="w-full bg-black text-white placeholder-white text-sm px-4 py-3 rounded-full border border-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateChannelOpen(false)}
                  className="px-4 py-2.5 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full border border-white bg-white text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  Criar Canal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL 3: AGENDAR NOVA REUNIÃO --- */}
      {isMeetingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4">
          <div className="bg-black w-full max-w-lg border-2 border-white rounded-3xl overflow-hidden">
            <div className="p-5 border-b border-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LightningBoltSVG className="w-4 h-4 text-white" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Agendar Nova Reunião
                </h3>
              </div>
              <button
                onClick={() => setIsMeetingModalOpen(false)}
                className="text-white hover:bg-white hover:text-black rounded-full p-1.5 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleScheduleMeeting} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-white mb-1.5">
                  Título da Reunião
                </label>
                <input
                  type="text"
                  required
                  value={newMeeting.title}
                  onChange={(e) => setNewMeeting({ ...newMeeting, title: e.target.value })}
                  placeholder="Ex: Alinhamento Semanal de Produto"
                  className="w-full bg-black text-white placeholder-white text-sm px-4 py-2.5 rounded-full border border-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-white mb-1.5">
                    Data
                  </label>
                  <input
                    type="date"
                    required
                    value={newMeeting.date}
                    onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })}
                    className="w-full bg-black text-white text-sm px-3.5 py-2 rounded-full border border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-white mb-1.5">
                    Horário
                  </label>
                  <input
                    type="time"
                    required
                    value={newMeeting.time}
                    onChange={(e) => setNewMeeting({ ...newMeeting, time: e.target.value })}
                    className="w-full bg-black text-white text-sm px-3.5 py-2 rounded-full border border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-white mb-1.5">
                    Duração
                  </label>
                  <select
                    value={newMeeting.duration}
                    onChange={(e) => setNewMeeting({ ...newMeeting, duration: e.target.value })}
                    className="w-full bg-black text-white text-sm px-3.5 py-2 rounded-full border border-white focus:outline-none"
                  >
                    <option value="15 min">15 min</option>
                    <option value="30 min">30 min</option>
                    <option value="45 min">45 min</option>
                    <option value="1h">1 hora</option>
                    <option value="2h">2 horas</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-white mb-1.5">
                  Servidor / Grupo da Reunião
                </label>
                <select
                  value={newMeeting.serverId}
                  onChange={(e) => setNewMeeting({ ...newMeeting, serverId: e.target.value })}
                  className="w-full bg-black text-white text-sm px-4 py-2.5 rounded-full border border-white focus:outline-none"
                >
                  {servers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-white mb-1.5">
                  Pauta / Descrição
                </label>
                <textarea
                  rows={2}
                  value={newMeeting.description}
                  onChange={(e) => setNewMeeting({ ...newMeeting, description: e.target.value })}
                  placeholder="Tópicos que serão discutidos..."
                  className="w-full bg-black text-white placeholder-white text-sm px-4 py-2.5 rounded-2xl border border-white focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsMeetingModalOpen(false)}
                  className="px-4 py-2.5 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full border border-white bg-white text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL 4: EDITAR MEU NOME E ID EXCLUSIVO --- */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4">
          <div className="bg-black w-full max-w-md border-2 border-white rounded-3xl overflow-hidden">
            <div className="p-5 border-b border-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LightningBoltSVG className="w-4 h-4 text-white" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Meu Perfil & ID Exclusivo
                </h3>
              </div>
              <button
                onClick={() => setIsProfileModalOpen(false)}
                className="text-white hover:bg-white hover:text-black rounded-full p-1.5 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveProfile} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-white mb-2">
                  Nome de Exibição
                </label>
                <input
                  type="text"
                  required
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full bg-black text-white placeholder-white text-sm px-4 py-3 rounded-full border border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-white mb-2">
                  Seu ID Exclusivo
                </label>
                <input
                  type="text"
                  required
                  value={draftUserId}
                  onChange={(e) => setDraftUserId(e.target.value)}
                  placeholder="#RAIO-8492"
                  className="w-full bg-black text-white placeholder-white text-sm font-mono uppercase px-4 py-3 rounded-full border border-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsProfileModalOpen(false)}
                  className="px-4 py-2.5 rounded-full border border-white bg-black text-white hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full border border-white bg-white text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  Salvar Perfil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}