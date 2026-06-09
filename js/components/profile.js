import { state, loginUser, logoutUser, updateUserPhoto } from '../services/state.js';

export const initProfile = () => {
    renderProfileView();
};

export const updateNavbarAvatar = () => {
    const avatarImg = document.querySelector('.nav-links .avatar');
    if (!avatarImg) return;
    
    if (state.user) {
        avatarImg.src = state.user.photoUrl || `https://i.pravatar.cc/150?u=${state.user.email}`;
    } else {
        avatarImg.src = 'https://i.pravatar.cc/150?img=11'; // Imagen por defecto
    }
};

const renderProfileView = () => {
    const container = document.getElementById('profileContainer');
    if (!container) return;

    if (state.user) {
        const userPhoto = state.user.photoUrl || `https://i.pravatar.cc/150?u=${state.user.email}`;
        
        // User is logged in, show profile card
        container.innerHTML = `
            <div class="profile-card" style="text-align: center; padding: 3rem; border: 1px solid var(--border-color); border-radius: 12px; background: white;">
                <div style="position: relative; display: inline-block; margin-bottom: 1.5rem;">
                    <img src="${userPhoto}" alt="Avatar" style="width: 120px; height: 120px; object-fit: cover; border-radius: 50%; border: 4px solid var(--primary-color);">
                    <button id="editPhotoBtn" style="position: absolute; bottom: 0; right: 0; background: var(--primary-color); color: white; border: none; border-radius: 50%; width: 35px; height: 35px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 5px rgba(0,0,0,0.2);"><i class="fa-solid fa-camera"></i></button>
                </div>
                <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem;">${state.user.name}</h3>
                <p style="color: var(--secondary-color); margin-bottom: 2rem;">${state.user.email}</p>
                
                <div id="photoEditForm" style="display: none; margin-bottom: 2rem; text-align: left; background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                    <label for="newPhotoFile" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Subir nueva foto de perfil</label>
                    <div style="display: flex; gap: 0.5rem; flex-direction: column;">
                        <input type="file" id="newPhotoFile" accept="image/*" style="padding: 0.5rem; border: 1px solid var(--border-color); border-radius: 4px; background: white;">
                        <button id="savePhotoBtn" class="btn-primary" style="padding: 0.5rem 1rem;">Guardar Foto</button>
                    </div>
                </div>

                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button id="logoutBtn" class="btn-secondary" style="width: auto;">Cerrar Sesión</button>
                    <a href="#dashboard" class="btn-primary" style="width: auto;">Ir de Compras</a>
                </div>
            </div>
        `;

        document.getElementById('editPhotoBtn').addEventListener('click', () => {
            const form = document.getElementById('photoEditForm');
            form.style.display = form.style.display === 'none' ? 'block' : 'none';
        });

        document.getElementById('savePhotoBtn').addEventListener('click', () => {
            const fileInput = document.getElementById('newPhotoFile');
            const file = fileInput.files[0];
            
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    updateUserPhoto(event.target.result);
                    renderProfileView();
                    updateNavbarAvatar();
                };
                reader.readAsDataURL(file);
            }
        });

        document.getElementById('logoutBtn').addEventListener('click', () => {
            logoutUser();
            renderProfileView();
            updateNavbarAvatar();
        });

    } else {
        // User is not logged in, show login/register form
        container.innerHTML = `
            <div class="login-card" style="padding: 2.5rem; border: 1px solid var(--border-color); border-radius: 12px; background: white;">
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem; text-align: center;">Crear Perfil / Iniciar Sesión</h3>
                <p style="text-align: center; color: var(--secondary-color); margin-bottom: 2rem;">Ingresa tus datos para continuar</p>
                
                <form id="profileForm">
                    <div class="form-group">
                        <label for="userName">Nombre Completo</label>
                        <input type="text" id="userName" name="userName" required placeholder="Ej. Juan Pérez">
                    </div>
                    <div class="form-group">
                        <label for="userEmail">Correo Electrónico</label>
                        <input type="email" id="userEmail" name="userEmail" required placeholder="juan@correo.com">
                    </div>
                    <div class="form-group">
                        <label for="userPhotoFile">Foto de Perfil (Opcional)</label>
                        <input type="file" id="userPhotoFile" accept="image/*" style="width: 100%; padding: 0.5rem; border: 1px solid var(--border-color); border-radius: 4px; background: white;">
                    </div>
                    
                    <button type="submit" class="btn-primary submit-contact-btn" style="width: 100%; margin-top: 1rem;">Guardar y Entrar</button>
                    
                    <div style="margin-top: 2rem; text-align: center; padding-top: 1.5rem; border-top: 1px solid var(--border-color);">
                        <p style="color: var(--secondary-color); margin-bottom: 1rem; font-size: 0.9rem;">¿Ya estás registrado o quieres explorar primero?</p>
                        <a href="#dashboard" class="btn-secondary" style="width: 100%; display: block; text-align: center;">Ir al Catálogo</a>
                    </div>
                </form>
            </div>
        `;

        document.getElementById('profileForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('userName').value;
            const email = document.getElementById('userEmail').value;
            const fileInput = document.getElementById('userPhotoFile');
            const file = fileInput ? fileInput.files[0] : null;
            
            if (name && email) {
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        loginUser({ name, email, photoUrl: event.target.result });
                        renderProfileView();
                        updateNavbarAvatar();
                    };
                    reader.readAsDataURL(file);
                } else {
                    loginUser({ name, email, photoUrl: '' });
                    renderProfileView();
                    updateNavbarAvatar();
                }
            }
        });
    }
};
