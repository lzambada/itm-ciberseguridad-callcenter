import { audioManager } from './audio-manager.js';
import { buscarRespuesta, INFOR_CONMUTADOR } from './chatbot-brain.js';

// ==========================================================================
// ESTADO DE LA APLICACIÓN
// ==========================================================================
const state = {
    isCallActive: false,
    isRinging: false,
    isMuted: false,        // Silenciar micrófono del usuario
    isSpeakerActive: true, // Activar/desactivar audio de la asesora
    callDuration: 0,
    timerInterval: null,
    isAgentSpeaking: false,
    isUserSpeaking: false,
    recognition: null,
    speechSynthesisUtterance: null,
    micStream: null,       // Stream del micrófono para analizar audio real
    audioCtx: null,
    analyser: null,
    dataArray: null,
    animationFrameId: null
};

// Elementos del DOM
const elements = {
    currentTime: document.getElementById('current-time'),
    phoneStatus: document.getElementById('phone-status-badge'),
    callTimer: document.getElementById('call-timer'),
    callBtn: document.getElementById('call-btn'),
    muteBtn: document.getElementById('mute-btn'),
    speakerBtn: document.getElementById('speaker-btn'),
    dialButtons: document.querySelectorAll('.dial-num'),
    chatMessages: document.getElementById('chat-messages'),
    chatInput: document.getElementById('chat-input'),
    sendBtn: document.getElementById('send-btn'),
    voiceInputBtn: document.getElementById('voice-input-btn'),
    waveformContainer: document.getElementById('waveform-container'),
    waveformStatusLabel: document.getElementById('waveform-status-label'),
    tabButtons: document.querySelectorAll('.tab-btn'),
    tabPanes: document.querySelectorAll('.tab-pane')
};

// ==========================================================================
// RELOJ DEL SISTEMA Y VISTA
// ==========================================================================
function updateTime() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    elements.currentTime.textContent = `${hrs}:${mins}`;
}
setInterval(updateTime, 10000);
updateTime();

// Manejo de Pestañas (Tabs)
elements.tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        elements.tabButtons.forEach(b => b.classList.remove('active'));
        elements.tabPanes.forEach(pane => pane.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// ==========================================================================
// CONFIGURACIÓN DE VOZ (TTS & STT)
// ==========================================================================

// Inicializar Reconocimiento de Voz (Speech Recognition)
function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        state.recognition = new SpeechRecognition();
        state.recognition.lang = 'es-MX';
        state.recognition.continuous = false;
        state.recognition.interimResults = false;

        state.recognition.onstart = () => {
            state.isUserSpeaking = true;
            elements.voiceInputBtn.classList.add('listening');
            elements.waveformStatusLabel.textContent = "Escuchándote...";
            elements.waveformContainer.className = "waveform-bars talking-user";
            
            // Iniciar análisis de micrófono en tiempo real si es posible
            startMicAnalysis();
        };

        state.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            if (transcript.trim()) {
                appendChatMessage('user', transcript);
                procesarMensajeChatbot(transcript);
            }
        };

        state.recognition.onerror = (event) => {
            console.warn('Speech recognition error:', event.error);
            stopSpeechRecognition();
        };

        state.recognition.onend = () => {
            stopSpeechRecognition();
        };
    } else {
        console.warn('Speech recognition not supported in this browser.');
        elements.voiceInputBtn.style.display = 'none';
    }
}

function startSpeechRecognition() {
    if (state.recognition && state.isCallActive && !state.isMuted && !state.isAgentSpeaking) {
        try {
            state.recognition.start();
        } catch (e) {
            console.error('Failed to start recognition:', e);
        }
    }
}

function stopSpeechRecognition() {
    if (state.recognition) {
        try {
            state.recognition.stop();
        } catch (e) {}
    }
    state.isUserSpeaking = false;
    elements.voiceInputBtn.classList.remove('listening');
    stopMicAnalysis();
    
    if (state.isCallActive) {
        if (state.isAgentSpeaking) {
            elements.waveformStatusLabel.textContent = "Asesora hablando...";
            elements.waveformContainer.className = "waveform-bars talking-agent";
        } else {
            elements.waveformStatusLabel.textContent = "Línea conectada - En espera";
            elements.waveformContainer.className = "waveform-bars";
            resetWaveformBars();
        }
    }
}

// Analizador de Micrófono con Web Audio API (Para la onda de voz real)
async function startMicAnalysis() {
    if (state.isMuted) return;
    
    try {
        if (!state.micStream) {
            state.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        
        if (!state.audioCtx) {
            state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        state.analyser = state.audioCtx.createAnalyser();
        state.analyser.fftSize = 64;
        
        const source = state.audioCtx.createMediaStreamSource(state.micStream);
        source.connect(state.analyser);
        
        const bufferLength = state.analyser.frequencyBinCount;
        state.dataArray = new Uint8Array(bufferLength);
        
        animateWaveformFromMic();
    } catch (err) {
        console.warn('No se pudo acceder al micrófono para el análisis visual:', err);
        // Fallback a animación CSS simulada
        elements.waveformContainer.className = "waveform-bars talking-user";
    }
}

function stopMicAnalysis() {
    if (state.animationFrameId) {
        cancelAnimationFrame(state.animationFrameId);
        state.animationFrameId = null;
    }
    // No cerramos el stream para no pedir permisos cada vez, solo desconectamos si es necesario.
}

function animateWaveformFromMic() {
    if (!state.isUserSpeaking || !state.analyser) return;
    
    state.animationFrameId = requestAnimationFrame(animateWaveformFromMic);
    state.analyser.getByteFrequencyData(state.dataArray);
    
    const bars = elements.waveformContainer.querySelectorAll('.bar');
    const len = Math.min(bars.length, state.dataArray.length);
    
    for (let i = 0; i < len; i++) {
        // Mapear frecuencia a altura
        const val = state.dataArray[i];
        const height = Math.max(8, Math.min(48, (val / 255) * 48));
        bars[i].style.height = `${height}px`;
    }
}

// Hablar respuesta de la asesora (TTS)
function speakResponse(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Cancelar cualquier audio pendiente
        
        if (!state.isSpeakerActive) return;

        state.speechSynthesisUtterance = new SpeechSynthesisUtterance(text);
        state.speechSynthesisUtterance.lang = 'es-MX';
        
        // Tratar de buscar una voz en español
        const voices = window.speechSynthesis.getVoices();
        const esVoice = voices.find(voice => voice.lang.includes('es-MX') || voice.lang.includes('es-ES'));
        if (esVoice) {
            state.speechSynthesisUtterance.voice = esVoice;
        }

        state.speechSynthesisUtterance.onstart = () => {
            state.isAgentSpeaking = true;
            stopSpeechRecognition(); // Detener escucha mientras el bot habla
            
            elements.waveformStatusLabel.textContent = "Asesora hablando...";
            elements.waveformContainer.className = "waveform-bars talking-agent";
            animateWaveformSimulated();
        };

        state.speechSynthesisUtterance.onend = () => {
            state.isAgentSpeaking = false;
            elements.waveformStatusLabel.textContent = "Línea conectada - En espera";
            elements.waveformContainer.className = "waveform-bars";
            resetWaveformBars();
            
            // Reactivar escucha después de que termina de hablar
            setTimeout(() => {
                if (state.isCallActive && !state.isMuted) {
                    startSpeechRecognition();
                }
            }, 300);
        };

        window.speechSynthesis.speak(state.speechSynthesisUtterance);
    }
}

// Animación simulada de la onda de voz para cuando la Asesora habla (TTS no da frecuencias)
let simulatedInterval = null;
function animateWaveformSimulated() {
    if (simulatedInterval) clearInterval(simulatedInterval);
    
    const bars = elements.waveformContainer.querySelectorAll('.bar');
    
    simulatedInterval = setInterval(() => {
        if (!state.isAgentSpeaking) {
            clearInterval(simulatedInterval);
            simulatedInterval = null;
            return;
        }
        
        bars.forEach(bar => {
            const h = Math.floor(Math.random() * 38) + 8;
            bar.style.height = `${h}px`;
        });
    }, 100);
}

function resetWaveformBars() {
    if (simulatedInterval) {
        clearInterval(simulatedInterval);
        simulatedInterval = null;
    }
    const bars = elements.waveformContainer.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.style.height = '8px';
    });
}

// Cargar voces al cargar el navegador (algunos navegadores las cargan asíncronamente)
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {};
}


// ==========================================================================
// CONTROL DE LA LLAMADA TELEFÓNICA
// ==========================================================================
function startCall() {
    if (state.isCallActive || state.isRinging) return;
    
    state.isRinging = true;
    updateCallUIState('ringing');
    
    // Suena el tono de llamada
    audioManager.startRinging();
    
    // Simular que el agente contesta en 3 segundos
    setTimeout(() => {
        if (!state.isRinging) return; // Si colgó antes de contestar
        
        audioManager.stopRinging();
        audioManager.playConnectionBeep();
        
        state.isRinging = false;
        state.isCallActive = true;
        
        updateCallUIState('connected');
        startCallTimer();
        
        // Mensaje de Bienvenida inicial de la Asesora
        const bienvenida = buscarRespuesta('hola');
        appendChatMessage('agent', bienvenida.texto);
        speakResponse(bienvenida.audioTexto);
        
    }, 3000);
}

function hangUp() {
    if (!state.isCallActive && !state.isRinging) return;
    
    // Cancelar cualquier audio en reproducción
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    stopSpeechRecognition();
    
    audioManager.stopRinging();
    audioManager.startBusyTone();
    
    state.isCallActive = false;
    state.isRinging = false;
    state.isAgentSpeaking = false;
    
    // Detener timer
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.callDuration = 0;
    
    // Apagar micrófono si existía stream activo
    if (state.micStream) {
        state.micStream.getTracks().forEach(track => track.stop());
        state.micStream = null;
    }
    
    updateCallUIState('idle');
    resetWaveformBars();
}

function startCallTimer() {
    state.callDuration = 0;
    elements.callTimer.textContent = "00:00";
    state.timerInterval = setInterval(() => {
        state.callDuration++;
        const mins = String(Math.floor(state.callDuration / 60)).padStart(2, '0');
        const secs = String(state.callDuration % 60).padStart(2, '0');
        elements.callTimer.textContent = `${mins}:${secs}`;
    }, 1000);
}

// Actualiza los elementos del teléfono en el DOM según el estado de la llamada
function updateCallUIState(callState) {
    if (callState === 'ringing') {
        elements.phoneStatus.textContent = "LLAMANDO...";
        elements.phoneStatus.className = "status-badge state-calling";
        elements.waveformStatusLabel.textContent = "Marcando línea de soporte...";
        
        elements.callBtn.className = "call-btn state-hangup";
        elements.callBtn.querySelector('.icon-phone').classList.add('hidden');
        elements.callBtn.querySelector('.icon-phone-off').classList.remove('hidden');
        elements.callBtn.title = "Colgar llamada";
    } 
    else if (callState === 'connected') {
        elements.phoneStatus.textContent = "CONECTADO";
        elements.phoneStatus.className = "status-badge state-connected";
        elements.waveformStatusLabel.textContent = "Línea conectada - En espera";
        
        // Habilitar controles
        elements.muteBtn.disabled = false;
        elements.chatInput.disabled = false;
        elements.chatInput.placeholder = "Haz una pregunta sobre la carrera...";
        elements.sendBtn.disabled = false;
        elements.voiceInputBtn.disabled = false;
        
        elements.callBtn.className = "call-btn state-hangup";
    } 
    else if (callState === 'idle') {
        elements.phoneStatus.textContent = "DESCONECTADO";
        elements.phoneStatus.className = "status-badge state-idle";
        elements.waveformStatusLabel.textContent = "Llamada no iniciada";
        elements.callTimer.textContent = "00:00";
        
        // Deshabilitar controles
        elements.muteBtn.disabled = true;
        elements.muteBtn.classList.remove('active-red');
        elements.muteBtn.querySelector('.icon-mic').classList.remove('hidden');
        elements.muteBtn.querySelector('.icon-mic-off').classList.add('hidden');
        state.isMuted = false;
        
        elements.chatInput.disabled = true;
        elements.chatInput.value = "";
        elements.chatInput.placeholder = "Haz clic en 'Llamar' para habilitar el teclado...";
        elements.sendBtn.disabled = true;
        elements.voiceInputBtn.disabled = true;
        
        elements.callBtn.className = "call-btn state-call";
        elements.callBtn.querySelector('.icon-phone').classList.remove('hidden');
        elements.callBtn.querySelector('.icon-phone-off').classList.add('hidden');
        elements.callBtn.title = "Iniciar Asesoría Telefónica";
        
        // Agregar mensaje de sistema en el chat
        const systemMsg = document.createElement('div');
        systemMsg.className = "system-message";
        systemMsg.textContent = "Llamada finalizada. Gracias por comunicarte.";
        elements.chatMessages.appendChild(systemMsg);
        elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
    }
}

// Toggle Mute
elements.muteBtn.addEventListener('click', () => {
    if (!state.isCallActive) return;
    
    state.isMuted = !state.isMuted;
    if (state.isMuted) {
        elements.muteBtn.classList.add('active-red');
        elements.muteBtn.querySelector('.icon-mic').classList.add('hidden');
        elements.muteBtn.querySelector('.icon-mic-off').classList.remove('hidden');
        elements.phoneStatus.textContent = "SILENCIADO";
        elements.phoneStatus.className = "status-badge state-muted";
        stopSpeechRecognition();
    } else {
        elements.muteBtn.classList.remove('active-red');
        elements.muteBtn.querySelector('.icon-mic').classList.remove('hidden');
        elements.muteBtn.querySelector('.icon-mic-off').classList.add('hidden');
        elements.phoneStatus.textContent = "CONECTADO";
        elements.phoneStatus.className = "status-badge state-connected";
        startSpeechRecognition();
    }
});

// Toggle Speaker (TTS output state)
elements.speakerBtn.addEventListener('click', () => {
    state.isSpeakerActive = !state.isSpeakerActive;
    if (state.isSpeakerActive) {
        elements.speakerBtn.classList.add('active');
        elements.speakerBtn.querySelector('.icon-volume').classList.remove('hidden');
        elements.speakerBtn.querySelector('.icon-volume-off').classList.add('hidden');
        // Si hay una respuesta en curso y se activa, la decimos
        if (state.isAgentSpeaking && state.speechSynthesisUtterance) {
            window.speechSynthesis.speak(state.speechSynthesisUtterance);
        }
    } else {
        elements.speakerBtn.classList.remove('active');
        elements.speakerBtn.querySelector('.icon-volume').classList.add('hidden');
        elements.speakerBtn.querySelector('.icon-volume-off').classList.remove('hidden');
        window.speechSynthesis.cancel();
    }
});

// Evento de botón de llamada principal
elements.callBtn.addEventListener('click', () => {
    if (state.isCallActive || state.isRinging) {
        hangUp();
    } else {
        startCall();
    }
});


// ==========================================================================
// CONMUTADOR DIGITAL Y RESPUESTAS RÁPIDAS (DIALER PAD)
// ==========================================================================
elements.dialButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        
        // 1. Sonar tono DTMF
        audioManager.playDTMF(key);
        
        // 2. Si la llamada está activa y se pulsa una opción de información (1-6)
        if (state.isCallActive) {
            const keyNum = parseInt(key);
            if (keyNum >= 1 && keyNum <= 6) {
                const info = INFOR_CONMUTADOR[keyNum];
                
                // Mostrar en el chat que se pulsó el botón
                appendChatMessage('user', `[Marcado Opción ${key}: ${info.titulo}]`);
                
                // El chatbot responde
                appendChatMessage('agent', info.texto);
                speakResponse(info.audioTexto);
                
                // Efecto extra: Si presiona 3 (Materias/Retícula), cambiamos automáticamente a la pestaña de Retícula!
                if (keyNum === 3) {
                    switchToTab('plan-tab');
                    appendSystemMessage("La asesora ha activado la visualización de la retícula oficial en tu pantalla.");
                }
            }
        }
    });
});

function switchToTab(tabId) {
    elements.tabButtons.forEach(btn => {
        if (btn.getAttribute('data-tab') === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    elements.tabPanes.forEach(pane => {
        if (pane.id === tabId) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });
}


// ==========================================================================
// CHAT - RENDERIZADO Y ENTRADAS
// ==========================================================================
function appendChatMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    // Convertir markdown simple a HTML
    const formattedText = parseMarkdown(text);
    
    msgDiv.innerHTML = `
        <div class="msg-bubble">${formattedText}</div>
        <div class="msg-time">${timeStr}</div>
    `;
    
    elements.chatMessages.appendChild(msgDiv);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function appendSystemMessage(text) {
    const sysDiv = document.createElement('div');
    sysDiv.className = "system-message";
    sysDiv.textContent = text;
    elements.chatMessages.appendChild(sysDiv);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

// Convertidor Markdown ultra simple
function parseMarkdown(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>');
}

// Procesar entrada de chat y buscar respuesta
function procesarMensajeChatbot(userText) {
    // Buscar respuesta en el "cerebro"
    const respuesta = buscarRespuesta(userText);
    
    // Esperar un leve retraso para simular pensamiento
    setTimeout(() => {
        if (!state.isCallActive) return;
        
        appendChatMessage('agent', respuesta.texto);
        speakResponse(respuesta.audioTexto);
    }, 600);
}

// Eventos de entrada de chat
function enviarMensajeEscrito() {
    const text = elements.chatInput.value.trim();
    if (!text || !state.isCallActive) return;
    
    appendChatMessage('user', text);
    elements.chatInput.value = "";
    procesarMensajeChatbot(text);
}

elements.sendBtn.addEventListener('click', enviarMensajeEscrito);

elements.chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        enviarMensajeEscrito();
    }
});

// Evento de clic en botón de entrada de micrófono (hablar temporalmente)
elements.voiceInputBtn.addEventListener('click', () => {
    if (!state.isCallActive || state.isMuted || state.isAgentSpeaking) return;
    
    if (state.isUserSpeaking) {
        stopSpeechRecognition();
    } else {
        startSpeechRecognition();
    }
});


// Inicializaciones
initSpeechRecognition();
resetWaveformBars();
